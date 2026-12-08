# INTEROPCHAIN — site institucional

Projeto estático, em HTML5, CSS3 e JavaScript, sem necessidade de Node.js, npm ou framework. As três páginas principais mantêm URLs na raiz para facilitar a substituição da versão existente.

## Estrutura

```text
interopchain/
├── index.html
├── documentacao.html
├── integrantes.html
├── assets/
│   ├── css/
│   │   ├── base.css
│   │   ├── home.css
│   │   ├── documentation.css
│   │   └── team.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       ├── logoInteropchain.png         (adicionar)
│       └── partners/                    (adicionar logos)
├── docs/
│   ├── projeto/                        (adicionar PDFs)
│   ├── relatorios/                     (adicionar PDFs)
│   └── fhir/                           (adicionar HTMLs auxiliares)
└── README.md
```

## Como executar

1. Extraia o ZIP e copie os arquivos originais listados abaixo para as respectivas pastas.
2. Abra `index.html` diretamente ou execute, na pasta `interopchain`, `python -m http.server 8000` (ou `py -m http.server 8000` no Windows).
3. Acesse `http://localhost:8000` no navegador. Também funciona com a extensão Live Server do VS Code.
4. Para publicar, envie o conteúdo da pasta `interopchain` para a raiz desejada do servidor web. Os caminhos são relativos, permitindo publicar em uma subpasta.

## Migração dos arquivos não anexados

A entrega contém os dois HTMLs enviados, refatorados, e uma página nova. Os arquivos abaixo não foram anexados e não estão incluídos. Preserve exatamente os nomes, inclusive maiúsculas e acentos.

| Destino | Arquivos existentes a copiar |
| --- | --- |
| `assets/images/` | `logoInteropchain.png` |
| `assets/images/partners/` | `logo_unisinos.png`, `logo_ifsul.png`, `logo_cimatec.png`, `logo_bahiana.png`, `logo_rnp.png`, `logo_hcpa.png`, `logo_santacasa.png`, `logo_ghc.png`, `logo_utfpr.png`, `logo_unb.png`, `logo_poa.png`, `logo_gravatai.png`, `logo_saoleopoldo.png` |
| `docs/projeto/` | `2025ProjetoFInal-InteropchainComapart.pdf`, `Cluster17_aprWsRNP.pdf` |
| `docs/relatorios/` | `Interopchain_Trim1_RT.pdf`, `Interopchain_Trim1_Apresentacao.pdf`, `Interopchain_Relatorio2Trim.pdf`, `Relatório_2Trimestre.pptx.pdf` |
| `docs/fhir/` | `relatorio_perfis_rnds_fhir-2.html`, `idoso_diabetico.html`, `disturbio_do_sono.html` |

As imagens indisponíveis apresentam texto alternativo visual com JavaScript habilitado. Não foram criados PDFs ou relatórios fictícios. Os links para arquivos locais passam a funcionar quando os originais forem copiados. Se os HTMLs auxiliares FHIR tiverem suas próprias referências relativas, atualize-as após a mudança ou mantenha junto deles suas dependências. Caso existam links públicos antigos para esses arquivos, configure redirecionamentos no servidor, ou preserve uma cópia nos caminhos anteriores.

A imagem principal do site, as fontes Google Fonts e os ícones Font Awesome continuam usando os endereços externos do site original. O DOI e o endereço do framework FHIR também foram preservados. O link de contato `Softwarelab UNISINOS` era apenas `#`; foi convertido em texto até que um endereço válido seja definido.

## Manutenção

- `base.css`: cores, fontes, cabeçalho, navegação, rodapé e componentes comuns.
- `home.css`: página inicial, pilares, arquitetura e parceiros.
- `documentation.css`: relatórios, artigos, MEPCA e modelagem FHIR.
- `team.css`: página de integrantes, instituições, destaques e busca.
- `main.js`: menu móvel acessível, alternativas para imagens indisponíveis e busca local da equipe (sem servidor ou coleta de dados).
- `integrantes.html`: lista estática com os 28 integrantes das 9 instituições. Ao alterar a equipe, atualize os números do banner e de cada instituição no HTML; a busca recalcula os resultados automaticamente.
- O cabeçalho e o rodapé estão replicados nos três HTMLs para que a navegação funcione sem JavaScript; ao alterar seus links, sincronize os três arquivos.

## Verificação

Foram testados os layouts das três páginas em Chromium nas larguras de 320, 375, 768, 1000, 1024 e 1440 px, sem transbordamento horizontal detectado. Também foram verificadas a abertura/fechamento do menu, a tecla Escape, a quantidade de integrantes e os filtros de busca. O ambiente de teste bloqueou a navegação direta; a validação de layout foi realizada carregando o HTML, CSS e JS locais no navegador, com imagens externas indisponíveis simuladas. Não foi possível verificar os arquivos não anexados, as dependências externas, a aparência com os logos originais ou o comportamento em um servidor de produção.
