# Pulso research archive

These public materials document the feasibility study of 21 December 2026. The reports are in Portuguese. The partner notes include examples and draft correspondence. They record research and proposed tests. They do not establish partnerships or platform approval.

The central product question is whether a creator can select the exact recording offered to that account in the native editor and have the integration reproduce that choice, with an identifiable sound link after publication. The prototype assumes that capability. The research did not establish universal API parity. Recheck current official documentation, access grants, account type, territory, rights and the exact version of the track before making product claims.

| Purpose | Start here | Supporting material |
| --- | --- | --- |
| Overall feasibility and platform features | [Decision](decisao.md) · [Offline report](estudo.html) | [Feature matrix](matriz.xlsx) · [Sources](fontes.csv) · [Policies](politicas.md) |
| Native music selection and catalogs | [Music report](musica/musica.md) · [Offline study](musica/pesquisa.html) | [Coverage](musica/cobertura.md) · [Dashboard](musica/painel.html) · [Licensing](musica/licencas.md) |
| Manual editor parity and identity checks | [Parity](paridade/paridade.md) | [Reproduction notes](paridade/LEIA-ME.md) · [Recorded results](paridade/identidade.csv) |
| Partner capabilities and proposed pilot | [Partnerships](parceiros/parcerias.md) · [Offline study](parceiros/estudo.html) | [Pilot](parceiros/piloto.html) · [Brief draft](parceiros/partner-brief.md) · [References](parceiros/referencias.csv) |

## Reproducing the checks

From the development root, run `python3 -m unittest discover -s research/musica -p 'test_*.py'` to run 21 local tests. These use fixtures. The optional catalog scripts in `musica/` can contact external APIs only when explicitly configured. Keep any local credentials outside Git.

The historical Android selector checks in `paridade/` reference a separate checkout of `thomasreichmann/mcpvp-remastered` at `d8e339684d1879a4ae3157bcc79a023a3fd79a19`. The app, main tests and music research tests are independent of that repository. Raw browsing caches and third-party site mirrors were excluded. Source URLs, reports, data tables, code and published research test results are included.
