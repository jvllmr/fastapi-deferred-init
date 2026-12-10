from __future__ import annotations

import importlib
import importlib.util
import inspect
import sys
import tempfile
from collections.abc import Awaitable, Callable, Collection
from contextlib import contextmanager
from cProfile import Profile
from functools import partial
from pathlib import Path
from pstats import SortKey, Stats
from typing import TYPE_CHECKING, Any, cast

from fastapi_deferred_init.routing import (
    DeferringAPIRoute,
    DeferringAPIRouter,
    _from_api_route_deferred,
    _populate_api_route_state,
)

if TYPE_CHECKING:
    import pytest


@contextmanager
def profiled():
    with Profile() as profiler:
        yield
        stats = Stats(profiler)
        stats.sort_stats(SortKey.CUMULATIVE)
        stats.print_stats()
        stats.dump_stats("profile")


def load_code():
    if "tests.data.code" in sys.modules:
        del sys.modules["tests.data.code"]
    return importlib.import_module("tests.data.code")


def import_via_file_path(module_name: str, file_path: str):
    # https://docs.python.org/3/library/importlib.html#importing-a-source-file-directly
    spec = importlib.util.spec_from_file_location(module_name, file_path)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    sys.modules[module_name] = module
    spec.loader.exec_module(module)


def _parametrize_values(func: Any) -> list[dict[str, Any]]:
    """Expand stacked pytest.mark.parametrize marks into kwargs dicts."""
    from _pytest.mark.structures import ParameterSet

    combos: list[dict[str, Any]] = [{}]
    for mark in getattr(func, "pytestmark", []):
        if mark.name != "parametrize":
            continue
        argnames, argvalues = mark.args
        names = [name.strip() for name in argnames.split(",")]
        expanded: list[dict[str, Any]] = []
        for base in combos:
            for value in argvalues:
                if isinstance(value, ParameterSet):  # pytest.param(...)
                    values = tuple(value.values)
                elif len(names) == 1:
                    values = (value,)
                else:
                    values = tuple(value)
                expanded.append({**base, **dict(zip(names, values))})
        combos = expanded
    return combos


def _module_fixtures(module: Any) -> dict[str, Any]:
    """Map fixture name -> fixture function for module-level pytest fixtures."""
    fixtures: dict[str, Any] = {}
    for attr in dir(module):
        obj = getattr(module, attr)
        marker = getattr(obj, "_fixture_function_marker", None)  # pytest >= 9
        if marker is not None:
            fixtures[marker.name or attr] = obj._fixture_function
            continue
        marker = getattr(obj, "_pytestfixturefunction", None)  # older pytest
        if marker is not None:
            fixtures[getattr(marker, "name", None) or attr] = obj
    return fixtures


def _call_fixture(fixture_func: Any) -> tuple[Any, Callable[[], None] | None]:
    """Call a fixture function, returning (value, teardown) for generator fixtures."""
    raw_fn = getattr(fixture_func, "__wrapped__", fixture_func)
    result = raw_fn()
    if inspect.isgenerator(result):
        return next(result), result.close
    return result, None


def run_fastapi_test_module(
    module_name: str, file_path: str, only: Collection[str] | None = None
) -> None:
    """Import a test file from the fastapi submodule and run its test functions.

    Async tests (marked anyio upstream) are executed on the asyncio backend and
    module-level fixtures (e.g. ``client``) are resolved from the module itself.
    Pass ``only`` to run a subset of the module's tests by name.
    Fails with a summary if any of the included tests fail.
    """
    import anyio
    import pytest

    try:
        import httpx  # noqa: F401  # ty: ignore[import-not-found]
    except ModuleNotFoundError:
        # The venv ships httpx2; fastapi's tests import plain httpx.
        import httpx2

        sys.modules.setdefault("httpx", httpx2)

    import_via_file_path(module_name, file_path)
    module = sys.modules[module_name]
    fixtures = _module_fixtures(module)

    test_names = [
        name
        for name in sorted(dir(module))
        if name.startswith("test_") and callable(getattr(module, name))
    ]
    if only is not None:
        missing = set(only) - set(test_names)
        assert not missing, f"{file_path} has no tests named {sorted(missing)}"
        test_names = [name for name in test_names if name in set(only)]

    failures: list[str] = []
    ran = 0
    for name in test_names:
        func = getattr(module, name)
        for params in _parametrize_values(func):
            ran += 1
            label = f"{name}({params!r})" if params else name
            kwargs = dict(params)
            signature = inspect.signature(func)
            monkeypatch = None
            tmp_dir = None
            fixture_teardowns: list[Callable[[], None]] = []
            for param in signature.parameters:
                if param in kwargs:
                    continue
                if param == "monkeypatch":
                    monkeypatch = pytest.MonkeyPatch()
                    kwargs[param] = monkeypatch
                elif param == "tmp_path":
                    tmp_dir = tempfile.TemporaryDirectory()
                    kwargs[param] = Path(tmp_dir.name)
                elif param in fixtures:
                    value, teardown = _call_fixture(fixtures[param])
                    kwargs[param] = value
                    if teardown is not None:
                        fixture_teardowns.append(teardown)
            try:
                if inspect.iscoroutinefunction(func):
                    coro = cast("Callable[..., Awaitable[Any]]", func)
                    anyio.run(partial(coro, **kwargs))
                else:
                    func(**kwargs)
            except Exception as exc:  # noqa: BLE001 - collect all failures
                failures.append(f"{label}: {exc!r}")
            finally:
                if monkeypatch is not None:
                    monkeypatch.undo()
                if tmp_dir is not None:
                    tmp_dir.cleanup()
                for teardown in fixture_teardowns:
                    teardown()
    assert not failures, (
        f"{len(failures)} of {ran} tests from {file_path} failed:\n"
        + "\n".join(failures)
    )


def apply_monkeypatch(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(
        "fastapi.routing._populate_api_route_state", _populate_api_route_state
    )
    monkeypatch.setattr("fastapi.routing.APIRoute", DeferringAPIRoute)
    monkeypatch.setattr("fastapi.routing.APIRouter", DeferringAPIRouter)
    monkeypatch.setattr("fastapi.APIRouter", DeferringAPIRouter)
    monkeypatch.setattr(
        "fastapi.routing._EffectiveRouteContext.from_api_route",
        classmethod(_from_api_route_deferred),
        raising=False,
    )
