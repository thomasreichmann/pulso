# Pulso

Um estúdio de publicação para testar uma hipótese de produto. O criador escolhe uma gravação e um trecho, revisa a prévia e aprova um corte para TikTok, Instagram Reels e YouTube Shorts. A meta é concluir as três publicações com vínculo à página correta da música, sem precisar abrir cada aplicativo.

## Abra a demonstração

Extraia o ZIP e abra **dist/Pulso.html** em uma versão recente do Chrome ou Edge, de preferência no computador. O arquivo HTML também pode ser usado sozinho. Vídeos, trilhas, fontes e ícones vêm embutidos. **dist/Pulso-demo.mp4** apresenta o fluxo em cerca de 36 segundos.

A experiência é local. Nenhuma conta é conectada. O catálogo, as permissões, os identificadores, as métricas sociais e os recibos são fictícios. A prévia reproduz áudio e vídeo de verdade. O botão de som abre uma página simulada. O protótipo não publica, não exporta um vídeo final e não comprova que as redes concederiam as permissões.

## Um teste de três minutos

1. No **Estúdio**, reproduza o vídeo e arraste a seleção roxa sobre a música. Use as setas para ajustar o início em décimos de segundo. Compare as três prévias.
2. Abra **3 vínculos nativos** ao lado da música e confira os identificadores das três redes. Experimente outra música e compare a página de som da gravação original com a versão lenta.
3. Use **Agendar → Público → Confirmar agendamento → Simular horário**. Confira o ID em cada resultado e clique em **Abrir som**. O relógio do computador nunca dispara publicações.
4. Repita com *Última Luz*. Na revisão, abra **Testar um imprevisto** e selecione **Versão divergente** no YouTube. Observe a diferença entre a original e a versão lenta. O teste também cobre a retirada da faixa antes do envio e a consulta de um recibo incompleto.
5. Em **Potencial**, consulte a economia estimada por rede. Ajuste a frequência, a duração das tarefas, o valor da hora e os custos. Para mudar os destinos, marque ou desmarque as redes no estúdio.
6. Para recomeçar, abra o avatar e use **Limpar demonstração → Restaurar**.

## Como interpretar a decisão

A demo sempre pressupõe acesso completo às músicas elegíveis na conta. Esse acesso abrange a escolha da gravação, do trecho e dos volumes, a publicação agendada e a confirmação do vínculo. A seleção de redes continua independente. As restrições de uso promocional das faixas são simuladas. Rascunhos anteriores conservam as edições ao abrir na versão atual e usam a integração completa. Recibos de testes já realizados mantêm os resultados originais.

Para avaliar equivalência, teste a mesma conta, finalidade, país, versão, início e página de som do editor nativo. Um recibo de vídeo sem indicação da gravação fica pendente. Uma faixa retirada interrompe o envio àquela rede. Uma gravação diferente mantém a divergência visível. O teste local não garante paridade real para um catálogo inteiro.

As estimativas usam o mesmo padrão do corte aberto em todas as publicações do mês. Multiplicamos o número de cortes semanais por 52 e dividimos por 12. Para cada rede, o cálculo contabiliza o tempo estimado de finalizar o corte no aplicativo ou conferir o vínculo. A tabela detalha a etapa poupada. Um uso bloqueado não gera economia.

Com sete cortes por semana, duas finalizações de cinco minutos e uma conferência de um minuto por corte, a simulação estima uma economia de cerca de 5,6 horas por mês. A R$ 60 por hora, são R$ 334 em tempo antes dos custos. Subtraímos o custo mensal extra para estimar o saldo. Dividimos o investimento inicial pelo saldo positivo para estimar o prazo de retorno. A valorização do tempo não garante receita, redução da folha ou crescimento de audiência. A criação e a aprovação inicial são comuns aos cenários e ficam fora da diferença.

## Mídia e privacidade

- **Trocar vídeo** oferece três exemplos e importa vídeos locais. A prévia usa até os primeiros 30 segundos e mostra o enquadramento vertical. MP4 com H.264 é a opção mais compatível.
- **Trocar música → Usar meu áudio** aceita um arquivo de referência, por exemplo MP3 ou WAV. É preciso ter áudio suficiente para o corte. O teste utiliza até os primeiros 120 segundos. Para arquivos acima de 25 MB ou com decodificação indisponível, o desenho do áudio é ilustrativo. Cada arquivo tem limite de 300 MB.
- As informações de edição, títulos, nomes de arquivo, legendas, agenda e premissas ficam no armazenamento local do navegador quando disponível. Áudio e vídeo importados ficam apenas na sessão aberta e precisam ser escolhidos de novo se a página recarregar. Sem armazenamento persistente, toda a sessão é temporária.
- O aplicativo funciona sem internet. Os links de fontes e licenças só abrem páginas externas por escolha do usuário. O horário usado na simulação é o de Brasília.
- Os créditos de mídia estão em **assets/creditos.txt**. O diretório **assets** também inclui as licenças das fontes e dos ícones. As mídias são parte desta demonstração.

## Desenvolvimento

A aplicação usa HTML, CSS, JavaScript e as APIs de mídia do navegador. Não exige servidor, chaves ou instalação para executar o HTML distribuído. Para recompilar, execute na raiz do projeto com Python 3.10 ou posterior.

```sh
python3 build.py
```

O arquivo **src/core.js** mantém as regras de elegibilidade e a estimativa de economia. **src/player.js** sincroniza as duas fontes de áudio e a imagem. **src/studio.js**, **src/sheets.js**, **src/pages.js** e **src/actions.js** implementam as telas e seus eventos. A compilação incorpora os recursos locais em **dist/Pulso.html**.

### Verificação opcional

Os testes foram executados em Linux com o pacote Python Playwright e Chromium em `/usr/bin/chromium`. Os testes de interface usam um servidor temporário em loopback. Os registros visuais ficam em **work/qa**. O teste offline bloqueia toda a rede e executa o conteúdo HTML sem armazenamento persistente.

```sh
python3 tests/offline.py
python3 tests/matrix.py
python3 tests/flows.py
python3 tests/layout.py
```

A matriz verifica seis trilhas, duas finalidades, dois pontos de início e sete combinações de destinos. Ela também testa se as oito configurações de acesso das versões anteriores deixam de influenciar as novas publicações. A verificação inclui os três imprevistos e os cálculos de tempo e custo. Nenhum teste exige credenciais ou acessa as APIs de publicação das redes.
