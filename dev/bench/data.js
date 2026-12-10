window.BENCHMARK_DATA = {
  "lastUpdate": 1796932917006,
  "repoUrl": "https://github.com/jvllmr/fastapi-deferred-init",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "b20708b02d4920088d77acba2425b6bbe127da91",
          "message": "use cache in publish action",
          "timestamp": "2024-09-06T00:25:51+02:00",
          "tree_id": "1c97f4970f086f7aaa524eab6455912c8f2ee796",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/b20708b02d4920088d77acba2425b6bbe127da91"
        },
        "date": 1725575414101,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5928785491043467,
            "unit": "iter/sec",
            "range": "stddev: 0.01066050745232246",
            "extra": "mean: 278.32836160000056 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "db203633ce98765191e23387a5cf6f4bd45d3272",
          "message": "add missing env var on benchmark run",
          "timestamp": "2024-09-06T00:32:48+02:00",
          "tree_id": "2d064d5f8b641829e5c0224a1067a08d0d543777",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/db203633ce98765191e23387a5cf6f4bd45d3272"
        },
        "date": 1725575631416,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6282003807700356,
            "unit": "iter/sec",
            "range": "stddev: 0.011024848100614318",
            "extra": "mean: 275.6187352000012 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.3589323746176862,
            "unit": "iter/sec",
            "range": "stddev: 0.165228249789474",
            "extra": "mean: 2.7860401310000014 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "84ac0ffc6914decebcaed03cc07a03a036b42616",
          "message": "Update all non-major dependencies (#10)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2024-09-06T00:35:53+02:00",
          "tree_id": "85db863cbaf1cfa1f4040c23b0a5474dc04e77a3",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/84ac0ffc6914decebcaed03cc07a03a036b42616"
        },
        "date": 1725575808660,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6474187530432998,
            "unit": "iter/sec",
            "range": "stddev: 0.008811523185243201",
            "extra": "mean: 274.16649080000184 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.34568044822202865,
            "unit": "iter/sec",
            "range": "stddev: 0.1946502287670591",
            "extra": "mean: 2.8928451266000024 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2264e495fe1dc148b136dd6b58a06da570f1147",
          "message": "Lock file maintenance (#11)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2024-09-06T00:36:55+02:00",
          "tree_id": "85db863cbaf1cfa1f4040c23b0a5474dc04e77a3",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/e2264e495fe1dc148b136dd6b58a06da570f1147"
        },
        "date": 1725575871172,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6770293642174923,
            "unit": "iter/sec",
            "range": "stddev: 0.009886028199392183",
            "extra": "mean: 271.9586657999969 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.3658144300960487,
            "unit": "iter/sec",
            "range": "stddev: 0.12521375781641175",
            "extra": "mean: 2.733626444800001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "101e0fbcc34faf5ca680c666b025a1e72246610c",
          "message": "always use n dependency in dependencies kwarg",
          "timestamp": "2024-09-06T10:35:53+02:00",
          "tree_id": "9128a525aad58fe68626a5f762685bfd38a784f5",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/101e0fbcc34faf5ca680c666b025a1e72246610c"
        },
        "date": 1725611949450,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5963575897566304,
            "unit": "iter/sec",
            "range": "stddev: 0.010244933395204974",
            "extra": "mean: 278.059112599999 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04725895809675009,
            "unit": "iter/sec",
            "range": "stddev: 1.1820229932011",
            "extra": "mean: 21.160009451599997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "a3ba52c323f9889d8ddaa90fed0f0e1f5a0f1ba0",
          "message": "clone submodules in actions",
          "timestamp": "2024-09-06T18:19:16+02:00",
          "tree_id": "8c1b4ecd7b628c715d64f59b36fa21502a574586",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/a3ba52c323f9889d8ddaa90fed0f0e1f5a0f1ba0"
        },
        "date": 1725639791253,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.582091829379965,
            "unit": "iter/sec",
            "range": "stddev: 0.015804767418704613",
            "extra": "mean: 279.16648919999716 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04648593329166835,
            "unit": "iter/sec",
            "range": "stddev: 1.6459407426799584",
            "extra": "mean: 21.511883900999994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "26317a8167b81132ec74a1dd9b28013a2d9c285a",
          "message": "update fastapi submodule to 0.114.0",
          "timestamp": "2024-09-07T00:37:29+02:00",
          "tree_id": "8c68f30dcaa850e11ebc0128f064cc508197d3b9",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/26317a8167b81132ec74a1dd9b28013a2d9c285a"
        },
        "date": 1725662562249,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.705781532664107,
            "unit": "iter/sec",
            "range": "stddev: 0.0011264241876809736",
            "extra": "mean: 269.8486111999955 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04661426359496045,
            "unit": "iter/sec",
            "range": "stddev: 1.998246663129695",
            "extra": "mean: 21.45266111440001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "754e133cadb064cd6bc068bf5e0c4fe4dbaba421",
          "message": "remove redundant pre-commit hooks",
          "timestamp": "2024-09-07T00:43:03+02:00",
          "tree_id": "4624b84e53384523bf3b26e85f294c82c8d467c9",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/754e133cadb064cd6bc068bf5e0c4fe4dbaba421"
        },
        "date": 1725662802196,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.7011042564324423,
            "unit": "iter/sec",
            "range": "stddev: 0.0008023889991712748",
            "extra": "mean: 270.18963280000037 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.046893165459635094,
            "unit": "iter/sec",
            "range": "stddev: 2.0362776898072363",
            "extra": "mean: 21.3250692334 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "b27fb88bd9b4b532cc621bc59a7d29c90dbed115",
          "message": "fix pre-commit issues",
          "timestamp": "2024-09-07T01:04:46+02:00",
          "tree_id": "8eb8075d973f89f1c4c41a764fce23a01b5db895",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/b27fb88bd9b4b532cc621bc59a7d29c90dbed115"
        },
        "date": 1725664101894,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6865799875128444,
            "unit": "iter/sec",
            "range": "stddev: 0.0011991137016679567",
            "extra": "mean: 271.25411720000443 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04708771601704336,
            "unit": "iter/sec",
            "range": "stddev: 1.9213034263692501",
            "extra": "mean: 21.236961241400003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e05d8f98bcfc287415018ace8d66ad98429a03fa",
          "message": "Update dependency fastapi to >=0.114.0 (#12)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2024-09-07T01:30:50+02:00",
          "tree_id": "ef73e70e171ed04d5e07b4a91387dc75d3088238",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/e05d8f98bcfc287415018ace8d66ad98429a03fa"
        },
        "date": 1725665662274,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.7303865925339923,
            "unit": "iter/sec",
            "range": "stddev: 0.0009960605748625983",
            "extra": "mean: 268.0687309999996 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.0468778946247339,
            "unit": "iter/sec",
            "range": "stddev: 1.9552600867526064",
            "extra": "mean: 21.332016038800003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "2f8785a191babc69bef8cdd6fdfe9658f70022b3",
          "message": "Update all non-major dependencies",
          "timestamp": "2024-09-16T04:22:53Z",
          "tree_id": "01cc39c71e5b3448f7226ed5b477ac609e6209d5",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/2f8785a191babc69bef8cdd6fdfe9658f70022b3"
        },
        "date": 1726460794542,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.610134476072487,
            "unit": "iter/sec",
            "range": "stddev: 0.01759494235785373",
            "extra": "mean: 276.9979917999933 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04625104062688425,
            "unit": "iter/sec",
            "range": "stddev: 1.8934978901005168",
            "extra": "mean: 21.621135145199997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "be3f59f435205f1bf058a3b11220b5727bfea157",
          "message": "Update all non-major dependencies",
          "timestamp": "2024-09-23T03:36:54Z",
          "tree_id": "77728c3775564cf9dc29a3f68f3893eaa8b78cb1",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/be3f59f435205f1bf058a3b11220b5727bfea157"
        },
        "date": 1727062836008,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.49002779873437,
            "unit": "iter/sec",
            "range": "stddev: 0.02348424590843867",
            "extra": "mean: 286.5306690000125 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04621389942543176,
            "unit": "iter/sec",
            "range": "stddev: 1.7177014284017575",
            "extra": "mean: 21.638511626000003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "b087c61247b37b817433756d019a2c2c677f92ee",
          "message": "Update dependency ruff to >=0.6.8",
          "timestamp": "2024-09-30T03:46:19Z",
          "tree_id": "ec25ae6a70c82f6d5806fe716b83fc99ba72f386",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/b087c61247b37b817433756d019a2c2c677f92ee"
        },
        "date": 1727668197689,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.7061399169336147,
            "unit": "iter/sec",
            "range": "stddev: 0.0004865071366104341",
            "extra": "mean: 269.82251680000786 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04670312612787816,
            "unit": "iter/sec",
            "range": "stddev: 1.96063861248133",
            "extra": "mean: 21.411842908800004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "9c727ac409e67af3ae81eeb3fe8ce9f8010639aa",
          "message": "Lock file maintenance",
          "timestamp": "2024-10-01T20:26:06Z",
          "tree_id": "1d16e189b8a5f72c9767982e283fa303901daed5",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/9c727ac409e67af3ae81eeb3fe8ce9f8010639aa"
        },
        "date": 1727814575314,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.717000394300839,
            "unit": "iter/sec",
            "range": "stddev: 0.0015611893144924609",
            "extra": "mean: 269.0341388000036 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04750821710786222,
            "unit": "iter/sec",
            "range": "stddev: 1.1746423345652108",
            "extra": "mean: 21.048990277399998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "dbde50ad836c1814660d3da16348df91717fef79",
          "message": "Update dependency ruff to >=0.6.9",
          "timestamp": "2024-10-07T03:09:19Z",
          "tree_id": "00d3f0ef18a84a6fe6ba2160119043707d15ef4d",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/dbde50ad836c1814660d3da16348df91717fef79"
        },
        "date": 1728270781972,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.466836174431844,
            "unit": "iter/sec",
            "range": "stddev: 0.02178444911953451",
            "extra": "mean: 288.44743440000684 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04552556251527856,
            "unit": "iter/sec",
            "range": "stddev: 1.9293352482670352",
            "extra": "mean: 21.965681361200005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "df8eb99f724dc3a3b2e7ea10b69994e70f111d06",
          "message": "Update all non-major dependencies",
          "timestamp": "2024-10-12T15:20:50Z",
          "tree_id": "688ff6134ac76febe7c7576cb519ea9db0d6b890",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/df8eb99f724dc3a3b2e7ea10b69994e70f111d06"
        },
        "date": 1728746674089,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.471888057818645,
            "unit": "iter/sec",
            "range": "stddev: 0.023899235676644363",
            "extra": "mean: 288.02771960000655 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04561175297820625,
            "unit": "iter/sec",
            "range": "stddev: 1.9076770351545573",
            "extra": "mean: 21.924173808399996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "d03b21ffbc5d29f3cd149b3c66edee4548be6e28",
          "message": "fix: compatibility with fastapi 0.115.2",
          "timestamp": "2024-10-12T18:22:57+02:00",
          "tree_id": "c9387d974ce569f6b339626ab12efdd791f8b693",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/d03b21ffbc5d29f3cd149b3c66edee4548be6e28"
        },
        "date": 1728750416244,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.513171821282738,
            "unit": "iter/sec",
            "range": "stddev: 0.012234592011501474",
            "extra": "mean: 284.64306640000245 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.046000064860533055,
            "unit": "iter/sec",
            "range": "stddev: 1.3871180565718737",
            "extra": "mean: 21.7390997824 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "969d3a639036b9e6226c470300ab055e5e50b47a",
          "message": "Update dependency pre-commit to v4 (#19)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2024-10-14T21:22:03+02:00",
          "tree_id": "60e55db5413591b861f59ed59a7df916f4ac7872",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/969d3a639036b9e6226c470300ab055e5e50b47a"
        },
        "date": 1728933942388,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.559471328381849,
            "unit": "iter/sec",
            "range": "stddev: 0.010783197853844458",
            "extra": "mean: 280.9405970000057 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04650015543361435,
            "unit": "iter/sec",
            "range": "stddev: 1.3913126914129599",
            "extra": "mean: 21.505304459200005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "b345fefe53a75c569d1f3847beac29bb88247172",
          "message": "chore(deps): update all non-major dependencies",
          "timestamp": "2024-10-21T03:27:06Z",
          "tree_id": "bc26703f703c8734b2854de1e33676aea9d6f6ed",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/b345fefe53a75c569d1f3847beac29bb88247172"
        },
        "date": 1729481441026,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.612084768226054,
            "unit": "iter/sec",
            "range": "stddev: 0.02019177425543881",
            "extra": "mean: 276.84843080000974 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04734040204327943,
            "unit": "iter/sec",
            "range": "stddev: 1.7766314572351452",
            "extra": "mean: 21.123605986399998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "8c2225214ce13a5357589d4058258e6d167a0ad0",
          "message": "chore(deps): update all non-major dependencies",
          "timestamp": "2024-10-28T04:32:06Z",
          "tree_id": "df67d975f9b4f327e7f0bfe68dfaa84e1cd3d8e0",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/8c2225214ce13a5357589d4058258e6d167a0ad0"
        },
        "date": 1730090147702,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.671154033761139,
            "unit": "iter/sec",
            "range": "stddev: 0.01494066220705048",
            "extra": "mean: 272.3939095999981 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.046271512534695435,
            "unit": "iter/sec",
            "range": "stddev: 1.9223354087203182",
            "extra": "mean: 21.611569305199982 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "89b69bc5f7c718ba115c3ad9252a193d45a2f3da",
          "message": "chore(deps): lock file maintenance",
          "timestamp": "2024-11-01T03:33:48Z",
          "tree_id": "6dae09597e502e21bae2e59385f0ecd2a395f9f8",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/89b69bc5f7c718ba115c3ad9252a193d45a2f3da"
        },
        "date": 1730432250637,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6828222624286835,
            "unit": "iter/sec",
            "range": "stddev: 0.014498799749565016",
            "extra": "mean: 271.53088820000164 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04529894933425661,
            "unit": "iter/sec",
            "range": "stddev: 1.964125900388664",
            "extra": "mean: 22.075567197400005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "737aa17625b7c71cf72ad29cb9a602d8a35ed256",
          "message": "chore(deps): update all non-major dependencies",
          "timestamp": "2024-11-04T03:17:39Z",
          "tree_id": "9d14b604e2b9b10363a4261bb7225f020067d5f2",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/737aa17625b7c71cf72ad29cb9a602d8a35ed256"
        },
        "date": 1730690490075,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.609611962057737,
            "unit": "iter/sec",
            "range": "stddev: 0.022046565160826613",
            "extra": "mean: 277.0380889999956 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04598800403201789,
            "unit": "iter/sec",
            "range": "stddev: 1.554080150953203",
            "extra": "mean: 21.744801085600006 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b96582942eef8baf54691ae2335e7117377a1266",
          "message": "chore(deps): update dependency ruff to >=0.7.3 (#24)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-11T04:07:39Z",
          "tree_id": "7e59d094d92330fecbac568a5f4d29761f2311c7",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/b96582942eef8baf54691ae2335e7117377a1266"
        },
        "date": 1731298277350,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.287660502673451,
            "unit": "iter/sec",
            "range": "stddev: 0.02516103428503738",
            "extra": "mean: 304.16765939999664 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.046239369136258215,
            "unit": "iter/sec",
            "range": "stddev: 1.4265441707989686",
            "extra": "mean: 21.626592634799994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b576e5dcdc295b09cf0d3a53fc59e23ffb8ba25b",
          "message": "fix(deps): update all non-major dependencies (#25)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-18T04:09:02Z",
          "tree_id": "d55fb68de4cf2249cb6c835a9c8b2810659353de",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/b576e5dcdc295b09cf0d3a53fc59e23ffb8ba25b"
        },
        "date": 1731903163938,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5851360780202155,
            "unit": "iter/sec",
            "range": "stddev: 0.018165415477488026",
            "extra": "mean: 278.9294403999918 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.046118375138618536,
            "unit": "iter/sec",
            "range": "stddev: 1.5130196773728863",
            "extra": "mean: 21.683331144999975 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98ec1118f893c77d2ca518e9a55eb8490bdc1682",
          "message": "chore(deps): update dependency ruff to >=0.8.0 (#26)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-25T03:53:42Z",
          "tree_id": "296cbc7cba52f7a5ef690aeea2a22e707897e593",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/98ec1118f893c77d2ca518e9a55eb8490bdc1682"
        },
        "date": 1732507046209,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6674101947199693,
            "unit": "iter/sec",
            "range": "stddev: 0.017389870128093076",
            "extra": "mean: 272.67198020001047 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04573994939099641,
            "unit": "iter/sec",
            "range": "stddev: 1.4960527055289319",
            "extra": "mean: 21.862726419999994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "46f9b2ddffba8f7c9ce087fa9110b70500f20aea",
          "message": "chore(deps): lock file maintenance (#27)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-01T03:37:08Z",
          "tree_id": "d31dfcf7ac1ca61a912d6cf220e6b44ee5a5637e",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/46f9b2ddffba8f7c9ce087fa9110b70500f20aea"
        },
        "date": 1733024448681,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6276224276607634,
            "unit": "iter/sec",
            "range": "stddev: 0.017477210704971935",
            "extra": "mean: 275.6626467999979 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.047134937281216635,
            "unit": "iter/sec",
            "range": "stddev: 1.6635885473557175",
            "extra": "mean: 21.21568538500001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "34b1770bc2c73ec3eeb0aea3f2482edd40ef4e18",
          "message": "chore(deps): update all non-major dependencies (#28)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-02T03:16:15Z",
          "tree_id": "9c1fec7870303263ec6c86a1b067a8a951521c29",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/34b1770bc2c73ec3eeb0aea3f2482edd40ef4e18"
        },
        "date": 1733109601162,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5886322153748957,
            "unit": "iter/sec",
            "range": "stddev: 0.020851252478672085",
            "extra": "mean: 278.65770020000014 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04621687675226054,
            "unit": "iter/sec",
            "range": "stddev: 1.5351445541837265",
            "extra": "mean: 21.637117656400015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "55b55f96cd70e92509d5fbb4bac0980ee5c05a3a",
          "message": "fix(deps): update all non-major dependencies (#29)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-09T03:45:03Z",
          "tree_id": "2e903d97e1a4ffa9da3421fe7f156ea0803d91db",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/55b55f96cd70e92509d5fbb4bac0980ee5c05a3a"
        },
        "date": 1733716124265,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5923883742279434,
            "unit": "iter/sec",
            "range": "stddev: 0.019460493065741585",
            "extra": "mean: 278.3663390000015 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04636194975555635,
            "unit": "iter/sec",
            "range": "stddev: 2.0155473709499936",
            "extra": "mean: 21.569412099200008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "848510ebb1827af90ff0d9fbb2b449c0b4419890",
          "message": "chore(deps): update dependency ruff to >=0.8.3 (#30)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-16T03:06:26Z",
          "tree_id": "6a8ed21ff317c82e0a84d1f1da8752d0d8dd8c76",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/848510ebb1827af90ff0d9fbb2b449c0b4419890"
        },
        "date": 1734318608507,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4642031740528356,
            "unit": "iter/sec",
            "range": "stddev: 0.020039173957567574",
            "extra": "mean: 288.6666716000036 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04598038648294888,
            "unit": "iter/sec",
            "range": "stddev: 1.9104921205173497",
            "extra": "mean: 21.748403536599994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e967dcff67a65f9625a4bc20eada4938e9c0c6e",
          "message": "chore(deps): update all non-major dependencies (#31)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-23T05:01:13Z",
          "tree_id": "9eaa67705243373a66013c14fc704a2eafc9a150",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/7e967dcff67a65f9625a4bc20eada4938e9c0c6e"
        },
        "date": 1734930303993,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.513610896942791,
            "unit": "iter/sec",
            "range": "stddev: 0.017898930959934015",
            "extra": "mean: 284.6074962000216 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.045274214818552344,
            "unit": "iter/sec",
            "range": "stddev: 1.9467847381817889",
            "extra": "mean: 22.087627670799996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1558fb29376cab40daa69dc2d66df27e035f409",
          "message": "chore(deps): lock file maintenance (#32)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-01T04:40:38Z",
          "tree_id": "f8997d6c18bcd63e53390dfcbd175c8d243a620e",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/c1558fb29376cab40daa69dc2d66df27e035f409"
        },
        "date": 1735706662259,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.501997057246741,
            "unit": "iter/sec",
            "range": "stddev: 0.016596879899612903",
            "extra": "mean: 285.55135359999326 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.0473490867172537,
            "unit": "iter/sec",
            "range": "stddev: 1.2325704916621139",
            "extra": "mean: 21.11973153719999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26b9dbd3aa23089c205496c940924ca14568d001",
          "message": "chore(deps): update all non-major dependencies (#33)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-06T03:37:41Z",
          "tree_id": "4fcdb9b25a3a5c3f10f00fe629ff4d74350eb4bd",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/26b9dbd3aa23089c205496c940924ca14568d001"
        },
        "date": 1736134886435,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.524592522175834,
            "unit": "iter/sec",
            "range": "stddev: 0.01771922301713949",
            "extra": "mean: 283.7207403999912 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04534539986648902,
            "unit": "iter/sec",
            "range": "stddev: 1.8835307700865564",
            "extra": "mean: 22.052953616999993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0082ddd9e0a5584f287db1c41108f2034cfc49d",
          "message": "chore(deps): update dependency ruff to >=0.9.1 (#34)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-13T05:31:29Z",
          "tree_id": "2217ca5c515d29d60bd183649186f3292fb38c43",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/f0082ddd9e0a5584f287db1c41108f2034cfc49d"
        },
        "date": 1736746508037,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.612059707422119,
            "unit": "iter/sec",
            "range": "stddev: 0.015579115494691933",
            "extra": "mean: 276.85035159999813 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.0464368284977699,
            "unit": "iter/sec",
            "range": "stddev: 1.8838419673539748",
            "extra": "mean: 21.534631721200004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a5e61d87b968dc0411a7c78c6853cbdc865d23cc",
          "message": "chore(deps): update dependency ruff to >=0.9.2 (#35)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-20T04:59:02Z",
          "tree_id": "8b641eaef5a93ba9cf41334f55827c0477b4631f",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/a5e61d87b968dc0411a7c78c6853cbdc865d23cc"
        },
        "date": 1737349366398,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5333140839794352,
            "unit": "iter/sec",
            "range": "stddev: 0.01834375462747937",
            "extra": "mean: 283.0204098000081 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.046033579152993394,
            "unit": "iter/sec",
            "range": "stddev: 1.81915556784709",
            "extra": "mean: 21.723272845600007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9396a29701bb1e8193e0223df257a6a337dfa84f",
          "message": "chore(deps): lock file maintenance (#36)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-02-01T04:47:39Z",
          "tree_id": "95ca69495295d29ada6b3e731854da8a1232b6b0",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/9396a29701bb1e8193e0223df257a6a337dfa84f"
        },
        "date": 1738385485070,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6467241095147735,
            "unit": "iter/sec",
            "range": "stddev: 0.01615269307634628",
            "extra": "mean: 274.21871519999854 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04636783365652176,
            "unit": "iter/sec",
            "range": "stddev: 1.7527898957878085",
            "extra": "mean: 21.5666750232 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81988d69b4243f778039a89367d47a274c05da3c",
          "message": "fix(deps): update all non-major dependencies (#37)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-02-03T05:09:01Z",
          "tree_id": "b9a0b90c0a72a34a885de880cb1deb10be06f0f7",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/81988d69b4243f778039a89367d47a274c05da3c"
        },
        "date": 1738559561805,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.58341238550098,
            "unit": "iter/sec",
            "range": "stddev: 0.01890852996398509",
            "extra": "mean: 279.0636109999923 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04594454212173645,
            "unit": "iter/sec",
            "range": "stddev: 2.0379583071543927",
            "extra": "mean: 21.7653708976 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d2a0c89732bd3bc2cd17c3c728f936fcd6db5c6c",
          "message": "chore(deps): update all non-major dependencies (#38)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-02-10T04:30:50Z",
          "tree_id": "f641991c718c513d9289e7df4bce7112f6e2ec34",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/d2a0c89732bd3bc2cd17c3c728f936fcd6db5c6c"
        },
        "date": 1739162073577,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.580197649265011,
            "unit": "iter/sec",
            "range": "stddev: 0.019760186475037064",
            "extra": "mean: 279.3141881999986 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04579486085942022,
            "unit": "iter/sec",
            "range": "stddev: 1.9010547533297424",
            "extra": "mean: 21.836511373399997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "610aca1006eab9790e419ff923d47c5131eb1edc",
          "message": "chore(deps): update dependency ruff to >=0.9.6 (#39)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-02-17T06:29:59Z",
          "tree_id": "3501422f4539e89708dc351cbce9d3931a4d50d1",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/610aca1006eab9790e419ff923d47c5131eb1edc"
        },
        "date": 1739774028449,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.608283702298934,
            "unit": "iter/sec",
            "range": "stddev: 0.016133562008536204",
            "extra": "mean: 277.1400706000122 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.045946891936420514,
            "unit": "iter/sec",
            "range": "stddev: 1.8805474209466349",
            "extra": "mean: 21.764257773600015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "530dccd32a1b9dddf4958aec947d8026bf0ca1a4",
          "message": "chore(deps): update dependency ruff to >=0.9.7 (#40)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-02-24T06:43:26Z",
          "tree_id": "503b38604e0896ce65414e23c276acac2edb2977",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/530dccd32a1b9dddf4958aec947d8026bf0ca1a4"
        },
        "date": 1740379639482,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4158551819338103,
            "unit": "iter/sec",
            "range": "stddev: 0.02461182261599195",
            "extra": "mean: 292.7524578000032 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.0444018349316136,
            "unit": "iter/sec",
            "range": "stddev: 1.9676653364358068",
            "extra": "mean: 22.521591766199993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f6aa71e86e152d6722c570623ec49f3c81b69bb7",
          "message": "chore(deps): lock file maintenance (#41)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-03-01T06:39:41Z",
          "tree_id": "ded168ff734d489c585c76f4487f6d619073fe22",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/f6aa71e86e152d6722c570623ec49f3c81b69bb7"
        },
        "date": 1740811406896,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5611230171798653,
            "unit": "iter/sec",
            "range": "stddev: 0.01933240814335035",
            "extra": "mean: 280.81029360000116 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.0460472231140501,
            "unit": "iter/sec",
            "range": "stddev: 1.9021883409415108",
            "extra": "mean: 21.71683616019999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6a2304fbf6deccf2695e09adaebb89d7c2c2226",
          "message": "fix(deps): update all non-major dependencies (#42)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-03-03T06:52:49Z",
          "tree_id": "16975b1e802a5d1bfcd48b810ba35004e0d70c0f",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/e6a2304fbf6deccf2695e09adaebb89d7c2c2226"
        },
        "date": 1740984990657,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.560660237076637,
            "unit": "iter/sec",
            "range": "stddev: 0.022397790638685675",
            "extra": "mean: 280.8467905999976 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04633384941189991,
            "unit": "iter/sec",
            "range": "stddev: 1.9294016776764982",
            "extra": "mean: 21.5824934188 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c727601500eb25e0863c502300aa72aaf3a221c",
          "message": "chore(deps): update dependency ruff to >=0.9.10 (#43)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-03-10T06:27:55Z",
          "tree_id": "7cb0945184c1c2b7392a9a12be53c91ab2f15765",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/2c727601500eb25e0863c502300aa72aaf3a221c"
        },
        "date": 1741588301090,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.509221051016318,
            "unit": "iter/sec",
            "range": "stddev: 0.015618769578414318",
            "extra": "mean: 284.9635248000084 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04787938628817197,
            "unit": "iter/sec",
            "range": "stddev: 1.4169041021692217",
            "extra": "mean: 20.885814909600004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "31ebaed8bc1234fde3db195f21cd2a09d934db4a",
          "message": "chore(deps): update dependency ruff to >=0.11.0 (#44)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-03-17T07:09:49Z",
          "tree_id": "5af13b6b96e9f446d8938e3fe6c2c42724f3edf8",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/31ebaed8bc1234fde3db195f21cd2a09d934db4a"
        },
        "date": 1742195614636,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.467038840250134,
            "unit": "iter/sec",
            "range": "stddev: 0.026922294521006463",
            "extra": "mean: 288.4305731999973 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04668926346619519,
            "unit": "iter/sec",
            "range": "stddev: 1.6397744473909657",
            "extra": "mean: 21.418200368999997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d4426cf894db60c73b3fe8283859f0c66a8f4d05",
          "message": "fix(deps): update all non-major dependencies (#45)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-03-24T06:09:05Z",
          "tree_id": "dc0e09027a80f6da0fcaec1b9618b4477cbfe6e6",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/d4426cf894db60c73b3fe8283859f0c66a8f4d05"
        },
        "date": 1742796766410,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6320685765928125,
            "unit": "iter/sec",
            "range": "stddev: 0.013775637355078214",
            "extra": "mean: 275.3251980000016 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04635271866024464,
            "unit": "iter/sec",
            "range": "stddev: 1.825101649633869",
            "extra": "mean: 21.573707625000008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c81da1d8957a552bc1ee22bdb1029793732b8255",
          "message": "chore(deps): lock file maintenance (#46)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-01T06:07:44Z",
          "tree_id": "808d65b082a3fb379b21c3551607b3f9ec427855",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/c81da1d8957a552bc1ee22bdb1029793732b8255"
        },
        "date": 1743487886529,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.654967872061199,
            "unit": "iter/sec",
            "range": "stddev: 0.0008068963193567234",
            "extra": "mean: 273.60021620000055 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.046591245842416903,
            "unit": "iter/sec",
            "range": "stddev: 1.6747854073967339",
            "extra": "mean: 21.463259501200007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1d50268c73d172299453c8f4c3e9a29b77b1df27",
          "message": "chore(deps): update dependency ruff to >=0.11.4 (#47)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-07T05:28:48Z",
          "tree_id": "a4722f7a951b17b234f1c088aea01f0c8b3ed929",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/1d50268c73d172299453c8f4c3e9a29b77b1df27"
        },
        "date": 1744003952325,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.7380084008314545,
            "unit": "iter/sec",
            "range": "stddev: 0.0012697594830149454",
            "extra": "mean: 267.5221382000018 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04647641632165893,
            "unit": "iter/sec",
            "range": "stddev: 1.7306720494500036",
            "extra": "mean: 21.516288886799998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "05d4a3dd1c617ad0ebfc2d50bbec4e661c8ffb93",
          "message": "chore(deps): update dependency ruff to >=0.11.5 (#48)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-14T07:42:50Z",
          "tree_id": "fbc1ecd17dd14c4f104ef7e50be057d69cc39701",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/05d4a3dd1c617ad0ebfc2d50bbec4e661c8ffb93"
        },
        "date": 1744616799409,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.7014313045464635,
            "unit": "iter/sec",
            "range": "stddev: 0.000928754362719797",
            "extra": "mean: 270.16575959999614 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04583922216492734,
            "unit": "iter/sec",
            "range": "stddev: 1.7012882861634309",
            "extra": "mean: 21.815378899799992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "437e56e91a556ef7cc7b6277564348fc6f325034",
          "message": "chore(deps): update dependency ruff to >=0.11.6 (#49)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-21T06:11:34Z",
          "tree_id": "a8fda26755be0057c3c5e5378a5bd4426dd4533c",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/437e56e91a556ef7cc7b6277564348fc6f325034"
        },
        "date": 1745216137670,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6055130001343003,
            "unit": "iter/sec",
            "range": "stddev: 0.012414119761525457",
            "extra": "mean: 277.35304240000005 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04554140768103346,
            "unit": "iter/sec",
            "range": "stddev: 1.52876107006406",
            "extra": "mean: 21.95803886880001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8f31b0656960ce3a8ab4f2cd96133c3ec2b657cf",
          "message": "chore(deps): update all non-major dependencies (#50)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-28T06:34:22Z",
          "tree_id": "43496d7950768f69f9ce53ea0990052f3c6c212e",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/8f31b0656960ce3a8ab4f2cd96133c3ec2b657cf"
        },
        "date": 1745822289378,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6457583871742383,
            "unit": "iter/sec",
            "range": "stddev: 0.0007671476316547627",
            "extra": "mean: 274.2913528000088 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.046106302514305385,
            "unit": "iter/sec",
            "range": "stddev: 1.718038037561401",
            "extra": "mean: 21.689008779000016 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d14f1955d23a82986cc1165e9609431a110f2cd4",
          "message": "chore(deps): lock file maintenance (#51)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-05-01T08:16:44Z",
          "tree_id": "87f79f9e8838660357c14e7773b2a77d25fc8d3a",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/d14f1955d23a82986cc1165e9609431a110f2cd4"
        },
        "date": 1746087645452,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6729361191071095,
            "unit": "iter/sec",
            "range": "stddev: 0.0012618080375376606",
            "extra": "mean: 272.2617458000059 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.045273006215929584,
            "unit": "iter/sec",
            "range": "stddev: 1.9266698879735562",
            "extra": "mean: 22.08821731940001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d9322204a00e8b84a71b9029ea6555de07032074",
          "message": "chore(deps): lock file maintenance (#53)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-01T05:23:57Z",
          "tree_id": "0dd62d49b07e985b9e9664df05dfbf072d78c074",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/d9322204a00e8b84a71b9029ea6555de07032074"
        },
        "date": 1748755671747,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.6377463503654566,
            "unit": "iter/sec",
            "range": "stddev: 0.00058383208950186",
            "extra": "mean: 274.8954720000029 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04684201745594714,
            "unit": "iter/sec",
            "range": "stddev: 1.7204112823572675",
            "extra": "mean: 21.348354625000002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ed050c55fef06ea3ed32650631025f847169a36",
          "message": "chore(deps): lock file maintenance (#54)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-01T05:40:12Z",
          "tree_id": "693d42410d25c93ff2d6b498df3b5767373dec86",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/1ed050c55fef06ea3ed32650631025f847169a36"
        },
        "date": 1751348640647,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.3721663648941598,
            "unit": "iter/sec",
            "range": "stddev: 0.017381270508673986",
            "extra": "mean: 296.5452744000032 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04586189707197995,
            "unit": "iter/sec",
            "range": "stddev: 1.81012567095807",
            "extra": "mean: 21.804593002999997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "45d03640938c55475d172e4fb1327bcc8db04820",
          "message": "chore(deps): lock file maintenance (#55)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-08-01T01:53:41Z",
          "tree_id": "cb4d291f0f14dd6c8c4af5d87ea5953dbc45b46e",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/45d03640938c55475d172e4fb1327bcc8db04820"
        },
        "date": 1754013445080,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5017559565749257,
            "unit": "iter/sec",
            "range": "stddev: 0.001028492940770602",
            "extra": "mean: 285.5710142000021 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04590309115446677,
            "unit": "iter/sec",
            "range": "stddev: 1.6246152733373094",
            "extra": "mean: 21.785025253199997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a04adfe3902aa4b3d581e7ea9a266442ca44666",
          "message": "chore(deps): update dependency fastapi to >=0.116.1 (#52)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-08-19T21:15:16Z",
          "tree_id": "c3d60d6dab149480c4648b9a1fc79e4a8fdb8d60",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/3a04adfe3902aa4b3d581e7ea9a266442ca44666"
        },
        "date": 1755638336671,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4131014157316235,
            "unit": "iter/sec",
            "range": "stddev: 0.0005473281401759652",
            "extra": "mean: 292.98865699999794 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.0470642126258269,
            "unit": "iter/sec",
            "range": "stddev: 1.1989834297084945",
            "extra": "mean: 21.2475667648 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "b5236827229a70fa8430ff345ea093a9ee1b1f0a",
          "message": "fix(renovate): don't update python requirement\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2025-09-12T23:56:35+02:00",
          "tree_id": "3229b7129b4dadd43fbb664d1c0bceb046692bc7",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/b5236827229a70fa8430ff345ea093a9ee1b1f0a"
        },
        "date": 1757714425127,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.393382243187712,
            "unit": "iter/sec",
            "range": "stddev: 0.0008986822790823852",
            "extra": "mean: 294.6912338000004 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.046506079126941546,
            "unit": "iter/sec",
            "range": "stddev: 1.6080689038497797",
            "extra": "mean: 21.50256522960001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d07749b0eb62e857f3578271947edcd5b371f155",
          "message": "chore(deps): update all non-major dependencies (#56)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-14T01:00:34Z",
          "tree_id": "245da22a728847aacf6cf9657b0daea1e79b4de2",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/d07749b0eb62e857f3578271947edcd5b371f155"
        },
        "date": 1757811868313,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.451379852208164,
            "unit": "iter/sec",
            "range": "stddev: 0.002984636709076904",
            "extra": "mean: 289.7391891999973 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.045600694234439396,
            "unit": "iter/sec",
            "range": "stddev: 1.4820772950540155",
            "extra": "mean: 21.92949069719999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "78694d9d3ad80cea604a5889c72ad5370a7a33de",
          "message": "chore(deps): update fastapi submodule to 0.117.1\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2025-09-21T15:20:30+02:00",
          "tree_id": "0acb56a5060807362f517df315a88a170b9d3fb9",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/78694d9d3ad80cea604a5889c72ad5370a7a33de"
        },
        "date": 1758461052386,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4546834755558957,
            "unit": "iter/sec",
            "range": "stddev: 0.013168572961939016",
            "extra": "mean: 289.4621192001068 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04804970104041526,
            "unit": "iter/sec",
            "range": "stddev: 0.7507812826263193",
            "extra": "mean: 20.81178401419993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "7323eed49859fb1583fa4b6cf2e40c543be92993",
          "message": "chore(ci): add python 3.13 to test matrix\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2025-09-21T15:22:17+02:00",
          "tree_id": "367ea5b7adcbca11ad63f4ad0f00e1489447dc61",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/7323eed49859fb1583fa4b6cf2e40c543be92993"
        },
        "date": 1758461158379,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.447867663071677,
            "unit": "iter/sec",
            "range": "stddev: 0.012066640672336173",
            "extra": "mean: 290.03433360000486 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.048075043245195334,
            "unit": "iter/sec",
            "range": "stddev: 0.6105944839467423",
            "extra": "mean: 20.800813322199993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4164020017814eb1696ff6eb7bcff1730812e370",
          "message": "fix(deps): update all non-major dependencies (#57)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-22T05:53:44Z",
          "tree_id": "d9bab05801ccb38c4edb480d3fa45c51512aeba6",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/4164020017814eb1696ff6eb7bcff1730812e370"
        },
        "date": 1758520660683,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.450790800784395,
            "unit": "iter/sec",
            "range": "stddev: 0.01416168719172842",
            "extra": "mean: 289.7886478000032 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04576751660080706,
            "unit": "iter/sec",
            "range": "stddev: 1.8058888216974702",
            "extra": "mean: 21.84955781460002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5140e4d4029f44ddc6205f42d60e5d5ec7b4b492",
          "message": "fix: compatibility with fastapi 0.118.0 (#60)\n\n* fix: compatibility with fastapi 0.118.0\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>\n\n* [pre-commit.ci] auto fixes from pre-commit.com hooks\n\nfor more information, see https://pre-commit.ci\n\n---------\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>\nCo-authored-by: pre-commit-ci[bot] <66853113+pre-commit-ci[bot]@users.noreply.github.com>",
          "timestamp": "2025-10-07T21:51:20+02:00",
          "tree_id": "c563c166f4971b03c765f34ebc125fe8d4e84a9e",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/5140e4d4029f44ddc6205f42d60e5d5ec7b4b492"
        },
        "date": 1759866907694,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.2316189603150764,
            "unit": "iter/sec",
            "range": "stddev: 0.015375375291670781",
            "extra": "mean: 309.44242260000294 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04528420675612739,
            "unit": "iter/sec",
            "range": "stddev: 1.4977981753137166",
            "extra": "mean: 22.082754046799998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6d722d2ad3df62f49494cf88935ed4acd8fad418",
          "message": "chore(deps): update dependency ruff to >=0.14.0 (#58)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-10-08T03:43:09Z",
          "tree_id": "fe710b38a39b79fbeb6cb57d2476409903a752eb",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/6d722d2ad3df62f49494cf88935ed4acd8fad418"
        },
        "date": 1759895216031,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.3326645008945706,
            "unit": "iter/sec",
            "range": "stddev: 0.017827081757605445",
            "extra": "mean: 300.06020700000704 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04555831710994053,
            "unit": "iter/sec",
            "range": "stddev: 1.4525548057139865",
            "extra": "mean: 21.9498889212 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "36153310b9467266882082fbf095a3b30b2f18ac",
          "message": "chore(deps): lock file maintenance (#59)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-10-08T07:37:13Z",
          "tree_id": "da8fa7394f06c0057fdd10a9d81d068a34444bca",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/36153310b9467266882082fbf095a3b30b2f18ac"
        },
        "date": 1759909264669,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4822163524281873,
            "unit": "iter/sec",
            "range": "stddev: 0.0006979183355028249",
            "extra": "mean: 287.17342599999256 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.046333027141192945,
            "unit": "iter/sec",
            "range": "stddev: 1.5444119683458486",
            "extra": "mean: 21.582876442600007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dfbe6fe7c3ec55cc0235b79b643308008a8fa69b",
          "message": "chore(deps): update fastapi to 0.119.0 (#61)\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2025-10-11T22:12:27+02:00",
          "tree_id": "8ed71abd86aad3e609b3652cd49671b6c4d65d61",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/dfbe6fe7c3ec55cc0235b79b643308008a8fa69b"
        },
        "date": 1760213784471,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.3889214090534234,
            "unit": "iter/sec",
            "range": "stddev: 0.02041361949594045",
            "extra": "mean: 295.07913560005363 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04312373491053391,
            "unit": "iter/sec",
            "range": "stddev: 1.9645889201218052",
            "extra": "mean: 23.189086058400015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c3fba4477b09422bd94f910c8a9bdb7969ead1dd",
          "message": "chore(ci): test with python 3.14 (#62)\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2025-10-11T22:15:26+02:00",
          "tree_id": "05b101a8fed821605a69f13867a2cafa93bc8a94",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/c3fba4477b09422bd94f910c8a9bdb7969ead1dd"
        },
        "date": 1760213956911,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4900948695944973,
            "unit": "iter/sec",
            "range": "stddev: 0.011513012321127383",
            "extra": "mean: 286.5251626000031 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04522507581146231,
            "unit": "iter/sec",
            "range": "stddev: 1.4763490805215165",
            "extra": "mean: 22.11162683660001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "845532f49b4aa19ba34b37e261f75708f1eb719d",
          "message": "chore(deps): update dependency ruff to >=0.14.1 (#63)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-10-20T05:52:37Z",
          "tree_id": "3f0fa63819de6dc215bc9172e80c1a24df2c18cd",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/845532f49b4aa19ba34b37e261f75708f1eb719d"
        },
        "date": 1760939781315,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4787374408644096,
            "unit": "iter/sec",
            "range": "stddev: 0.014154692720997404",
            "extra": "mean: 287.46061380002175 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.045005636393927996,
            "unit": "iter/sec",
            "range": "stddev: 1.6077478309291564",
            "extra": "mean: 22.21943916639998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b9b63e83e8b0aac9827c6f1dd99c88274586553c",
          "message": "fix(deps): update all non-major dependencies (#64)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-10-27T04:57:40Z",
          "tree_id": "861e2bb17c710299b9110bb27df79091b4ab9027",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/b9b63e83e8b0aac9827c6f1dd99c88274586553c"
        },
        "date": 1761541292436,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4810305348619504,
            "unit": "iter/sec",
            "range": "stddev: 0.010753621224570355",
            "extra": "mean: 287.27125199999364 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.045087855197874296,
            "unit": "iter/sec",
            "range": "stddev: 1.4194959606973385",
            "extra": "mean: 22.178921476999996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "969ad764502d28a9574dad9801ef98022304c1ad",
          "message": "chore: update fastapi to 0.120.3 (#65)\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2025-10-30T22:01:15+01:00",
          "tree_id": "e3b915ba1d87ec6d5614ed1435ac49481c358cef",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/969ad764502d28a9574dad9801ef98022304c1ad"
        },
        "date": 1761858297714,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.497203022703904,
            "unit": "iter/sec",
            "range": "stddev: 0.01202201197012781",
            "extra": "mean: 285.94279300000096 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04660354601428598,
            "unit": "iter/sec",
            "range": "stddev: 1.4010684520488412",
            "extra": "mean: 21.457594657999998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e80a421079db781e5ada7e28a14781610051ce8f",
          "message": "chore(deps): lock file maintenance (#66)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-11-01T05:54:01Z",
          "tree_id": "0f0d4aa411ddde9bd150d3141f5fce63cdf166bb",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/e80a421079db781e5ada7e28a14781610051ce8f"
        },
        "date": 1761976661828,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5685480649201047,
            "unit": "iter/sec",
            "range": "stddev: 0.009996717493252797",
            "extra": "mean: 280.22601400000724 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04584045585547349,
            "unit": "iter/sec",
            "range": "stddev: 1.8705983483412223",
            "extra": "mean: 21.814791788999997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2412241012291d64ece3dad9ae07806b74c9b7fd",
          "message": "fix(deps): update all non-major dependencies (#67)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-11-03T06:14:33Z",
          "tree_id": "1a9d112242688f658c039479292704d6fe9f9416",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/2412241012291d64ece3dad9ae07806b74c9b7fd"
        },
        "date": 1762150697147,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5312364966840724,
            "unit": "iter/sec",
            "range": "stddev: 0.014569701696609788",
            "extra": "mean: 283.18692359999886 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04598871466345501,
            "unit": "iter/sec",
            "range": "stddev: 1.408969102542964",
            "extra": "mean: 21.744465078400008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "77bf7c08719d24ddb361a9e4d71f7b9db042dcc4",
          "message": "chore: update fastapi to 0.121.0 (#68)\n\n* chore: update fastapi to 0.121.0\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>\n\n* enable renovate pre-commit manager\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>\n\n* adapt upstream changes\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>\n\n---------\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2025-11-03T19:48:29+01:00",
          "tree_id": "595b829a761e2b1fbbf6722e0efc08409660c0d3",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/77bf7c08719d24ddb361a9e4d71f7b9db042dcc4"
        },
        "date": 1762195996004,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5570484206374666,
            "unit": "iter/sec",
            "range": "stddev: 0.012383664515689247",
            "extra": "mean: 281.131961600002 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.034052851935943006,
            "unit": "iter/sec",
            "range": "stddev: 2.105428596042738",
            "extra": "mean: 29.366115997599998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "7211ca0c6e5972bb1b35ea9eed32a93b6f52e85a",
          "message": "fix(renovate): don't update dependencies that dropped python 3.9\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2025-11-29T14:23:14+01:00",
          "tree_id": "f77b699c228bce81e3aa4cdff36c82e4f8a52e6c",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/7211ca0c6e5972bb1b35ea9eed32a93b6f52e85a"
        },
        "date": 1764422898019,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5603595204900826,
            "unit": "iter/sec",
            "range": "stddev: 0.01116326337215195",
            "extra": "mean: 280.87051160000556 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.03457653344580401,
            "unit": "iter/sec",
            "range": "stddev: 1.7734520706223955",
            "extra": "mean: 28.921349260400007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd3c88684435feedba2d7ac94d1a20bed80f74a9",
          "message": "chore: update fastapi to 0.122.0 and stop testing with python 3.9 (#70)\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2025-11-29T14:31:30+01:00",
          "tree_id": "2a122beec6d0847449dc686e5c3289de59d94793",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/cd3c88684435feedba2d7ac94d1a20bed80f74a9"
        },
        "date": 1764423321214,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.815756068647608,
            "unit": "iter/sec",
            "range": "stddev: 0.01160814237466941",
            "extra": "mean: 262.0712598000068 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04053715088467977,
            "unit": "iter/sec",
            "range": "stddev: 1.3667105461237445",
            "extra": "mean: 24.668729256399978 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "261ff1e94bc530ecdb10a098075592d8d4f62f0f",
          "message": "fix(deps): update all non-major dependencies (#69)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-11-29T14:30:39+01:00",
          "tree_id": "8ecc1ebc42d89d3d122fdfaef3b185bd0926c511",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/261ff1e94bc530ecdb10a098075592d8d4f62f0f"
        },
        "date": 1764423320845,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.57963154513168,
            "unit": "iter/sec",
            "range": "stddev: 0.01004445120928161",
            "extra": "mean: 279.35836059999133 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.034534281920659424,
            "unit": "iter/sec",
            "range": "stddev: 2.107444693182953",
            "extra": "mean: 28.956733552400017 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58c57a70802d7c7d5a27a10dee3377a55972ab9b",
          "message": "fix(deps): update dependency fastapi to >=0.123.0 (#71)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-01T08:30:13Z",
          "tree_id": "59abe16b70f8ac59a11d48c13cb694070bb782de",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/58c57a70802d7c7d5a27a10dee3377a55972ab9b"
        },
        "date": 1764578063675,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.8804169276716403,
            "unit": "iter/sec",
            "range": "stddev: 0.009577173912918797",
            "extra": "mean: 257.7042669999969 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.03885811207571434,
            "unit": "iter/sec",
            "range": "stddev: 1.4011132378896491",
            "extra": "mean: 25.734652214999993 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b62d78942d7b00c50c8724c366458408e16680d",
          "message": "chore(deps): lock file maintenance (#72)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-01T13:07:19Z",
          "tree_id": "994db34c692378075ecde8804ddf689b3727b689",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/2b62d78942d7b00c50c8724c366458408e16680d"
        },
        "date": 1764594727622,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.582880999742581,
            "unit": "iter/sec",
            "range": "stddev: 0.011035793645036856",
            "extra": "mean: 279.1049995999998 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.0328982713009972,
            "unit": "iter/sec",
            "range": "stddev: 2.637300630063229",
            "extra": "mean: 30.396733945399994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c6a6a20003ac8112383c46d845bbbca4b35fef26",
          "message": "chore(deps): lock file maintenance (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-01T14:45:10Z",
          "tree_id": "bd9ad173aaedeaa1430072acb80349c5c28fcc2b",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/c6a6a20003ac8112383c46d845bbbca4b35fef26"
        },
        "date": 1769957559289,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5548101665287484,
            "unit": "iter/sec",
            "range": "stddev: 0.014139189789980421",
            "extra": "mean: 281.3089737999974 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.019796888668133474,
            "unit": "iter/sec",
            "range": "stddev: 2.9278940550488866",
            "extra": "mean: 50.51298801360001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "54fab49c1e7218a05d2c334590a63d81199b5511",
          "message": "fix: compatibility with fastapi 0.128.5 (#75)\n\nCo-authored-by: Jan Vollmer <j.vollmer@mci.de>",
          "timestamp": "2026-02-09T11:43:21+01:00",
          "tree_id": "6cab2e1d8c48da009d099b4eb68d5d8559681f35",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/54fab49c1e7218a05d2c334590a63d81199b5511"
        },
        "date": 1770634241855,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5380858024584296,
            "unit": "iter/sec",
            "range": "stddev: 0.0024682730566931185",
            "extra": "mean: 282.63870800000177 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.01962820417775464,
            "unit": "iter/sec",
            "range": "stddev: 2.9867903028318152",
            "extra": "mean: 50.947095869999984 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "j.vollmer@mci.de",
            "name": "Jan Vollmer"
          },
          "committer": {
            "email": "j.vollmer@mci.de",
            "name": "Jan Vollmer"
          },
          "distinct": true,
          "id": "50195927ef59f021a24d1970e5147f6ac5447469",
          "message": "fix: compatibility with fastapi 0.128.5 (#75)",
          "timestamp": "2026-02-09T11:44:12+01:00",
          "tree_id": "6cab2e1d8c48da009d099b4eb68d5d8559681f35",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/50195927ef59f021a24d1970e5147f6ac5447469"
        },
        "date": 1770634312962,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.561244518634832,
            "unit": "iter/sec",
            "range": "stddev: 0.008532015920609473",
            "extra": "mean: 280.8007129999993 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.01974363054203545,
            "unit": "iter/sec",
            "range": "stddev: 3.236574516830908",
            "extra": "mean: 50.649245987000015 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "446741e42eebb53480bc6e182b6e115313ebaf32",
          "message": "fix: compatibility with fastapi 0.128.5 (#75)",
          "timestamp": "2026-02-09T11:45:10+01:00",
          "tree_id": "6cab2e1d8c48da009d099b4eb68d5d8559681f35",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/446741e42eebb53480bc6e182b6e115313ebaf32"
        },
        "date": 1770634352605,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5630041865149167,
            "unit": "iter/sec",
            "range": "stddev: 0.010262666769887869",
            "extra": "mean: 280.662033400003 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.019641330030878253,
            "unit": "iter/sec",
            "range": "stddev: 3.3030110981934575",
            "extra": "mean: 50.9130490872 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "625f1836653ad5d646b888737429ec368ce620b7",
          "message": "chore(deps): update all non-major dependencies (#73)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-09T13:08:18Z",
          "tree_id": "bd6369f5f95d364126c35d950166952520c3329b",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/625f1836653ad5d646b888737429ec368ce620b7"
        },
        "date": 1770642934511,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5932421848235894,
            "unit": "iter/sec",
            "range": "stddev: 0.00925384390321334",
            "extra": "mean: 278.3001948000049 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.019590054550395343,
            "unit": "iter/sec",
            "range": "stddev: 3.299429827726016",
            "extra": "mean: 51.04631012779999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2ae405f883a44fa7b7c970a256d26b7e135203b",
          "message": "fix: compatibility with fastapi 0.132.0 and drop python 3.9 (#78)\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2026-02-23T22:27:58+01:00",
          "tree_id": "dfd4b184eb06e450e084de7eefec10b66505b774",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/f2ae405f883a44fa7b7c970a256d26b7e135203b"
        },
        "date": 1771882528194,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.554363811806763,
            "unit": "iter/sec",
            "range": "stddev: 0.01096762875527341",
            "extra": "mean: 281.3443004000419 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.01987097748107743,
            "unit": "iter/sec",
            "range": "stddev: 3.200501833433304",
            "extra": "mean: 50.3246506596 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a9af30a873dd1eaa539edb99d78d18dc1167ff7",
          "message": "chore(deps): update all non-major dependencies (#77)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-24T02:00:48Z",
          "tree_id": "c3066f631a5800f0a28e4be59435cc88fd62c8b2",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/0a9af30a873dd1eaa539edb99d78d18dc1167ff7"
        },
        "date": 1771898874949,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4926588875089672,
            "unit": "iter/sec",
            "range": "stddev: 0.01785178413171161",
            "extra": "mean: 286.31481980000046 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.01992102421721966,
            "unit": "iter/sec",
            "range": "stddev: 3.382364442881717",
            "extra": "mean: 50.1982221946 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d221d3faaaadac99bf12aebb2d1ad341aac84c45",
          "message": "chore(deps): lock file maintenance (#79)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-01T07:51:02Z",
          "tree_id": "53105c91c5085f32004a9f955e2317244f317941",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/d221d3faaaadac99bf12aebb2d1ad341aac84c45"
        },
        "date": 1772351895400,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.481829404393718,
            "unit": "iter/sec",
            "range": "stddev: 0.017017473136340548",
            "extra": "mean: 287.20534060000205 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.020205896770015396,
            "unit": "iter/sec",
            "range": "stddev: 2.563190993092078",
            "extra": "mean: 49.490503261600004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a0e966d0317cfa2b1d399fc83c4acc216de92db6",
          "message": "chore: bump fastapi to version 0.135.1 (#80)\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2026-03-01T21:59:47+01:00",
          "tree_id": "bb4a6fe9c14e45815d671fef63cfd19882b63440",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/a0e966d0317cfa2b1d399fc83c4acc216de92db6"
        },
        "date": 1772399225634,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.258330437557342,
            "unit": "iter/sec",
            "range": "stddev: 0.01655769834230777",
            "extra": "mean: 306.90564359999826 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.019495358855409747,
            "unit": "iter/sec",
            "range": "stddev: 3.3938827196919106",
            "extra": "mean: 51.2942596962 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0739706066fe24c2860311cfc03de27c6dc0967f",
          "message": "fix(deps): update all non-major dependencies (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-02T10:46:36Z",
          "tree_id": "1cd817e9908dfbbd59e31e566abc40e2ac6f26d0",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/0739706066fe24c2860311cfc03de27c6dc0967f"
        },
        "date": 1772448832542,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4134052438601463,
            "unit": "iter/sec",
            "range": "stddev: 0.024693470205621293",
            "extra": "mean: 292.96257800000376 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.01996305278085484,
            "unit": "iter/sec",
            "range": "stddev: 2.6769195824450858",
            "extra": "mean: 50.0925390008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7355f244b658a55489abe510eaddd138c63114cf",
          "message": "chore(deps): update all non-major dependencies (#82)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-09T04:42:55Z",
          "tree_id": "8eefeebd98e35b66db4dc879db4e03d0af53cb3c",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/7355f244b658a55489abe510eaddd138c63114cf"
        },
        "date": 1773031799478,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.516390417921931,
            "unit": "iter/sec",
            "range": "stddev: 0.010305869004548853",
            "extra": "mean: 284.3825289999984 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.02015757034449294,
            "unit": "iter/sec",
            "range": "stddev: 1.930868959729112",
            "extra": "mean: 49.60915343020001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "650803c925402e24ec5d2dae7b172e954d380479",
          "message": "chore(deps): update all non-major dependencies (#83)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-16T01:59:32Z",
          "tree_id": "5fc24a8ec0b9bb1861ff990ca93631c075fe6f4e",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/650803c925402e24ec5d2dae7b172e954d380479"
        },
        "date": 1773626811080,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5131749562491335,
            "unit": "iter/sec",
            "range": "stddev: 0.0019281721514141",
            "extra": "mean: 284.6428123999999 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.019443075716637833,
            "unit": "iter/sec",
            "range": "stddev: 3.327852891611433",
            "extra": "mean: 51.4321918288 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d572c1ea4adb73f17ecdb820613d79973fda22b9",
          "message": "chore(deps): update all non-major dependencies (#84)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-23T05:49:25Z",
          "tree_id": "a8b3e4d9d78d2219169989719c41ce0d2eb96d14",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/d572c1ea4adb73f17ecdb820613d79973fda22b9"
        },
        "date": 1774245436254,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.553598810750847,
            "unit": "iter/sec",
            "range": "stddev: 0.010692614660224154",
            "extra": "mean: 281.4048668000055 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.020676922844299166,
            "unit": "iter/sec",
            "range": "stddev: 1.4959721184330093",
            "extra": "mean: 48.363095782200006 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8ffefeda2f713c158ceeeb757e82383cb8c4e865",
          "message": "fix(deps): update all non-major dependencies (#85)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-30T05:02:52Z",
          "tree_id": "9666d79ad63d8c2831dacb177c1612fb454e4c41",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/8ffefeda2f713c158ceeeb757e82383cb8c4e865"
        },
        "date": 1774847356921,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.8184874593601297,
            "unit": "iter/sec",
            "range": "stddev: 0.0153019683569965",
            "extra": "mean: 261.88379840000096 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.022214035858337762,
            "unit": "iter/sec",
            "range": "stddev: 1.627359870124658",
            "extra": "mean: 45.01658349600001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e89b0ef0798c3bfee6a2176fb902d64b4b00909e",
          "message": "chore(deps): lock file maintenance (#86)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-01T05:17:11Z",
          "tree_id": "24d170b0b33d791a6a7c153fcc4a9830a9de6b6e",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/e89b0ef0798c3bfee6a2176fb902d64b4b00909e"
        },
        "date": 1775021063181,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.491960997354526,
            "unit": "iter/sec",
            "range": "stddev: 0.01019841698790234",
            "extra": "mean: 286.3720416000035 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.01987194326951582,
            "unit": "iter/sec",
            "range": "stddev: 3.5967558012553162",
            "extra": "mean: 50.3222048512 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71a3d5df90e6dc98ead4a58aacee30b12c09f6d6",
          "message": "fix(deps): update all non-major dependencies (#87)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-06T02:05:59Z",
          "tree_id": "4bf9b63cd250305083217827f6bb0de8306b650f",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/71a3d5df90e6dc98ead4a58aacee30b12c09f6d6"
        },
        "date": 1775441606467,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4292808742795273,
            "unit": "iter/sec",
            "range": "stddev: 0.011735484870058183",
            "extra": "mean: 291.6063269999995 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.019971624529804093,
            "unit": "iter/sec",
            "range": "stddev: 2.958271612845736",
            "extra": "mean: 50.0710394644 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f307ce5d984e43b1890f6c2d4cf1752015adadc3",
          "message": "chore(deps): update all non-major dependencies (#88)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-13T13:51:17Z",
          "tree_id": "096e15531bff22203629e56ee63b56ae2d2b6be3",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/f307ce5d984e43b1890f6c2d4cf1752015adadc3"
        },
        "date": 1776088665594,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.92771653273239,
            "unit": "iter/sec",
            "range": "stddev: 0.0010740313466272367",
            "extra": "mean: 254.60085820000134 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.02225695200316717,
            "unit": "iter/sec",
            "range": "stddev: 1.6763128442300654",
            "extra": "mean: 44.9297819332 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0384221a03f462ac622b729115f986c0992bff12",
          "message": "fix(deps): update all non-major dependencies (#89)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-20T08:48:12Z",
          "tree_id": "580a7b1e16d3cf7f1d0bf3939982dd03d0220c50",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/0384221a03f462ac622b729115f986c0992bff12"
        },
        "date": 1776675340534,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4122207771292805,
            "unit": "iter/sec",
            "range": "stddev: 0.013016163401880308",
            "extra": "mean: 293.0642726000002 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.019481140821132892,
            "unit": "iter/sec",
            "range": "stddev: 3.744384722213448",
            "extra": "mean: 51.331696084 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97a88b32d581a41c34446f7cb4e41cb91dbcc900",
          "message": "fix(deps): update all non-major dependencies (#90)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-27T05:37:31Z",
          "tree_id": "5aa7da33d41e39babfaf4008af2b69c59bfec3c0",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/97a88b32d581a41c34446f7cb4e41cb91dbcc900"
        },
        "date": 1777268702376,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.493551599313815,
            "unit": "iter/sec",
            "range": "stddev: 0.00359323354999115",
            "extra": "mean: 286.24165739999796 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.019316741343505636,
            "unit": "iter/sec",
            "range": "stddev: 2.989438685708473",
            "extra": "mean: 51.76856604419999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d14553245ec09369f28126276ed323abd44d435e",
          "message": "chore(deps): lock file maintenance (#91)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-01T14:26:16Z",
          "tree_id": "a687977d1bc50bcdc29e0a1c45e7ecafaea33295",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/d14553245ec09369f28126276ed323abd44d435e"
        },
        "date": 1777646019301,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.4736624123074358,
            "unit": "iter/sec",
            "range": "stddev: 0.012312756393879371",
            "extra": "mean: 287.88059439999927 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.01929426869464469,
            "unit": "iter/sec",
            "range": "stddev: 3.344409753335771",
            "extra": "mean: 51.82886254079999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b07826248aaf6e8dfd71c758cb989cf4bf47f2d",
          "message": "chore(deps): update dependency pip to >=26.1.1 (#92)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-11T05:59:40Z",
          "tree_id": "b200d143353ecf40f9aa8d018a30d69b21c07943",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/1b07826248aaf6e8dfd71c758cb989cf4bf47f2d"
        },
        "date": 1778479595644,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.722809734089787,
            "unit": "iter/sec",
            "range": "stddev: 0.011264821825081865",
            "extra": "mean: 268.61431860000664 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.021179883264861445,
            "unit": "iter/sec",
            "range": "stddev: 3.7279577452024353",
            "extra": "mean: 47.2146133902 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48998a8bb1ca9ac46220a6bbcbe5e20da6e421d1",
          "message": "chore(deps): update all non-major dependencies (#93)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-18T04:58:34Z",
          "tree_id": "05d16213459db526b5bb944e40f840e4f41c9dce",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/48998a8bb1ca9ac46220a6bbcbe5e20da6e421d1"
        },
        "date": 1779080736702,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.7171205097591593,
            "unit": "iter/sec",
            "range": "stddev: 0.0053856660834495935",
            "extra": "mean: 269.02544519999765 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.02069640023801451,
            "unit": "iter/sec",
            "range": "stddev: 4.026677684397172",
            "extra": "mean: 48.317581246 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38b6f3a0056bc87a76005f30205f00dfdc052ba4",
          "message": "fix(deps): update all non-major dependencies (#94)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-25T05:49:45Z",
          "tree_id": "1ce9e97309e9d41d1bf8b499eb1ee1ff446796d1",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/38b6f3a0056bc87a76005f30205f00dfdc052ba4"
        },
        "date": 1779688619183,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5251803480679613,
            "unit": "iter/sec",
            "range": "stddev: 0.01003454329432636",
            "extra": "mean: 283.67342980000103 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.019833315256922553,
            "unit": "iter/sec",
            "range": "stddev: 3.5634231223298602",
            "extra": "mean: 50.42021402100001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "54d23fca06fa05f034074443acb013de70445570",
          "message": "chore(deps): update all non-major dependencies (#95)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-08T05:36:04Z",
          "tree_id": "1db43d8c96a3b01a5213a55d25a492c3b0fef212",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/54d23fca06fa05f034074443acb013de70445570"
        },
        "date": 1780897408070,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.562231954647068,
            "unit": "iter/sec",
            "range": "stddev: 0.0031091022350216322",
            "extra": "mean: 280.7228761999795 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.01964914595891266,
            "unit": "iter/sec",
            "range": "stddev: 3.0345364288648353",
            "extra": "mean: 50.89279717759996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e77f346613d54f3b6f0e4b79173eca980dc8f520",
          "message": "fix(deps): update all non-major dependencies (#96)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-15T05:02:02Z",
          "tree_id": "e9d12383119b428cacf596f8ecdf34fda4179256",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/e77f346613d54f3b6f0e4b79173eca980dc8f520"
        },
        "date": 1781500124079,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.7461479428356084,
            "unit": "iter/sec",
            "range": "stddev: 0.0015137319461834304",
            "extra": "mean: 266.9408723999993 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.02152251781741642,
            "unit": "iter/sec",
            "range": "stddev: 3.2686691325498543",
            "extra": "mean: 46.4629653688 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "d7f990cadcf488f9d28a8993620d9619a86eb6df",
          "message": "chore: fix linting\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2026-06-20T13:34:15+02:00",
          "tree_id": "971f90aa6f2cfa8cd16ca791e8f7eba98f893387",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/d7f990cadcf488f9d28a8993620d9619a86eb6df"
        },
        "date": 1781955937107,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 0.028103355415531148,
            "unit": "iter/sec",
            "range": "stddev: 1.560973440062125",
            "extra": "mean: 35.58293966020001 sec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.01973138054846377,
            "unit": "iter/sec",
            "range": "stddev: 2.68286497294762",
            "extra": "mean: 50.68069097059998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "2c870279fa0802e5be35c2c6b676c6e21a37743f",
          "message": "fix: revert performance regression\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2026-06-20T15:02:51+02:00",
          "tree_id": "3a69fe67ed8486858ca38ffeea9c4f957f9bc538",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/2c870279fa0802e5be35c2c6b676c6e21a37743f"
        },
        "date": 1781960626794,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 1.8662465515757634,
            "unit": "iter/sec",
            "range": "stddev: 0.039810955786118825",
            "extra": "mean: 535.834881599996 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 1.7759498382314625,
            "unit": "iter/sec",
            "range": "stddev: 0.022078423267399297",
            "extra": "mean: 563.0789668000006 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "29bd64005e932f31ecd0a3bb6aafe44c07b5ff0a",
          "message": "fix: test was broken after disabling unconditional patch\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2026-06-20T16:15:02+02:00",
          "tree_id": "8e0fc65ae505995271aa8b0a84983edc37cf4a7e",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/29bd64005e932f31ecd0a3bb6aafe44c07b5ff0a"
        },
        "date": 1781965297119,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 1.7975993752778587,
            "unit": "iter/sec",
            "range": "stddev: 0.0304469868556886",
            "extra": "mean: 556.2974785999955 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.021504153046627006,
            "unit": "iter/sec",
            "range": "stddev: 2.565034162668797",
            "extra": "mean: 46.502645225399995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "564461b0de7b5e2967c3fae3479674f9409f65fb",
          "message": "chore: update README with new usage example\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2026-06-20T16:39:37+02:00",
          "tree_id": "c19fcad3b7cafc306ef6fe92cb013b6051615f5f",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/564461b0de7b5e2967c3fae3479674f9409f65fb"
        },
        "date": 1781966771326,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 1.8296513911156451,
            "unit": "iter/sec",
            "range": "stddev: 0.023802817577844904",
            "extra": "mean: 546.5522038000046 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.021322643054405926,
            "unit": "iter/sec",
            "range": "stddev: 2.0732358677517917",
            "extra": "mean: 46.89850115900002 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "33ea25a9950234f1dc6b988c3e4fa2d7fa3808a3",
          "message": "chore: add a changelog url to package metadata\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2026-06-20T16:42:20+02:00",
          "tree_id": "5a52ecfb4b56890f733b3741ce5bf0cfe478b1f8",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/33ea25a9950234f1dc6b988c3e4fa2d7fa3808a3"
        },
        "date": 1781966891577,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 2.0668322065884444,
            "unit": "iter/sec",
            "range": "stddev: 0.018098032637614937",
            "extra": "mean: 483.832212800003 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.024003316608960025,
            "unit": "iter/sec",
            "range": "stddev: 1.8396136817687163",
            "extra": "mean: 41.66090946060001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "c8a1fd2f150b0de1e2d119d68fb1aa8c00b27ceb",
          "message": "chore: add more trove classifiers to package metadata\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2026-06-20T16:48:21+02:00",
          "tree_id": "40a9090b2ff99c1fddf5c6a0ab80295b99d3a462",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/c8a1fd2f150b0de1e2d119d68fb1aa8c00b27ceb"
        },
        "date": 1781967270838,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 1.9323046371830435,
            "unit": "iter/sec",
            "range": "stddev: 0.024952357131746733",
            "extra": "mean: 517.5167418000001 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.023082063985661816,
            "unit": "iter/sec",
            "range": "stddev: 3.038778884458685",
            "extra": "mean: 43.323681999200026 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e77fcbda8f5b4e861b11029143c5cda2e1506c48",
          "message": "chore(deps): update pre-commit hook pre-commit/mirrors-mypy to v2 (#99)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-20T21:20:53+02:00",
          "tree_id": "821bf1ec8c6036194ef70ccd2bc69253636dbe99",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/e77fcbda8f5b4e861b11029143c5cda2e1506c48"
        },
        "date": 1781983639076,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 1.8612918512152383,
            "unit": "iter/sec",
            "range": "stddev: 0.021454233938478486",
            "extra": "mean: 537.2612571999923 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.021346522226100225,
            "unit": "iter/sec",
            "range": "stddev: 3.010793175645979",
            "extra": "mean: 46.8460384042 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "389d0f704fe307017367368f0176e6b05be5d8d6",
          "message": "chore(deps): update dependency mypy to v2 (#98)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-20T21:21:23+02:00",
          "tree_id": "f0290ffd001aeeb2857bfbca05a1f3747ce8fb5b",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/389d0f704fe307017367368f0176e6b05be5d8d6"
        },
        "date": 1781983648847,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 1.9850039699087016,
            "unit": "iter/sec",
            "range": "stddev: 0.020589633338568874",
            "extra": "mean: 503.77732999999694 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.023171029516517404,
            "unit": "iter/sec",
            "range": "stddev: 3.4332937838294826",
            "extra": "mean: 43.1573400434 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba976b1b73bb7be15a79544ef81a9db6a5b5f990",
          "message": "chore(deps): update actions/checkout action to v7 (#97)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-20T21:21:02+02:00",
          "tree_id": "71203f098e3b58aaf038fe4c4225ee714dddf0bb",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/ba976b1b73bb7be15a79544ef81a9db6a5b5f990"
        },
        "date": 1781983662531,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 1.694153619050517,
            "unit": "iter/sec",
            "range": "stddev: 0.035617058643737355",
            "extra": "mean: 590.2652444000012 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.020617023078051123,
            "unit": "iter/sec",
            "range": "stddev: 2.797173365557598",
            "extra": "mean: 48.503607732999996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "938d6e33e421ad4535251ed414ab3a95bce7ca8c",
          "message": "chore(deps): update pre-commit hook pre-commit/pre-commit-hooks to v6 (#100)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-20T21:21:13+02:00",
          "tree_id": "df3049ec5994b747b1359ed328dbba561ed5fda4",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/938d6e33e421ad4535251ed414ab3a95bce7ca8c"
        },
        "date": 1781983673576,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 1.7178584452098098,
            "unit": "iter/sec",
            "range": "stddev: 0.03155670910320834",
            "extra": "mean: 582.1201407999979 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.020691052222442302,
            "unit": "iter/sec",
            "range": "stddev: 2.930896307157664",
            "extra": "mean: 48.33006988960001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a84f0f831b7f6edb4e86021939bbcedb4dc9a17e",
          "message": "fix(deps): update all non-major dependencies (#101)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-22T05:54:16Z",
          "tree_id": "c2d993f9a695644675a0fa297c9f4de12b603e7a",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/a84f0f831b7f6edb4e86021939bbcedb4dc9a17e"
        },
        "date": 1782108035063,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 1.7827433801627752,
            "unit": "iter/sec",
            "range": "stddev: 0.04890412963277202",
            "extra": "mean: 560.9332286000097 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.02320422860427764,
            "unit": "iter/sec",
            "range": "stddev: 1.8361647714081348",
            "extra": "mean: 43.095593353000005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b554ae9b505ed35d94bf7ab2d44d00773896c793",
          "message": "fix(deps): update all non-major dependencies (#102)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-29T06:11:31Z",
          "tree_id": "81580512fdfcec1d3e9969de6866a59ea3c3dfa2",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/b554ae9b505ed35d94bf7ab2d44d00773896c793"
        },
        "date": 1782713885423,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 1.8478417484999192,
            "unit": "iter/sec",
            "range": "stddev: 0.02210471980128377",
            "extra": "mean: 541.171883800007 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.02120263788073856,
            "unit": "iter/sec",
            "range": "stddev: 3.182781048929468",
            "extra": "mean: 47.16394278980001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a1b2e47a2b45ff1cfc888f2d4eb4d32d35288844",
          "message": "chore(deps): lock file maintenance (#103)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-01T23:14:54Z",
          "tree_id": "4329942cf2bc4591eec7fc21c71876078ea6a495",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/a1b2e47a2b45ff1cfc888f2d4eb4d32d35288844"
        },
        "date": 1782948074776,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 1.905299928799509,
            "unit": "iter/sec",
            "range": "stddev: 0.026907844804548983",
            "extra": "mean: 524.8517490000012 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.023001704725245698,
            "unit": "iter/sec",
            "range": "stddev: 2.9662337514425685",
            "extra": "mean: 43.47503856539999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3d7d109592feb82b5a7900db73f9b3daa80f2313",
          "message": "fix(deps): update dependency fastapi to >=0.139.0 (#104)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-06T05:38:02Z",
          "tree_id": "4ed6f77aa47278e4914ce5ce882772f4113c1199",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/3d7d109592feb82b5a7900db73f9b3daa80f2313"
        },
        "date": 1783316688862,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 1.7660293181296205,
            "unit": "iter/sec",
            "range": "stddev: 0.020599619769314414",
            "extra": "mean: 566.242015200001 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.020880231929060716,
            "unit": "iter/sec",
            "range": "stddev: 2.6834442243418466",
            "extra": "mean: 47.89218833380001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "de2bc322f97a847f4e4ee045521dbc2d3e4b6751",
          "message": "fix: improve performance by removing unneeded instance attribute access\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2026-07-26T21:43:35+02:00",
          "tree_id": "f9ba8d21f5e400122fcd98fb8849ae06a7d042a7",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/de2bc322f97a847f4e4ee045521dbc2d3e4b6751"
        },
        "date": 1785095430707,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 2.868507138251891,
            "unit": "iter/sec",
            "range": "stddev: 0.029441121686238463",
            "extra": "mean: 348.61339080000135 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.021028001036071428,
            "unit": "iter/sec",
            "range": "stddev: 2.630290885368576",
            "extra": "mean: 47.55563775580001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "distinct": true,
          "id": "3b441289300f5fddbff001c09db2b295ac7bbc22",
          "message": "fix: compatibility with fastapi 0.140.7",
          "timestamp": "2026-07-28T11:56:10+02:00",
          "tree_id": "942d013dbca9bebf7ccd92d694b184536df5bce1",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/3b441289300f5fddbff001c09db2b295ac7bbc22"
        },
        "date": 1785232890305,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 2.903977091179858,
            "unit": "iter/sec",
            "range": "stddev: 0.02654934033167672",
            "extra": "mean: 344.3553336000008 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04792318887986608,
            "unit": "iter/sec",
            "range": "stddev: 2.22839660275744",
            "extra": "mean: 20.8667249274 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e636e793432e47e7483f9bec37fa446c58da4e0",
          "message": "chore(deps): lock file maintenance (#106)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-01T08:35:29Z",
          "tree_id": "ee82ebafddaa1c9601f73b1d1984ec5526a340ed",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/1e636e793432e47e7483f9bec37fa446c58da4e0"
        },
        "date": 1785573654113,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 2.857966498590876,
            "unit": "iter/sec",
            "range": "stddev: 0.029243094045685782",
            "extra": "mean: 349.8991330000024 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04381429702697096,
            "unit": "iter/sec",
            "range": "stddev: 3.9347882259817912",
            "extra": "mean: 22.823600236799997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "11711d002101f7fd30cad48e8d43b1594f82fcac",
          "message": "chore(deps): lock file maintenance (#107)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-01T12:48:00Z",
          "tree_id": "676f582fc51ed8a7eba7bc4f6026e76e0aac2aff",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/11711d002101f7fd30cad48e8d43b1594f82fcac"
        },
        "date": 1788267138494,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 5.2691839368591,
            "unit": "iter/sec",
            "range": "stddev: 0.03220638488222899",
            "extra": "mean: 189.78270866666472 msec\nrounds: 6"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.07762434723010313,
            "unit": "iter/sec",
            "range": "stddev: 2.901275242660081",
            "extra": "mean: 12.882555998000004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "84982eab321a4ef432c304df20fa228b1823fee1",
          "message": "chore: compatibility with fastapi 0.141.1 (#108)\n\n* chore: compatibility with fastapi 0.141.1\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>\n\n* [pre-commit.ci] auto fixes from pre-commit.com hooks\n\nfor more information, see https://pre-commit.ci\n\n* more noqa\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>\n\n---------\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>\nCo-authored-by: pre-commit-ci[bot] <66853113+pre-commit-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-08T21:30:46+02:00",
          "tree_id": "2310992982355ca0766598f4c3d68d75d3cac993",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/84982eab321a4ef432c304df20fa228b1823fee1"
        },
        "date": 1788896131176,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 2.887106605611086,
            "unit": "iter/sec",
            "range": "stddev: 0.022289625209167913",
            "extra": "mean: 346.36753560000244 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.049185045132350384,
            "unit": "iter/sec",
            "range": "stddev: 2.0695024102859985",
            "extra": "mean: 20.331383193999997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "350e1b6f7883e50bc47ee6d9dec3511104902570",
          "message": "chore(deps): update all non-major dependencies (#105)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-20T22:27:59Z",
          "tree_id": "92a13b80ba65ac1931248b6d1e03115949858370",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/350e1b6f7883e50bc47ee6d9dec3511104902570"
        },
        "date": 1789943569060,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 2.8879068659138323,
            "unit": "iter/sec",
            "range": "stddev: 0.024407856113613274",
            "extra": "mean: 346.27155460000125 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.048862687317086734,
            "unit": "iter/sec",
            "range": "stddev: 4.336603674970336",
            "extra": "mean: 20.465513767400004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2384c989eb6d53198a421ac202c077151f34e35",
          "message": "chore(deps): update all non-major dependencies (#109)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-29T03:49:41Z",
          "tree_id": "103960c7d68f4fc817290b212e0337452921f174",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/f2384c989eb6d53198a421ac202c077151f34e35"
        },
        "date": 1790654087527,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 2.8552639841254916,
            "unit": "iter/sec",
            "range": "stddev: 0.029060306256273056",
            "extra": "mean: 350.23031339999875 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04729316050766807,
            "unit": "iter/sec",
            "range": "stddev: 2.399879711090513",
            "extra": "mean: 21.144706534000004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eec37415642762f06cba4d32e6fb02a2dca766fc",
          "message": "fix(deps): update all non-major dependencies (#110)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-05T05:37:26Z",
          "tree_id": "5df7b3994997b297a5dc13de115d04463ecd2e4e",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/eec37415642762f06cba4d32e6fb02a2dca766fc"
        },
        "date": 1791179003664,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.5650454009280144,
            "unit": "iter/sec",
            "range": "stddev: 0.0248276317619117",
            "extra": "mean: 280.50133660000256 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04889096071405637,
            "unit": "iter/sec",
            "range": "stddev: 5.308150117541822",
            "extra": "mean: 20.45367866359999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aaadbb29d23c9e2c91d1181e5683feb8270930cf",
          "message": "fix(deps): update all non-major dependencies (#111)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-12T05:30:11Z",
          "tree_id": "4ca1133003318d4af03075510e2903c7508839b9",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/aaadbb29d23c9e2c91d1181e5683feb8270930cf"
        },
        "date": 1791783298726,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.2466226250057013,
            "unit": "iter/sec",
            "range": "stddev: 0.020959613237865476",
            "extra": "mean: 308.0123917999998 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.05328310032987733,
            "unit": "iter/sec",
            "range": "stddev: 2.5676738794778178",
            "extra": "mean: 18.7676766894 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0571f5dc83a4347233ba8fc540f103a02630be0",
          "message": "fix(deps): update all non-major dependencies (#112)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-19T06:36:45Z",
          "tree_id": "37c10ff67e0e8d4f455014274280d9d2be1d4698",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/d0571f5dc83a4347233ba8fc540f103a02630be0"
        },
        "date": 1792392100256,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 2.9516073363229705,
            "unit": "iter/sec",
            "range": "stddev: 0.013877536640980065",
            "extra": "mean: 338.79845320000186 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04813514024818815,
            "unit": "iter/sec",
            "range": "stddev: 2.2794975402505218",
            "extra": "mean: 20.7748433856 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81a4a535d42d0f51d0366bfab730eced675482ef",
          "message": "build: replace prettier with oxfmt and pre-commit with prek (#114)\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2026-10-30T22:48:51+01:00",
          "tree_id": "bce2c23d91a3d21111f03a5607811a90df1dde23",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/81a4a535d42d0f51d0366bfab730eced675482ef"
        },
        "date": 1793397225497,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 2.9091150960027643,
            "unit": "iter/sec",
            "range": "stddev: 0.02443443312223057",
            "extra": "mean: 343.747141999998 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.048774988565769894,
            "unit": "iter/sec",
            "range": "stddev: 2.0543198385934414",
            "extra": "mean: 20.502311315800007 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "430eaf7d61c8cf10705cdf5a6755e48784cbf7e2",
          "message": "fix(routing): stop deferred cached_property closures leaking between routes (#115)\n\n* fix(routing): stop deferred cached_property closures leaking between routes\n\n_add_cache_attribute installs cached_property on the class once, but the\nclosures captured per-route params (response_model, stream_item_type,\nendpoint, response_class) from the first route. All later routes reused\nthose stale closures, causing response_model/response_class to leak\nacross routes and ResponseValidationError at request time.\n\nStore raw params on the instance (_raw_response_model, _raw_stream_item_type)\nand read from self in the deferred functions.\n\nAdd tests/test_realworld.py with 8 real-world usage tests including a\nregression test.\n\nGenerated by Mistral Vibe.\nCo-Authored-By: Mistral Vibe <vibe@mistral.ai>\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>\n\n* use annotated correctly\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>\n\n---------\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2026-10-30T23:46:44+01:00",
          "tree_id": "1d396bdb867ec3a96dc606cde4bf97db1a141bc8",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/430eaf7d61c8cf10705cdf5a6755e48784cbf7e2"
        },
        "date": 1793400935376,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 0.0779111614436058,
            "unit": "iter/sec",
            "range": "stddev: 3.4219056160031016",
            "extra": "mean: 12.835131468600004 sec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.06478540333513433,
            "unit": "iter/sec",
            "range": "stddev: 11.703375942493468",
            "extra": "mean: 15.435575739599994 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "839a04efb8268b5043ca86ce50cffaafa5b959a1",
          "message": "chore: replace mypy with ty (#116)\n\n* chore: replace mypy with ty\n\n- add ty>=0.0.95 to the dev dependency group, remove mypy\n- configure [tool.ty] in pyproject.toml (python 3.10, .venv, src+tests)\n- swap the pre-commit mirrors-mypy hook for astral-sh/ty-pre-commit\n  pinned to 18b2b8bb1b9b90d2d21283756e89b07fc9c747bf (v0.0.95)\n- drop the mypy cache entries from .gitignore; ignore /uv.lock, which\n  the ty hook's 'uv check' entry generates in this PDM project\n- adapt type-ignore comments for ty (routing.py, test_lib.py,\n  test_realworld.py) and fix importlib.util usage in tests/helpers.py\n\nGenerated by Mistral Vibe.\nCo-Authored-By: Mistral Vibe <vibe@mistral.ai>\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>\n\n* build: run ty via local pre-commit hook instead of uv\n\nThe astral-sh/ty-pre-commit hook entry shells out to 'uv check', which\ngenerates a stray uv.lock in this PDM project. Use a local hook that\nruns the project-locked ty through 'pdm run ty check' instead, and\ndrop the /uv.lock gitignore entry again.\n\nGenerated by Mistral Vibe.\nCo-Authored-By: Mistral Vibe <vibe@mistral.ai>\n\n* ci: add lint workflow running prek on PRs and master pushes\n\nUses j178/prek-action (pinned to v3.1.0 commit) which runs\n'prek run --all-files' by default. PDM and the project venv are set up\nfirst because the local ty hook runs 'pdm run ty check'; the fastapi\nsubmodule is checked out for the same reason. All 'uses:' are pinned\nto full commit SHAs and permissions are limited to contents: read.\n\nGenerated by Mistral Vibe.\nCo-Authored-By: Mistral Vibe <vibe@mistral.ai>\n\n---------\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>\nCo-authored-by: Mistral Vibe <vibe@mistral.ai>",
          "timestamp": "2026-10-30T23:18:00Z",
          "tree_id": "78d32c862732f9441b51d33744688f5e069268e1",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/839a04efb8268b5043ca86ce50cffaafa5b959a1"
        },
        "date": 1793402798327,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 0.07145635736073182,
            "unit": "iter/sec",
            "range": "stddev: 3.920583543753978",
            "extra": "mean: 13.994556074999995 sec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.06289936452218381,
            "unit": "iter/sec",
            "range": "stddev: 12.075251058644481",
            "extra": "mean: 15.898411813800005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93a2c5e861e1fa3b00af6167411e98cc03ca53bc",
          "message": "fix(routing): restore deferred include for fastapi>=0.162 (#117)\n\n* fix(routing): restore deferred include for fastapi>=0.162\n\nfastapi 0.162 reworked include_router around _EffectiveRouteContext:\nfrom_api_route eagerly builds the ASGI app per inclusion context\n(context.app = request_response(original_route.get_route_handler())),\nwhich forces the deferred dependant/body_field to be computed at include\ntime and made the library's speedup a no-op (benchmark: 8.2s instead of\n~90ms on the 50-router generated app).\n\nReplace _EffectiveRouteContext.from_api_route with a deferring version\nthat keeps upstream's _populate_api_route_state call and ContextVar\nhandling but installs app as a cached_property, so the handler is built\non first access. The patch is feature-detected and a no-op on fastapi\nversions without _EffectiveRouteContext.\n\nBenchmark (load_code, patched): fastapi 0.162.0 8223ms -> 90ms;\nfastapi 0.141.1 unchanged at ~90ms. Tests pass on both versions and a\n54-route app serves all requests plus openapi.json correctly.\n\nGenerated by Mistral Vibe.\nCo-Authored-By: Mistral Vibe <vibe@mistral.ai>\n\n* docs: add AGENTS.md rule that benchmark regressions are functional regressions\n\nThe whole point of this project is fast start-up with many nested\nrouters, so any benchmark regression is a functional regression. The\nrule requires benchmarking against the base commit before merging\nperformance-sensitive changes, including fastapi submodule bumps.\n\nGenerated by Mistral Vibe.\nCo-Authored-By: Mistral Vibe <vibe@mistral.ai>\n\n---------\n\nCo-authored-by: Mistral Vibe <vibe@mistral.ai>",
          "timestamp": "2026-10-30T23:47:43Z",
          "tree_id": "d8ff8c99ea2753c18a8b9d803940b7390199ad5b",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/93a2c5e861e1fa3b00af6167411e98cc03ca53bc"
        },
        "date": 1793404306806,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 5.530719868229404,
            "unit": "iter/sec",
            "range": "stddev: 0.01865122489601196",
            "extra": "mean: 180.80828966666473 msec\nrounds: 6"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.07819843270130948,
            "unit": "iter/sec",
            "range": "stddev: 2.5208701364830617",
            "extra": "mean: 12.787980084200004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cb72fec7a0493ec2f97625e942b49cfd358c9697",
          "message": "ci: add zizmor pre-commit hook, harden workflows (#118)\n\nzizmor audits CI configs; first run flagged 12 findings, fixed by\npinning all actions to SHAs, adding persist-credentials: false, and\nscoping test.yml to contents: read. Hook pinned to a commit SHA per\nrepo policy.\n\nGenerated by Mistral Vibe.\n\nSigned-off-by: Jan Vollmer <jan@vllmr.dev>",
          "timestamp": "2026-10-30T23:57:32Z",
          "tree_id": "3d1b77b39bf375384caebbc445fb5f7fdacb0f06",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/cb72fec7a0493ec2f97625e942b49cfd358c9697"
        },
        "date": 1793404937700,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.1160157417699303,
            "unit": "iter/sec",
            "range": "stddev: 0.022193877270190645",
            "extra": "mean: 320.92264060000844 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.054270832644813985,
            "unit": "iter/sec",
            "range": "stddev: 2.2685180963159652",
            "extra": "mean: 18.4261038806 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1df05bb5eb46a1ddc743720f96bab274bb040d61",
          "message": "chore: drop python 3.10, add 3.15, drop pycln (#119)\n\n* chore: drop python 3.10, add 3.15, drop pycln\n\nBREAKING CHANGE: requires-python is now >=3.11 (3.10 EOL 2026-10).\npycln was config-only; ruff pyflakes (F) covers unused imports via\nthe existing ruff --fix hook. Matrix and classifiers now 3.11-3.15.\n\nGenerated by Mistral Vibe.\nCo-Authored-By: Mistral Vibe <vibe@mistral.ai>\n\n* cap pytest below 9.2 for now\n\n---------\n\nCo-authored-by: Mistral Vibe <vibe@mistral.ai>",
          "timestamp": "2026-10-31T01:12:06+01:00",
          "tree_id": "f5244979b77230c735351a6d8c12d749c2e59094",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/1df05bb5eb46a1ddc743720f96bab274bb040d61"
        },
        "date": 1793405831585,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.971381036834278,
            "unit": "iter/sec",
            "range": "stddev: 0.026882690784101416",
            "extra": "mean: 251.80157499999893 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.0453738318886487,
            "unit": "iter/sec",
            "range": "stddev: 3.5318021295805155",
            "extra": "mean: 22.039134857599997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "77ac017857bee14ebf971ce1db98039aead28321",
          "message": "chore(renovate): group dev dependencies (#120)\n\nDev deps live in pyproject [dependency-groups]; match that depType\nso Renovate opens them as a separate \"dev dependencies\" group PR\ninstead of mixing with runtime deps like fastapi.",
          "timestamp": "2026-10-31T00:16:28Z",
          "tree_id": "02a8ba2b06fb37560b3b66309e5310f600e41692",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/77ac017857bee14ebf971ce1db98039aead28321"
        },
        "date": 1793406109977,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.802557298572266,
            "unit": "iter/sec",
            "range": "stddev: 0.030150969434699897",
            "extra": "mean: 262.98091560000074 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04595512259396354,
            "unit": "iter/sec",
            "range": "stddev: 4.763066156783415",
            "extra": "mean: 21.760359750000003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb0fe888b0aa4070289cddfc11af6c5343cdb4ef",
          "message": "fix(deps): update all non-major dependencies (#113)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-31T00:18:40Z",
          "tree_id": "06c5a8fab1d7d784d1789eef0794c111bc6c9c64",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/fb0fe888b0aa4070289cddfc11af6c5343cdb4ef"
        },
        "date": 1793406235063,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 3.9507830724653537,
            "unit": "iter/sec",
            "range": "stddev: 0.03255744949148699",
            "extra": "mean: 253.1143780000008 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.04788704618829939,
            "unit": "iter/sec",
            "range": "stddev: 4.094357315987392",
            "extra": "mean: 20.882474063400004 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dfdbffa7280690c6b49bf8d2c9813bf4f05ae7ec",
          "message": "chore(deps): update dev dependencies (#121)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T00:16:59Z",
          "tree_id": "114f15f74a90bfd269f5d406a8e70b9868f3d41c",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/dfdbffa7280690c6b49bf8d2c9813bf4f05ae7ec"
        },
        "date": 1794183710524,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 4.327049813715738,
            "unit": "iter/sec",
            "range": "stddev: 0.013304163068175858",
            "extra": "mean: 231.10434200000043 msec\nrounds: 5"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.048484721713227694,
            "unit": "iter/sec",
            "range": "stddev: 4.729807441661849",
            "extra": "mean: 20.625053927600003 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a6d0e8cba78e25853bc7c6ce7c274b2e83907749",
          "message": "fix(deps): update all non-major dependencies (#122)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T03:16:55Z",
          "tree_id": "39aefe1c980f890e8388812696115fc1aae5bd85",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/a6d0e8cba78e25853bc7c6ce7c274b2e83907749"
        },
        "date": 1794194465997,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 8.32567322829903,
            "unit": "iter/sec",
            "range": "stddev: 0.020223581982704807",
            "extra": "mean: 120.11040699999995 msec\nrounds: 10"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.07309326418743095,
            "unit": "iter/sec",
            "range": "stddev: 2.7709037217577017",
            "extra": "mean: 13.681151212999996 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6447379db303527901b8b1d6c8d73774a518bd2c",
          "message": "fix: compatibility with fastapi 0.167.0 (#126)",
          "timestamp": "2026-12-10T19:57:08Z",
          "tree_id": "98ceaed5078d0e24726bdbde81a131da1cc34eb4",
          "url": "https://github.com/jvllmr/fastapi-deferred-init/commit/6447379db303527901b8b1d6c8d73774a518bd2c"
        },
        "date": 1796932916630,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_lib.py::test_basic[True]",
            "value": 5.826762779429431,
            "unit": "iter/sec",
            "range": "stddev: 0.03172033384820671",
            "extra": "mean: 171.62188300000128 msec\nrounds: 7"
          },
          {
            "name": "tests/test_lib.py::test_basic[False]",
            "value": 0.061376952706737674,
            "unit": "iter/sec",
            "range": "stddev: 6.487128886044193",
            "extra": "mean: 16.29276065199999 sec\nrounds: 5"
          }
        ]
      }
    ]
  }
}