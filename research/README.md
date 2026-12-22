# Research archive

Feasibility study from 21 December 2026, in Portuguese. It asks whether an integration can reproduce the exact recording a creator picks in the native editor, with an identifiable sound link after publishing. **It did not establish that parity across the three platforms.** Recheck official docs, access, territory and rights before making product claims.

The Markdown reports are the source. Bundled HTML and PDF copies were removed and remain in the Git history.

| Topic | Start here | Details |
| --- | --- | --- |
| Feasibility | [decisao.md](decisao.md) | [YouTube](youtube.md) · [Instagram](instagram.md) · [TikTok](tiktok.md) · [TikTok Business](tiktok-business.md) · [Audio](audio.md) · [Policies](politicas.md) · [Alternatives](alternativas.md) · [Matrix](matriz.xlsx) · [Sources](fontes.csv) |
| Developer terms | [termos.md](termos.md) | [YouTube](termos-youtube.md) · [Instagram](termos-instagram.md) · [TikTok](termos-tiktok.md). Read on 22 December 2026. Links to `local/` only open on the author's machine |
| Native music | [musica.md](musica/musica.md) | [Catalogs](musica/catalogos.md) · [Coverage](musica/cobertura.md) · [Editors](musica/editores.md) · [Licensing](musica/licencas.md) · [TikTok rights](musica/tiktok-direitos.md) · [YouTube link](musica/youtube-vinculo.md) · [Dashboard](musica/painel.html) |
| Parity with the native editors | [paridade.md](paridade/paridade.md) | [Reproduction](paridade/LEIA-ME.md) · [Results](paridade/identidade.csv) |
| App internals | [YouTube](apps/youtube.md) · [Instagram](apps/instagram.md) · [TikTok](apps/tiktok.md) | Static analysis from 22 December 2026, no accounts or server calls |
| Partnerships | [parcerias.md](parceiros/parcerias.md) | [Draft inquiries](parceiros/consultas.md) · [Partner brief](parceiros/partner-brief.md) ([PDF](parceiros/partner-brief.pdf)) · [Pilot form](parceiros/piloto.html) · [Precedents](parceiros/precedentes.md) · [Adobe](parceiros/adobe.md) · [YouTube ecosystem](parceiros/ecossistema-youtube.md) · Access: [Meta](parceiros/acesso-meta.md), [TikTok](parceiros/acesso-tiktok.md), [YouTube](parceiros/acesso-youtube.md) · [References](parceiros/referencias.csv) |

## Limits

- No login, access request, purchase, form submission or publication took place, and no platform or Adobe confirmed access. Measurements on real accounts are still pending.
- A listed URL does not mean its content was accessible. The Direct Post audit form required login, the Accounts API form looped on redirects without a session, and the Tyla campaign Short returned 403.
- The inquiries are unsent drafts. Only `partner-brief` was written for outside readers. Review the intended use and company identity before sending it.

## Tools

- `python3 -m unittest discover -s research/musica -p 'test_*.py'` runs 21 offline tests from the repo root. The catalog scripts in `musica/` contact external APIs only when configured with credentials, which stay outside Git.
- `parceiros/piloto.html` is an offline form for evaluating a vendor demo. Use one per vendor, purpose and account type, and download the JSON before closing. A technical failure alone is inconclusive, and a success does not prove full catalog parity.
