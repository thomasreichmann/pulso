# Pulso

[Estúdio](https://thomasreichmann.github.io/pulso/) · [Sons](https://thomasreichmann.github.io/pulso/#sons) · [Agenda](https://thomasreichmann.github.io/pulso/#agenda) · [Potencial](https://thomasreichmann.github.io/pulso/#potencial)

Um protótipo interativo para avaliar quanto trabalho seria possível poupar se uma única aprovação vinculasse uma música nativa a vídeos no TikTok, no Instagram Reels e no YouTube Shorts. O Pulso simula o acesso completo às faixas elegíveis, inclusive a escolha da gravação, do trecho e dos volumes.

A reprodução, a edição, a comparação de versões, os arquivos locais e os cálculos funcionam no navegador. Os catálogos, as permissões, as tendências, os perfis, as publicações e os recibos são fictícios. Nenhuma conta real é conectada. A experiência não comprova que uma plataforma ofereça uma API com essas permissões.

[![Escolha de música com prévia e trecho ajustável no Pulso](docs/Pulso-escolha.png)](https://thomasreichmann.github.io/pulso/)

## Desenvolvimento no Mac

Use Git e Python 3.10 ou mais recente. Os comandos abaixo geram as versões offline e estática sem instalar dependências.

```sh
git clone https://github.com/thomasreichmann/pulso.git pulso
cd pulso
python3 build_pages.py
open dist/Pulso.html
```

Para continuar no Claude Code, rode `claude` na raiz do projeto. O arquivo [CLAUDE.md](CLAUDE.md) explica o fluxo, as decisões de produto e a estrutura do código.

| Recurso | Onde encontrar |
| --- | --- |
| Instalação, testes e histórico | [Guia para Mac](docs/MAC.md) |
| Estudos de viabilidade, catálogos, direitos e parcerias | [Índice de pesquisa](research/README.md) |
| Criação das músicas e gravação da demonstração | [Ferramentas de mídia](tools/README.md) |
| Código, arte original e testes | [src](src) · [design](design) · [tests](tests) |

A branch `main` reúne o código-fonte e o site do GitHub Pages. Após editar, rode `python3 build_pages.py --dest .` para atualizar o `index.html` e a pasta `media/` da raiz. Confira o resultado com `python3 tools/verify_release.py` antes de publicar. As versões de teste em `dist/` e `work/` ficam fora do Git.

## Como experimentar

Abra o [Estúdio](https://thomasreichmann.github.io/pulso/) ou, após a compilação, abra **dist/Pulso.html** no Chrome ou no Edge. O HTML funciona offline. O vídeo [Pulso-demo.mp4](docs/Pulso-demo.mp4) mostra o percurso em 30 segundos, com áudio e legendas em português. Em [Pulso-comparativo.html](docs/Pulso-comparativo.html), arraste a divisória ou use as setas para comparar a escolha da música, a revisão e a experiência no celular.

### Troque a música e publique em cinco toques

Use o exemplo de skate de uma nova publicação. TikTok, Instagram Reels e YouTube Shorts já vêm selecionados. O horário inicial é **Agora**. Rascunhos salvos mantêm as escolhas anteriores.

1. Abra **Escolher música**.
2. Toque no nome ou na capa de **Última Luz (Slowed)**. A prévia toca essa versão no seu vídeo. Se quiser, arraste o trecho colorido para ouvir outra parte.
3. Toque em **Usar e revisar**. Confira se os três destinos mostram a mesma gravação.
4. Escolha **Público** ou **Somente eu**. Cada nova publicação exige essa escolha.
5. Toque em **Publicar em 3 redes**. O resultado simulado mostra os vínculos. Abra **Ver post** em uma das redes e toque no título da música para conferir a gravação.

Ao comparar faixas, o vídeo continua do mesmo ponto. O Pulso lembra o trecho de cada opção enquanto o seletor estiver aberto. Para seguir editando, use **Usar** na linha da faixa. Para voltar sem aplicar a prévia, feche o seletor. Se já estiver na revisão, toque na música para trocá-la sem perder o horário ou a visibilidade.

### Explore outros caminhos

1. Em **Sons**, escolha a rede. Use **Lista** para comparar os dados das faixas e **Capas** para voltar à galeria. A busca e a reprodução continuam ao trocar a visualização. Toque no nome de **Última Luz** e em **Testar no vídeo**. Alterne entre **Original** e **Slowed** no mesmo ponto do vídeo. Escolha **Usar no vídeo** para aplicar a gravação ao corte.
2. Em **Escolher música → Pelo link**, experimente a referência do Instagram. Confira como os três IDs passam a identificar a versão lenta. O próprio botão de link nos detalhes de um som permite compartilhar uma referência da demo hospedada.
3. No **Estúdio**, abra **Editar vídeo** pela tesoura. Ajuste as extremidades, selecione um quadro e use **Usar quadro → Aplicar corte**. Vídeos horizontais oferecem um controle de enquadramento vertical.
4. Em **Sincronizar**, alinhe uma batida da faixa a um instante do vídeo. Em **Última Luz**, experimente a virada de 16 s no salto de 4,3 s. Ouça o ajuste e aplique. A marca verde indica o encontro. Um novo ajuste manual do início desativa a marca.
5. Toque na prévia para reproduzir. As abas com os ícones das redes mudam a apresentação do corte. Os botões em **Publicar em** escolhem os destinos do envio. Em **Legenda → Por rede**, personalize apenas as legendas que devem ser diferentes.
6. Em **Revisar publicação**, escolha **Agendar**, defina data e hora de Brasília e indique quem pode ver o vídeo. Confirme com **Agendar em 3 redes** e toque em **Simular horário**. O relógio não dispara envios em segundo plano.
7. No resultado, abra **Ver post**. Toque no título da música ou no disco para entrar na página da gravação. Use **Conferir IDs** para comparar o esperado com o recebido. **Recibo** baixa um arquivo de texto com os dados dessa simulação.
8. Abra **Agenda** para procurar uma publicação, filtrar um dia ou reagendar. **Ver exemplos** carrega cinco itens fictícios. **Remover exemplos** preserva os registros criados pelo usuário.
9. Em **Potencial**, ajuste o volume de cortes, o tempo por tarefa, o valor da hora e os custos do projeto. Arraste o marcador da projeção para consultar o saldo estimado em cada mês.

## Casos que ajudam na decisão

| Experimento | O que observar |
| --- | --- |
| Original e Slowed | A página do som e o ID distinguem as versões, mesmo quando a gravação e o artista têm nomes parecidos. |
| **Testar um imprevisto → Versão divergente** | O recibo mostra o ID recebido e permite abrir a versão inesperada. O teste evita um reenvio automático. |
| **Faixa retirada do catálogo** | A rede afetada fica sem envio e a música não é substituída silenciosamente. Os outros destinos continuam. |
| **Recibo incompleto** | Consultar outra vez preserva o protocolo do post e atualiza a confirmação da música. |
| **Perfil → Gerenciar contas** | Desconecte uma rede após agendar e avance o horário. O resultado preserva a escolha original e indica o problema de conexão. |
| **Uso promocional** | Uma música com autorização apenas pessoal impede a confirmação. As permissões são fictícias. |

No produto real, a verificação precisaria usar a conta, a finalidade, o território e a versão exata da música. Vale confirmar também o trecho, os volumes e a página que o público abre ao tocar na música publicada. O protótipo ilustra esse resultado e os casos de erro.

### Como ler a projeção

O volume mensal é a frequência semanal multiplicada por 52 e dividida por 12. O modelo atribui a cada destino uma etapa que o criador deixaria de executar, como finalizar o vídeo no aplicativo ou conferir a gravação. As barras comparam o tempo poupado por rede. A maior barra corresponde ao maior total de horas no mês entre as redes ativas. O acesso simulado permanece o mesmo em todas as telas.

O saldo mensal corresponde ao valor das horas poupadas menos o custo mensal extra. A projeção acumulada também desconta o investimento inicial. Por exemplo, com os valores iniciais, o corte de skate e as três redes, a economia é de 5,56 horas ou R$ 333,67 por mês antes dos custos. A interface arredonda os valores para exibição. Alcance, receita e aprovação das plataformas ficam fora do cálculo.

## Identidade visual

O Estúdio usa as cores da capa para marcar o trecho de áudio escolhido. Em **Última Luz**, o sol identifica a gravação original a 120 BPM e a lua identifica a versão Slowed a 100 BPM. A mesma ilustração aparece no seletor, no estúdio, na página do áudio, na agenda e no recibo. Em **Escolher música**, o selo **Em uso** indica a música do corte. O contorno colorido destaca a faixa em prévia e o cadeado indica uma restrição de uso. Os movimentos de reprodução respeitam a preferência de movimento reduzido do dispositivo.

As dez capas foram criadas com ChatGPT Images para a demo. O arquivo **src/artwork.js** relaciona as faixas, as ilustrações e as cores. A apresentação usa recortes de fundo em CSS e três ilustrações WebP. Os originais em PNG ficam em **design/originais**. A marca em SVG fica em **design/pulso.svg**. A compilação usa os arquivos WebP de **assets**.

## Mídia e privacidade

- O catálogo inclui dez músicas instrumentais sintetizadas para o Pulso e três vídeos de exemplo. As sugestões de virada usam a estrutura das composições. O áudio importado permite posicionamento manual.
- **Trocar vídeo** aceita arquivos de até 300 MB. Teste MP4 com H.264. O corte pode ter de 1 a 30 segundos. Em arquivos mais longos, mova o intervalo com **Posição do corte**. A prévia usa enquadramento 9:16.
- **Escolher música → Importar áudio** aceita faixas compatíveis com o navegador, por exemplo MP3 ou WAV. A demo usa até os primeiros 120 segundos e exige áudio suficiente para o corte. Acima de 25 MB ou em caso de falha de decodificação, o desenho da onda é ilustrativo. O som continua vindo do arquivo escolhido.
- Os arquivos pessoais e seus quadros de capa ficam apenas na aba atual. Recarregue a página e será preciso escolhê-los novamente. Os nomes de arquivo, textos, ajustes, favoritos, exemplos de capa, agenda e valores podem permanecer no armazenamento do navegador. Na ausência de armazenamento, as alterações valem somente durante a sessão.
- A busca pelo link lê o campo localmente. IDs e links do Pulso identificam gravações do catálogo de demonstração. Para uma URL externa, o visitante pode escolher a faixa local a usar no teste. O link externo não é consultado ou gravado.
- A versão pública solicita arquivos estáticos ao GitHub Pages. A versão offline leva todos os recursos embutidos. A documentação e as licenças abrem sites externos se você clicar nos respectivos links. Os créditos estão em **assets/creditos.txt**.
- **Avatar → Limpar demonstração** apaga a agenda e as preferências da demo salva neste navegador. O horário usado é o de Brasília.

## Atalhos

| Tecla | Ação |
| --- | --- |
| Espaço com foco fora dos campos e botões | Reproduzir ou pausar |
| Setas na onda de áudio | Mover o início em 0,1 s |
| Shift + seta | Mover em 1 s |
| Ctrl ou Cmd + Z | Desfazer |
| Ctrl ou Cmd + Shift + Z | Refazer |
| Ctrl ou Cmd + S no editor | Guardar rascunho na agenda |
| Enter na busca de músicas | Ouvir o primeiro resultado no vídeo |
| Esc | Voltar ou fechar a janela atual |

## Compilar

O projeto usa HTML, CSS e JavaScript sem bibliotecas remotas. Para gerar apenas **dist/Pulso.html**, rode `python3 build.py`. Para gerar ambas as versões, rode `python3 build_pages.py`. O site estático fica em **dist/site**, com **index.html**, **.nojekyll** e os 16 arquivos da pasta **media**. A política de segurança usa o hash do script embutido e os nomes dos arquivos de mídia derivam do conteúdo. Para um diretório de destino alternativo, use `python3 build_pages.py --dest caminho`.

As regras da simulação estão em **src/core.js**. **compose.js**, **timeline.js**, **sync.js** e **player.js** controlam a edição e a mídia. **picker.js** e **publish.js** controlam a prévia de música e a revisão da publicação. **sounds.js** e **reference.js** implementam o catálogo e as referências. **planner.js**, **pages.js** e **delivery.js** cuidam da agenda, projeção e conferência. Os componentes visuais e as ações ficam em **studio.js**, **sheets.js**, **actions.js** e nos arquivos CSS.

### Testes opcionais

Os testes usam Playwright com Chrome ou Chromium e um servidor temporário local. A suíte completa precisa de FFmpeg com libx264. As capturas ficam em **work/qa**. Veja as [instruções de instalação](docs/MAC.md#testing).

```sh
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements-test.txt
python3 tests/run.py
python3 tests/run.py --full
```

O primeiro conjunto cobre a reprodução offline, a escolha da música e a publicação simulada no computador e no celular. A suíte completa inclui os mesmos testes e mais oito conjuntos. Para rodar um teste específico após a compilação, use por exemplo `python3 tests/publishing.py`.

A matriz cobre 2.240 combinações de faixa, finalidade, início, destinos e configurações herdadas. Esses testes verificam o comportamento do protótipo sem acessar as APIs sociais.
