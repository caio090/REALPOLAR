# REAL POLAR | Estado do projeto e alinhamento entre agentes

> Atualizado em **30/11/2026** (seção 0: mudança de direção). Versão anterior: 02/11/2026. Documento de trabalho compartilhado para ChatGPT, Claude/Codespaces e colaboradores.
> **Leia junto com `AGENTS.md`, `CLAUDE.md` e `docs/AUDITORIA_DESIGN_REALPOLAR.md` antes de editar.** Este registro distingue a proposta, o conceito visual e o que existe de verdade no código.
> **Status atual V8:** V5 publicada na raiz por PR #4, merge `ec052835b081332112860e9fba22157eefc15d16`. Nesta tarefa, refinamento V8 em `refinamento/proposta-v8`, sem merge ou deploy de produção. Registro atual e testes em [RELATORIO_V8.md](RELATORIO_V8.md). As seções antigas abaixo mantêm o histórico; menções a protótipo e escopos anteriores não descrevem o estado atual.

## 0. Mudança de direção em 30/11/2026 (prevalece sobre as seções abaixo)

**Decidido pelo cliente, registrado pelo responsável do projeto:** a Real Polar pediu que o trabalho seja organizado em três etapas, contratadas separadamente e nesta ordem:

1. **Fase 1 | Branding e posicionamento:** pesquisa, estratégia de marca, identidade verbal e visual, manual e aplicações de exemplo. **Etapa atual, em negociação. Não contratada.**
2. **Fase 2 | Estrutura digital e materiais:** site, padronização de redes, e-mail e modelos de materiais, depois do branding aprovado.
3. **Fase 3 | Marketing, mídia e prospecção:** conteúdo, tráfego pago, captação e prospecção, depois das bases prontas.

Condições declaradas: nenhuma atividade começa sem escopo aprovado, cronograma e **contrato assinado**; atenção à LGPD em qualquer coleta de dados.

**Efeito neste repositório:**
- A página em `index.html` (planos de gestão, simulador, 90 dias) passa a ser **histórico e referência possível da Fase 3**. Ela continua publicada como está, mas não é a oferta vigente nem prova de contratação.
- Não editar preços, planos ou textos da página atual sem novo pedido expresso.
- Não criar identidade visual, logo, site ou campanha antes de contrato da fase correspondente.
- Por pedido expresso do responsável (30/11/2026), a proposta da Fase 1 existe como página em **`/branding/`** (`branding/index.html`), versão de trabalho, investimento "em fechamento". Fica em branch e prévia; **não fazer merge nem deploy sem aprovação**.
- O repositório e o site são públicos: matriz interna de escopo, custos, histórico de preços, nomes de interlocutores e hipóteses internas **não entram aqui**. Ficam nos arquivos internos da Lokat.

| Camada | Situação em 30/11/2026 |
| --- | --- |
| Proposta comercial vigente | Fase 1 (branding) em `/branding/`, versão de trabalho; preço ainda não calculado |
| Conceito/UX | Página atual congelada como referência de Fase 3 |
| Código real | `main` em `7f8d12b` (merge do PR #5, V10) |
| Publicado | V10 em produção; não significa aceite comercial |

## 1. Objetivo atual, em uma frase

Criar uma **página interativa de esclarecimento comercial**, não repetir a proposta nem começar um site institucional novo. A Real Polar demonstrou interesse, mas precisa compreender **por que contratar a gestão de marketing, o que acontece nos primeiros 90 dias, como os resultados são medidos e quais custos são externos**.

- Público: decisores da Real Polar, inclusive quem não domina termos de marketing.
- Experiência: rolagem em narrativa curta; blocos visuais com perguntas clicáveis, conexões e ilustrações/ações discretas. Ao clicar numa dúvida, mostrar ação, responsável e indicador correspondente. Sem aparência de conversa de chatbot.
- Texto: direto, pouco texto por tela e sem promessas de resultado; explicar cada termo que for necessário.
- Preços, comparação e simulador ficam como **consulta complementar**, não como primeiro argumento.
- **Não implementar visual nem funcionalidades ainda apenas porque estão descritos aqui.** O conceito fica registrado para um protótipo e revisão antes de publicação.

## 2. Três camadas que NÃO podem ser confundidas

| Camada | Onde consultar | O que representa |
| --- | --- | --- |
| **Proposta comercial** | Canva original: https://canva.link/konuf40jjeznfjb (design `DAHZWbzR63g`, especialmente página 9); contrato, quando anexado | O que foi oferecido e os limites comerciais. **O contrato aprovado terá precedência nos itens que regular.** |
| **Conceito e UX** | Este documento, briefing mais recente e futuras referências aprovadas | Como explicar ao cliente com clareza, ordem narrativa e interações. **Ainda não significa implementado.** |
| **Código real** | `index.html` na branch/commit inspecionados, `README.md`, `AGENTS.md`, Codespaces e prévia efetivamente testada | O que existe e funciona. **Código não é prova de escopo comercial aprovado.** |

O GitHub e o Canva podem mudar independentemente. Sempre reler as fontes acessíveis, comparar datas/commits e registrar divergências. Se não conseguir acessar uma fonte, declarar a limitação; não presumir conteúdo.

## 3. Conferência comercial do Canva em 01/11/2026

**Fonte consultada:** texto extraído do design `DAHZWbzR63g`, sobretudo páginas 7 a 11. Valores apresentados:

| Plano | Mensalidade de gestão | Captação-base de referência, quando contratada | Soma ilustrativa com 1 diária |
| --- | ---: | ---: | ---: |
| Econômico | **R$ 1.280/mês** | Cotação separada | Não há total fixo indicado |
| Essencial | **R$ 2.100/mês** | **R$ 1.200 por diária** | **R$ 3.300** |
| Presença Ampliada | **R$ 3.200/mês** | **R$ 1.200 por diária** | **R$ 4.400** |

- A diária de R$ 1.200 é **referência sujeita a cotação**, não preço garantido, nem cobrança mensal automática. O Canva diz que uma diária pode ser planejada para produzir conteúdo por até dois meses; a produção obtida depende de material, condições e logística.
- **A verba Meta Ads é separada**, a partir de R$ 15/dia como referência na proposta. Não está incluída na mensalidade nem nos totais ilustrativos acima.
- O **Essencial** menciona estratégia de posicionamento, artes com design, vídeos com roteiro e edição, gestão de redes/publicações e Meta Ads, **revisão básica no Google Meu Negócio** e relatório.
- A **Presença Ampliada** menciona rebranding, estratégia, design, vídeos, redes/publicações, gestão do Google Meu Negócio, SEO, análise, **painel central interno no site**, relatório e bônus de artes. A presença desses itens na proposta **não comprova implementação técnica** nem define requisitos/prazos do painel.
- O **Econômico** menciona serviços prioritários, perfil da rede social, Meta Ads e peças apoiadas no acervo fornecido e IA com orientação humana.
- O texto extraído da página 9 **não confirma as quantidades exatas de 7 artes, 2 vídeos ou 6 vídeos que aparecem no HTML**. Conferir o contrato antes de tratar essas quantidades como escopo final.
- **Contrato prometido pelo responsável ainda não foi validado neste registro**. Quando chegar, comparar item a item, sem extrapolar.

### Divergências verificadas com o HTML da `main` no momento da conferência

O `index.html` existente exibe Econômico **R$ 1.100**, Essencial **R$ 1.800**, Ampliado **R$ 3.200**, e cita diária audiovisual de **R$ 1.000** em trecho de FAQ. Esses valores **não correspondem à proposta do Canva**. **Não enviar o HTML antigo como se os preços estivessem corrigidos.**

Não corrigir isso apenas neste Markdown e declarar que o site mudou. A atualização do HTML é tarefa separada, com revisão integral de cartões, simulador, FAQ, resumo copiado e textos sobre custos antes do merge.

## 4. Narrativa aprovada para o próximo protótipo de esclarecimento

1. **Por que a Real Polar precisa de marketing estruturado?** A empresa executa projetos técnicos; a equipe contratada assume posicionamento, conteúdo e operação dos anúncios. O marketing apoia aquisição e confiança, mas não substitui orçamento, atendimento ou venda.
2. **Mapa interativo: da dúvida à ação.** Ex.: clicar “Como vamos atrair clientes?” → diagnóstico → mensagem/público → anúncio → site/WhatsApp → contato → atendimento Real Polar. Cada etapa explica “quem faz” e “o que observamos”.
3. **Primeiros 90 dias = diagnóstico, teste e avaliação.** Mês 1: diagnóstico LKT, materiais, hipóteses e caminhos de contato. Mês 2: testes, mensagens, regiões, públicos e primeiros ajustes. Mês 3: consolidar sinais, analisar custo/qualidade e decidir a continuidade e metas escaláveis. Não prometer meta fechada de leads antes de dados. O Canva indica **período mínimo de 3 meses**; eventual cancelamento/renovação depende do contrato, sem prometer direito ou condição não verificada.
4. **O que medimos?** Alcance útil, visualizações/cliques, custo por clique, volume e custo de contatos (quando rastreáveis), qualificação, reuniões/visitas, propostas e negócios fechados **quando a Real Polar compartilhar o andamento**. Distinguir métrica de anúncio de resultado comercial. Mostrar um mini-funil clicável.
5. **Leilão e verba de anúncios.** Mais orçamento pode ampliar testes e acelerar a coleta de dados, sem garantir leads, vendas ou retorno. A qualidade de oferta, criativos, atendimento e concorrência também importa.
6. **Audiovisual presencial fora do escopo financeiro da gestão.** Videomaker/fotógrafo, Storymaker, drone/piloto, apresentador e produção local são terceirizados e cotados/contratados à parte com aprovação da Real Polar. A equipe de marketing orienta roteiro/briefing, recebe material e executa entregas de edição conforme o plano. Drone é opcional e sujeito a autorização/viabilidade de voo.
7. **Planos e investimento como referência final.** Exibir primeiro o benefício, depois separar mensalidade, Meta Ads e audiovisual. Quantidades/condições finais dependem de contrato.
8. **Encerramento.** Propor alinhamento de escopo, verba, material e responsabilidades, não prometer fechamento ou resultado.

Visual sugerido: fluxo de nós conectados, cartões com rótulos curtos, linhas animadas quando ativadas, timeline de 30/60/90 dias, mini-funil e botões acessíveis. Respeitar cores e logotipo aprovados, sem inventar marca. Garantir teclado, foco visível, redução de movimento, celular e boa leitura sem animação.

## 5. Protocolo obrigatório de colaboração ChatGPT ↔ Claude

### Antes de trabalhar
1. Identificar **repositório, branch, commit e arquivos modificados**. Em ambiente local, executar `git status` e `git fetch` antes de decidir qualquer merge ou edição. Não presumir que a branch `main` está igual à cópia local.
2. Ler integralmente `AGENTS.md`, **este arquivo** e as partes relevantes de `README.md` e do código real.
3. Conferir a fonte comercial **mais recente** (Canva e contrato, se disponível) antes de alterar valores, entregáveis, prazos, métricas ou promessas.
4. Comparar o pedido novo com os registros **decidido / proposto / implementado / publicado** abaixo. Tratar conflitos explicitamente.
5. Se outra IA tiver feito alterações ou aberto PR, **ler o diff e não sobrescrever seu trabalho**. Trabalhar em branch própria ou atualizar a branch correta, com controle de alterações.

### Durante a tarefa
- Escopo mínimo, sem reorganização gratuita, sem segredos ou dados privados nos arquivos.
- Não modificar a versão de produção por iniciativa própria. Usar branch + PR + prévia, e merge somente com autorização.
- Mudanças de texto comercial exigem conferir **todas** as ocorrências do mesmo valor no HTML (planos, FAQ, simulador, resumo para copiar, metadados).
- Não transformar ideias do ecossistema futuro (site, painel, CRM, automações) em tarefas já aprovadas.

### Depois de cada alteração
1. Atualizar este Markdown: decisões, código efetivamente tocado, diferenças em relação à proposta, pendências e referência da branch/PR/commit.
2. Atualizar `AGENTS.md` se mudou uma **regra permanente**; `README.md` se mudou instalação, funcionamento, URLs ou instruções.
3. Testar o que for possível e relatar o que **foi testado** e o que **não foi testado**. Para HTML: celular, teclado, interações, valores, impressão, Codespaces/porta 5500 e prévia Vercel quando disponível.
4. Registrar uma linha no histórico abaixo. Não declarar publicação sem confirmação do deployment.
5. Ao iniciar em outra IA/sessão, **reler os arquivos da branch mais recente**; não depender apenas da memória do chat anterior.

## 6. Quadro de situação

| Item | Situação em 01/11/2026 |
| --- | --- |
| HTML interativo com planos/FAQ/simulador | **V5 publicada como página principal em 02/11/2026** (aprovação do responsável); a página antiga fica no histórico do git |
| Site do cliente em Vercel | **Existente** em https://realpolar-proposta.vercel.app/; verificar deployment e commit antes de afirmar versão em produção |
| Apresentação comercial (protótipo) | **8ª rodada (V5, mobile-first), codada e testada** sobre a V4 em `prototipo/index.html`: comparativo como fonte única de 18 itens com conteúdo próprio por plano, pop-up explicador por entregável, cartões e mapa gerados do comparativo, audiovisual, 90 dias, acompanhamento e simulador. Aguardando aprovação; não publicado na produção |
| Fluxo dos primeiros 90 dias | **Codado e testado em protótipo**, como marco de avaliação, sem meta fixa de leads |
| Acompanhamento por objetivo e simulador com custos separados | **Codados e testados em protótipo** (3ª rodada) |
| Contrato a anexar | **Pendente de leitura e validação** |
| Arte/logo oficial | **Recebida em 02/11/2026** e incorporada ao protótipo em `prototipo/assets/` (original preservado). Página principal não alterada |
| Correção de preços no HTML | **Feita com a publicação da V5** (R$ 1.280 / 2.100 / 3.200 e diária de referência R$ 1.200) |
| Rebranding e painel interno mencionados no Canva | **Itens comerciais a detalhar/validar**, não sistemas implantados |

## 7. Auditoria e execução de design no Claude

- **Claude Code:** `CLAUDE.md`, na raiz, contém instruções persistentes que referenciam as mesmas regras, proposta e estado do projeto.
- **Auditoria/brief:** `docs/AUDITORIA_DESIGN_REALPOLAR.md` registra achados confirmados no código, o que não está codado, recomendações P0/P1/P2, direção visual e roteiro de execução/validação.
- **Inventário de skills (02/11/2026):** usadas `design:design-critique`, `design:accessibility-review`, `design:ux-copy` e `design:design-system`. Não há skill de animação nem de testes de frontend instalada; testes feitos com Playwright + Chromium fora do repositório. Detalhes em `docs/AUDITORIA_DESIGN_REALPOLAR.md`, seções I a L.
- **Auditoria visual e testes:** feitos em 02/11/2026 em 1440×900 e 390×844 (capturas em `docs/capturas/`). Sem merge nem deploy de produção autorizados.
- **Logo:** a imagem RP azul-marinho/prateada foi vista na conversa com o ChatGPT, mas o arquivo não está no repositório nem no Codespace. Precisa ser enviado.
- **Canva:** não acessível ao Claude em 02/11/2026 (403; conector sem autorização). O protótipo depende da conferência da seção 3.
- **Ponto de entrada para Claude:** ler `CLAUDE.md`, depois `docs/AUDITORIA_DESIGN_REALPOLAR.md` (seção “Brief de execução para o Claude”).

## 8. Histórico de alterações

- **02/12/2026 | Revisão 13: caminho B sugerido e painel "Conhecer a Lokat" (Claude Code).**
  - **Pedido do responsável:** o caminho B (identidade visual nova) vem marcado por padrão e com o selo "Recomendado para a Real Polar" e o motivo, na seção de caminhos, na montagem e no A4. A escolha continua livre; valores não mudaram.
  - **Quem somos:** faixa discreta entre "Dois caminhos" e "Uma parte puxa a outra" e link no rodapé abrem um painel curto com as três frentes (Grupo Lokat, Lokat.REC, Lokat.TECH), o método (entender, estruturar, executar, validar, medir, aprender) e o que prometemos e não prometemos. Fonte: DNA Lokat 2026 (documento interno); textos em `LOKAT` no `precos.js`; sem nomes de clientes ou da equipe.
  - **Testado:** abre com B marcado (R$ 2.290) em 1440 e 390 px; painel abre pela faixa e pelo rodapé e fecha com Esc; contas, larguras, console e A4 sem regressão.

- **02/12/2026 | Revisão 12: refinamento final (Claude Code).**
  - **Preloader refeito a pedido do responsável (mais sutil e mais lento):** a saída de ar de um split se desenha, acende um LED, a aleta abre e correntes finas de ar descem em leque (canvas próprio, sem depender do GSAP); "Real Polar" surge do desfoque; tudo se dissolve num fade sobre o hero. Começa a sair em ~3,2 s (fade de ~1,5 s); trava de CSS a partir de 4,1 s; continua só na 1ª visita da sessão, sem movimento reduzido nem impressão; `?pre` força.
  - **"Uma parte puxa a outra" no celular:** três blocos empilhados (Fundação, Estrutura, Constância) com itens que quebram linha, fio de ar entre os blocos que acende quando a conexão passa, e explicação aberta dentro do bloco tocado. Desktop sem mudança.
  - **Cronograma:** ícones de traço fino nos 5 passos (contrato, lupa, bússola, símbolo, pasta).
  - **Testado:** contas inalteradas, 1440/390/320 px sem rolagem lateral, console sem erros, A4 8 folhas sem estouro; preloader com CDN e fontes bloqueadas, CDN lenta e fontes lentas.

- **02/12/2026 | Revisão 11: bonificação, novos valores do nível 2 e planos mensais explicados (Claude Code).**
  - **Pedido do responsável e codado:** "Perfil, capa e destaques" vem marcado na montagem como **bonificação** para quem fecha a fundação (valor cheio riscado, sai por R$ 0; não pode ser desmarcado). Kit papelaria e Apresentação da empresa: **R$ 250** cada (cheio R$ 290 com os 15%). Kit obra aumentado para **R$ 420** (cheio R$ 490), valor escolhido nesta revisão, a confirmar.
  - **Nível 3:** Econômico = **feito com IA** (publicações com artes e imagens de IA, com aviso de que imagem de IA não substitui foto de obra); Essencial = **com profissional**; Presença ampliada = **com profissional e gestão completa**. Etiqueta "valores de referência, podem ser ajustados de acordo com a necessidade"; valores mensais inalterados.
  - **Preloader:** um gesto só (um filamento e o nome); `?pre` na URL força a exibição para demonstração.
  - **Bug corrigido:** a contagem animada de um total antigo podia sobrescrever o valor novo (ex.: escolher "decidir depois" logo após um plano).
  - **Testado:** contas (estrutura completa R$ 2.780 com bônus zerado; diárias, à vista e planos corretos), bônus não desmarca, 1440/390/320 px sem rolagem lateral, console sem erros, A4 com 8 folhas sem estouro, preloader liberando em ~1,2 s.

- **02/12/2026 | Revisão 10: storytelling, preloader, núcleo da fundação e prazo de um mês (Claude Code).**
  - **Decidido pelo responsável e codado:** prazo do nível 1 passa a ser **um mês** (4 semanas a partir do contrato e do envio dos materiais), num único campo (`PRECOS.prazo`) usado por página, cronograma, resumo copiável e A4. Nenhum "2 meses" ou "3 meses" restante (verificado por teste).
  - **Proposto e aplicado como valor de proposta, sujeito à confirmação final do responsável:** caminho A **R$ 1.790** (2x de R$ 895 ou à vista R$ 1.611) e caminho B **R$ 2.290** (2x de R$ 1.145 ou à vista R$ 2.061). Diferença entre caminhos mantida em R$ 500. Histórico de valores fica no registro interno da Lokat, não aqui. Nível 2, diária (R$ 1.200, fornecedor, sem desconto) e planos do nível 3 **não mudaram**.
  - **Página:** preloader "o ar encontra seu fluxo" (só na 1ª visita da sessão; sai entre ~1,2 s e 1,8 s; trava de CSS esconde em 1,85 s se o JS nem rodar; nenhum com movimento reduzido, âncora ou impressão; não captura cliques); hero sem rótulo acima do título e com "Entender o projeto" como ação principal; **núcleo da fundação** (a fundação da casa aberta em 7 blocos: leitura, posicionamento, jeito de falar, identidade visual, cores e tipografia, manual, arquivos finais), cada um com microanimação própria, "vocês recebem / serve depois / quem aprova", exclusões em "ver detalhes" e aplicação futura marcada como exemplo; identidade visual muda conforme A ou B e sincroniza com a montagem; seção "Dois caminhos" antes do dinheiro; mapa de conexões revisto (sem "relação com arquitetos"; constância mostra entradas e saídas); cronograma em 4 semanas; seção "Depois" com estrutura animada e cadeia do audiovisual (6 passos, material real autorizado); ciclo com cena por etapa (em "Revisar" o fluxo desacelera); montagem com total ilustrativo ocultável e barra móvel só depois de usar a montagem; animações pausam fora da tela.
  - **Correções de escopo:** removida a promessa "fotos tratadas" da diária (depende da cotação do fornecedor); exemplo de campo sem nome próprio de interlocutor; lista "fora do nível 1" vem da fonte única (inclui conversas com arquitetos/clientes e modelos em Canva).
  - **A4 (R2):** 8 folhas na ordem da página: capa, por que a fundação vem antes, caminhos com valores, documentos essenciais (ícones estáticos), cronograma de um mês, estrutura, imagens reais e constância, resumo comercial.
  - **Testado (Playwright + Chrome):** preloader em desktop, celular, recarga, navegação interna, CDN e fontes bloqueadas, CDN lenta, fontes lentas, movimento reduzido e A4; núcleo (7 blocos, Escape devolve o foco ao bloco), A/B sincronizado entre núcleo, caminhos e montagem; mapa; ciclo por clique e teclado; contas A/B, troca sem cobrança dupla, estrutura R$ 3.540, diárias 0 a 4 sem desconto, à vista sem desconto duplo, planos e "decidir depois"; resumo sem item fantasma; 1440/390/320 px sem rolagem lateral; console sem erros; A4 com 8 folhas sem estouro e sem valores antigos.
  - **Não feito / pendente:** confirmação final dos novos valores A/B; confirmar internamente se as 3 propostas do caminho B cabem em 4 semanas; rodadas de revisão por passo; páginas da apresentação; entrega e prazo da diária do fornecedor; quantidades por plano do nível 3. Áudio dos sócios segue indisponível. Sem merge e sem produção.

- **01/12/2026 | Revisão 9: classificação de serviços (skill LKT arquitetura-de-servicos-lkt) e fonte única (Claude Code).**
  - **Decidido/codado:** o caminho de R$ 2.490 deixa de se chamar "Rebranding": nome e direção estratégica são os mesmos nos dois caminhos (leitura, posicionamento e jeito de falar são comuns), então a diferença é visual. Nomes: **Atualizar a marca atual** (etiqueta *Brand refresh*, R$ 1.990) e **Criar uma identidade visual nova** (etiqueta *Redesign de identidade visual*, R$ 2.490). Preços, prazos (2 meses) e condições (2x ou à vista com 10%) **não mudaram**.
  - **Fonte única:** `branding/precos.js` concentra preços, textos de serviço (o que fazemos, recebem, para que serve, não inclui, marco), ciclo do nível 3 e custos externos; usado por `branding/index.html` e `branding/imprimir/index.html`.
  - **Página:** cards com "fica / muda / não inclui"; entregas comuns aos dois caminhos mostradas uma vez; passos do nível 1 com "quem aprova" e "passa adiante"; ciclo do nível 3 com 6 etapas (planejar, produzir, revisar, publicar, medir, ajustar) e papel da Real Polar; resumo separa **agora (nível 1)**, **depois/referência (nível 2 + gravação)**, **total ilustrativo** e **mensal (nível 3)**, mais custos externos; gravação explica o que a diária inclui e o que depende de cotação do fornecedor.
  - **Impresso:** reescrito com 8 folhas a partir de `precos.js`; sem valores antigos.
  - **Testado (Playwright + Chrome):** cenários A/B em 2x e à vista (R$ 995x2 / R$ 1.791; R$ 1.245x2 / R$ 2.241), troca A↔B sem dupla cobrança, estrutura completa R$ 3.540 com desconto só na Lokat, diárias 0 a 4 travadas, planos e "decidir depois", à vista clicado duas vezes; teclado; movimento reduzido; 1440/390/320 px sem rolagem lateral; impresso 8 páginas sem corte; zero erros de console.
  - **Limites:** áudio dos sócios não está acessível no repositório nem nos arquivos locais; usado o dossiê de 30/11 (síntese interpretada). Quantidades de páginas da apresentação, rodadas de revisão e o que o fornecedor entrega tratado/editado na diária continuam **pendentes** de definição comercial.
  - **Publicado:** só prévia do PR #6 e o link curto. Página `/` e produção intocadas. Nota: menções antigas a "investimento em fechamento" neste histórico ficaram superadas; os valores atuais estão em `precos.js`.

- **01/12/2026 | Link curto da prévia:** alias **https://realpolar-marca.vercel.app** (CLI Vercel, time caio21) apontando para a prévia do PR #6. `vercel.json` com redirect só para esse host: `/` leva a `/branding/` e `/imprimir/` a `/branding/imprimir/` (rewrite não funciona porque o index.html da raiz tem precedência). Não afeta realpolar-proposta.vercel.app nem realpolar.vercel.app. O alias fica preso ao deployment do momento: a cada atualização da branch, reapontar com `vercel alias set <prévia> realpolar-marca.vercel.app --scope caio21`.

- **01/12/2026 | Revisão 8 (Claude Code):** resumo separa **Total da implantação (pago uma vez: nível 1 + nível 2 + gravação)** e **Total mensal (nível 3)**; gravação nas obras passa para o **nível 2** (fornecedor, sem desconto, padrão 0 diárias) e sai dos passos e do cronograma do nível 1; **refresh R$ 1.990, rebranding R$ 2.490** (-30%); "Uma parte puxa a outra" ganha texto com a analogia da obra, linha "vem de / alimenta" e, no celular, uma trilha vertical tocável no lugar do mapa de linhas. Testado (Playwright, desktop e celular com toque): implantação R$ 5.801 e mensal R$ 2.100 no cenário completo, sem erro de console nem rolagem lateral.

- **01/12/2026 | Gravação à parte:** diárias de gravação (R$ 1.200, fornecedor terceirizado) saem do nível 1 e viram bloco próprio "Gravação nas obras, à parte"; não entram no desconto à vista nem nas parcelas do nível 1; linha própria no resumo. "Imagens reais" deixa de aparecer como entrega incluída na fundação. Testado (Playwright, desktop e celular): nível 1 R$ 2.890 (2x R$ 1.445 ou R$ 2.601 à vista), gravação R$ 1.200 por diária, sem erro de console.

- **01/12/2026 | Correção:** diária de gravação volta para **R$ 1.200**. É custo de fornecedor terceirizado em SP e não entra em desconto nem redução.

- **01/12/2026 | Revisão 7 (Claude Code):** cada entregável ganha **explicação ilustrada e animada** (painel com ilustração, o que é, o que vocês recebem, para que serve e "Na obra, é como"), aberta por botões "Ver o que é" e por cards ilustrados nos níveis 1, 2 e 3 (20 peças). Analogia da **planta da casa**: refresh = reforma da planta, rebranding = planta nova. **Preços revistos para baixo:** refresh R$ 2.890, rebranding R$ 3.490, diária R$ 990; complementos do nível 2 com **15% de desconto** para quem faz a fundação (`PRECOS.complemento`). Nível 3 mantido. **Testado (Playwright + Chrome, desktop e celular com toque):** painel abre, navega e fecha; totais conferidos; sem erro de console. **Publicado:** só prévia do PR #6.

- **30/11/2026 | Revisão 6 (Claude Code):** nível 1 = **setup de 2 meses, pago uma vez** (não é mensal); pagamento em **2x no valor cheio** (assinatura e 30 dias) ou **à vista com 10%** (`PRECOS.avista`). Níveis 2 e 3 voltam com **valores de referência** (contratos separados): nível 2 perfil/capa/destaques R$ 590, papelaria R$ 420, apresentação R$ 600, kit obra R$ 360, site R$ 2.190; nível 3 planos R$ 1.280 / 2.100 / 3.200 por mês, cada um com "vocês recebem". Peças prontas saíram do nível 1 e foram para o nível 2. Resumo deixa claro que só o nível 3 é mensal. Cronograma em 2 meses. **Testado (Playwright + Chrome, celular com toque):** contas conferidas, sem erro de console, sem rolagem lateral. **Publicado:** só prévia do PR #6.

- **30/11/2026 | Revisão 5 (Claude Code):** nível 1 vira projeto de **3 meses**; caminhos renomeados para **Refresh da marca** (R$ 3.500) e **Rebranding** (R$ 4.190), com explicação de branding/refresh/rebranding; **diárias de gravação em SP** entram no nível 1 (R$ 1.200, 1 marcada por padrão) para formar banco de imagens reais; **desconto de 10%** para fechar em 30 dias (configurável em `PRECOS.desconto`); glossário clicável das entregas; ciclo da constância clicável; Instagram descrito como estrutura (perfil, capa, destaques), não postagem; Canva removido; **sem rótulos pequenos acima dos títulos** (regra permanente do LKT). **Testado (Playwright + Chrome, celular com toque):** totais conferidos (ex.: R$ 5.810 cheio, R$ 5.229 com desconto), sem erro de console, sem rolagem lateral. **Publicado:** só prévia do PR #6.

- **30/11/2026 | Revisão 4: só o nível 1 é orçado; projeto construtivo (Claude Code):** decisão do responsável: níveis 2 e 3 não têm pacote nem preço; são definidos e orçados aos poucos, depois da fundação. Removidos preços de estrutura, planos mensais e diária. Nova seção **Como as partes se conectam** (mapa interativo fundação → estrutura → constância com explicação de cada parte). Montagem só do nível 1 (Organizar R$ 3.500 ou Marca nova R$ 4.190 + peças opcionais R$ 420/600/360), com marcação de interesse sem custo nos próximos níveis. **Testado (Playwright + Chrome):** 1440 e 390 px, mapa acende caminhos corretos, totais conferidos, sem erro de console. **Publicado:** só prévia do PR #6.

- **30/11/2026 | Revisão 3: três níveis e investimento montável com valores (Claude Code):** pedido do responsável: tirar conversas com arquitetos/clientes, "simulações", escolha de logo repetida e jargão; níveis 1, 2 e 3 explicados (constância como ciclo mensal); orçamento montável pelo cliente. **Valores** no objeto `PRECOS` de `branding/index.html`, compostos pelo catálogo interno da Lokat (nov/2026): nível 1 Organizar R$ 3.500 / Marca nova R$ 4.190; peças R$ 420, R$ 600, R$ 360; nível 2 R$ 990, R$ 840, R$ 2.190; nível 3 mantém os planos já apresentados (R$ 1.280 / 2.100 / 3.200) e diária SP R$ 1.200. Pagamento do nível 1: 50% assinatura, 50% entrega. **Testado (Playwright + Chrome):** 1440 e 390 px, totais conferidos, sem erro de console, sem rolagem lateral. **Publicado:** só prévia do PR #6. **Pendente:** caderno A4 em `/branding/imprimir/` ainda sem esses valores.

- **30/11/2026 | Mudança de direção registrada (Claude Code):** cliente pediu três fases separadas (branding → estrutura digital → marketing/prospecção) e contrato antes de qualquer atividade. **Decidido:** página atual vira histórico/referência da Fase 3; proposta da Fase 1 criada como página de trabalho em `/branding/`, sem preço. **Codado:** `branding/index.html` (HTML/CSS nativos, sem JS e sem dependências) + docs (`docs/ESTADO_DO_PROJETO.md`, `CLAUDE.md`, `AGENTS.md`). **Página `/` intocada.** **Publicado:** nada; só prévia do PR. Branch `proposta/fase1-branding`.
- **30/11/2026 | Proposta da Fase 1 refeita (Claude Code, sistema LKT: pagina-e-site, design-front-end, frontend-design, texto-natural-pt-br, anti-chat):** formato de caderno de 10 pranchas A4 com carimbo técnico; serve como página, PDF e impressão. Botão "Imprimir ou salvar em PDF" só na tela. **Testado:** PDF A4 com 10 páginas, nenhuma folha com conteúdo transbordando (medição por folha), 1000 px e 390 px. **Publicado:** só prévia do PR #6. Página `/` intocada.
- **30/11/2026 | Apresentação interativa da Fase 1 (Claude Code, sistema LKT):** `/branding/` vira storytelling com GSAP 3.12 + ScrollTrigger (CDN), CSS e JS puros: obra como metáfora dos três níveis (fundação = marca, estrutura = canais, sistema ligado = constância), peças que se alinham ao rolar, etapas clicáveis, entregas por grupo, escolha refinar/reformular, cronograma animado, ciclo da Fase 3 e as 4 perguntas com botão de copiar respostas. Caderno A4 movido para `/branding/imprimir/`. Conteúdo visível sem GSAP e com movimento reduzido. **Testado (Playwright + Chrome):** 1440 px e 390 px, rolagem e cliques em todas as seções, sem erro de console, sem rolagem lateral. **Publicado:** só prévia do PR #6.
- **30/11/2026 | Revisão 2 da apresentação:** ar como campo de partículas em canvas (desvia do cursor), traço feito à mão com filtro SVG animado, tipografia Fraunces + Manrope, scroll de leitura palavra a palavra, botões magnéticos e **montagem do investimento** (escolhas de caminho, conversas externas e simulações montam os blocos do escopo, resumo, prazo e pagamento por aprovação). Preços ficam no objeto `VALORES` em `branding/index.html`; com `null` aparece "em fechamento". **Testado (Playwright + Chrome):** 1440 e 390 px, sem erro de console, sem rolagem lateral, montagem respondendo às escolhas. **Publicado:** só prévia do PR #6.

- **03/11/2026 | Domínio curto e publicação da V10 (Claude Code):** **pedido do responsável:** usar um endereço menor, mostrando a versão da prévia `realpolar-proposta-hl76ucgg8` (commit `06cd1ee`: V10 mais a correção do celular). **Verificado:** o projeto `realpolar` (time `caio21`, mesmo repositório) publica a `main` em **https://realpolar.vercel.app**, e o projeto `realpolar-proposta` publica a mesma `main` em https://realpolar-proposta.vercel.app. Antes da publicação, os dois mostravam a V5. **Testado na prévia:** abertura 121/121 e V8 366/366, mais 648 combinações. **Publicado com autorização do responsável:** merge do PR #5 na `main`; os dois endereços passam a mostrar a página da prévia. Configuração da Vercel sem alteração. **Pendente, se desejado:** manter um único projeto oficial ou registrar um domínio próprio.

- **03/11/2026 | V10: abertura final e retirada de "Imprimir ou salvar" (Claude Code):** PR #5, base `1bd8c50`. **Decidido pelo responsável:** sem logo, sem nome em formato de marca e sem rótulo na abertura; título menor; animação explicando a transferência do operacional; remover "Imprimir ou salvar". **Codado:**
  - cabeçalho só com navegação;
  - título "A Real Polar cresce. O marketing precisa acompanhar.", com um apoio curto;
  - transição "Sem equipe dedicada → Com a equipe de marketing", feita em CSS e acessível;
  - preços compactos no celular;
  - "Conhecer os planos" como continuação;
  - botão de imprimir e seu handler removidos, com a impressão nativa preservada.

  **Testado:** abertura 121/121 e V8 366/366, mais 648 combinações. **Publicado:** nada em produção. Detalhes em `docs/RELATORIO_V10.md`.

- **03/11/2026 | V9: abertura da apresentação (Claude Code):** PR #5, branch `refinamento/proposta-v8`, base `55b22ab`. **Decidido pelo responsável:** a abertura deve parecer capa de proposta e responder "por que uma equipe de marketing hoje". **Codado:** só a seção `#inicio` de `index.html`. O título passa a "A Real Polar está crescendo. O marketing precisa acompanhar.", com uma explicação única, rótulo de proposta, legenda dos preços e links discretos; nenhum asset novo. **Testado:** abertura 100/100 e regressão V8 366/366, mais 648 combinações do simulador. **Publicado:** nada em produção. Detalhes em `docs/RELATORIO_V9.md`.

- **02/11/2026 | Correção pontual do PR #5 (Codex):** base `08f1780`, branch `refinamento/proposta-v8`. **Decidido:** gestão Meta Ads incluída no Ampliado; verba paga separadamente. **Alterado:** célula-resumo X01/A retirando confirmação indevida e token CSS indefinido substituído por `--silver-700`; teste reforçado. **Conferido:** referências Meta/Google em todo o HTML e saídas dinâmicas, sem retirar pendências contratuais. **Testado localmente:** 366/366 verificações, 648 combinações e 1.944 estados de pop-up; simulador idêntico à base. Arquivos/resultados no adendo do relatório V8. **Publicado:** nenhum merge ou deploy de produção; PR #5 atualizado, prévia automática por push. Commit de correção identificado na entrega/PR. Valores, cálculos, layout e infraestrutura preservados.

- **02/11/2026 | Consolidação V7 + V8 (Codex):** base `origin/main` `ec052835b081332112860e9fba22157eefc15d16`, HTML idêntico à produção por SHA-256 antes da edição. **Decidido:** V8 prevalece sobre V7 e orientações antigas; planos e preços no início, logo grande removida, headline aprovada, cartões expansíveis, três filtros, 90 dias e acompanhamento simples, resumo/campanha/FAQ antes do fechamento. Meta Ads e Google no Ampliado incluídos por confirmação do responsável (substitui os antigos conflitos F30/F19). **Codado:** `index.html`, sem dependências, preservando #cmp, pop-ups específicos e cálculo. **Proposto:** nenhum novo sistema ou escopo. **Testado:** relatório V8, Chromium em 9 larguras, fonte ampliada, teclado, pop-ups, impressão, cópia e 648 combinações matemáticas; ver resultados finais no relatório. **Publicado:** nada desta rodada em produção; V5 permanece oficial. **Pendências:** contrato, periodicidade do Ampliado, volumes/revisões, rebranding, painel e bônus. Branch `refinamento/proposta-v8`; PR #5: https://github.com/caio090/REALPOLAR/pull/5. Interface `4b79e080e0f9805ede25aa2480af49432524c193`; prévia https://realpolar-proposta-683yp1ubz-caio21.vercel.app/. Local e prévia: 363/363 verificações e 648 combinações aprovadas. Commit posterior apenas documental/evidências, identificado no GitHub e na entrega final.


- **02/11/2026 | Publicação da V5 como página principal (Claude Code):** **decidido pelo responsável:** a versão nova substitui a antiga na raiz, e os documentos internos ficam fora do site. **Motivo:** a produção mostrava a página antiga (R$ 1.100 / R$ 1.800 / R$ 3.200), enquanto a prévia tinha a V5 (R$ 1.280 / R$ 2.100 / R$ 3.200); havia duas versões com preços conflitantes. Além disso, `/AGENTS.md` estava acessível no site. **Codado** na branch `release/proposta-v5`:
  - `prototipo/index.html` passou a ser `index.html`, e `prototipo/assets/` passou a ser `assets/`;
  - saíram a faixa "Ambiente de teste" e o rodapé "Protótipo em revisão";
  - entraram as tags de compartilhamento (og) e a cor de tema da página antiga;
  - o `noindex` foi mantido, como na página antiga;
  - o `.vercelignore` tira `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/` e `.devcontainer/` do site publicado.

  **Testado:** regressão 289/289 e V5 199/199 na raiz. **Pendências comerciais:** as mesmas da V4 (contrato, fichas escritas por Claude, Meta Ads e relatórios do Ampliado).

- **02/11/2026 | V5: adaptação mobile-first (Claude Code):** base `1cec07b`. Briefing recebido **cortado no capítulo 22** (critérios de 768×1024). **Auditado antes** em 8 tamanhos; 12 problemas classificados P0, P1 e P2 (auditoria, seção S). **Codado** em `prototipo/index.html`, só em CSS, HTML e JS de interface:
  - sem rolagem lateral em 320 px;
  - pop-up com abas numa linha e rolagem única em telas baixas;
  - menu "Seções";
  - seletor de planos com um cartão por vez;
  - preços antes dos botões;
  - total imediato no simulador e rótulos de custo recorrente e eventual;
  - fontes em `rem`;
  - audiovisual vertical e mapa agrupado por tema.

  **Matriz comercial, preços e cálculo sem alteração.** **Testado:** regressão 289/289 e V5 199/199. **Publicado:** nada em produção; `index.html` da raiz intacto. **Não testado:** Safari iOS, Firefox, aparelhos físicos e leitores de tela reais. **Pendências comerciais:** as mesmas da V4 (contrato, fichas escritas por Claude, Meta Ads e relatórios do Ampliado).

- **02/11/2026 | V4: conteúdo por plano nos pop-ups (Claude Code):** base `14d6c41`. **Problema confirmado:** as abas do pop-up repetiam o mesmo texto nos três planos (captura `docs/capturas/antes-r7-14d6c41-popup-S01-economico-1440x900.jpg`). **Briefing:** Prompt Mestre V4 recebido **cortado no capítulo 08, na ficha X04 (limites do Presença Ampliada)**. Fichas S01–S11 e X00 transcritas; **X01, X02, X03, X05, X06 e o fim de X04 escritos por Claude** no mesmo padrão, sem preço, quantidade ou entrega novos. **Codado** (`5ab501b`): blocos por plano (`data-plan-detail`) para os 18 itens; resumo, "O que recebo", "Como funciona" e "Limites e custos" mudam com o plano; "Fora" e "A confirmar" mostram ausência; troca de plano mantém a aba e vice-versa; "Comparar planos" com a diferença de escopo; Storymaker, drone e piloto, e apresentador ou ator separados; edição explicada por plano no audiovisual; 90 dias com o resultado de cada mês, sem etiquetas com cara de filtro e empilhado no celular; base de 1 mês no simulador; revelação de rolagem mais leve. **Testado:** 289 verificações (auditoria, seção R). **Publicado:** nada em produção; `index.html` da raiz intacto.
  - **A validar em contrato:** todo o texto por plano das fichas escritas por Claude (X01, X02, extras e limites de X04 no Ampliado); Meta Ads e periodicidade dos relatórios no Ampliado (continuam "A confirmar"); duração, formatos e revisões incluídos nos R$ 180; quantidade de vídeos do Essencial e do Ampliado.

- **02/11/2026 | V3: edição avulsa no Econômico, barra e logo (Claude Code):** base `aa1b450`. **Decidido pelo responsável (nova, a validar em contrato):** edição de vídeos no Econômico a **R$ 180 por vídeo**, quando solicitada; criação, roteiro e produções adicionais sem preço fixo (sob orçamento); captação independente da edição; Essencial e Ampliado sem cobrança por vídeo. **Codado:** campo condicional no simulador, item X04 na tabela-fonte, textos de vídeos e captação, resumo e impressão com a simulação, barra de 6px (5px no celular) e logo oficial (`prototipo/assets/`, original preservado e cópias só recortadas e redimensionadas). **Testado:** 241 verificações, incluindo um oráculo de 432 combinações (seção Q da auditoria). **Commits:** `5c7b2d0` (logo) e `2da6082` (interface). **Publicado:** nada em produção.

- **02/11/2026 | Adendo V2: pop-ups em três camadas (Claude Code):** base `e93f9ee` (o adendo foi escrito sobre `396a403`, anterior aos pop-ups da 4ª rodada). **Codado** (`1186405`): camada 1 no cabeçalho; abas "O que recebo", "Como funciona", "Limites e custos" e "Comparar planos"; 3 possibilidades do painel rotuladas como não aprovadas; serviço relacionado; mensalidade como item próprio; botões de informação no simulador; **AC16 corrigido** (explorar o mapa ou o pop-up não muda o orçamento). **Testado:** 186 verificações, inclusive zoom de 200%. **Pendente:** tamanho de fonte ampliado (fontes em px), leitura por decisor (AC40), contrato, logo e as divergências já registradas (Meta Ads e relatórios do Ampliado, prospecção no Essencial, módulos do painel apenas como hipóteses).

- **02/11/2026 | Explicador por entregável, 4ª rodada (Claude Code):** branch `design/prototipo-esclarecimento`, PR #3, base `396a403`. **Briefing:** "prompt mestre" recebido **cortado no capítulo 07 (ficha S01)**; capítulos 01–06 aplicados integralmente; fichas S02 em diante escritas a partir dos fatos F01–F36. **Codado:** comparativo HTML como fonte única; pop-up único com 4 abas, troca de plano, navegação e acessibilidade; cartões, mapa, custos externos e resumo gerados dessa fonte; seção Execução removida. **Testado:** 145 verificações, inclusive página sem JavaScript e varredura de 14 serviços × 3 planos × 4 abas (auditoria, seção O). **Publicado:** nada em produção. **Commit da interface:** `12c0c57`.
  - **Estados "A confirmar" (conflito):** Meta Ads no Ampliado (F30) e periodicidade dos relatórios do Ampliado (F23 mensal × F32 quinzenal). O cliente vê "a confirmar em contrato"; a divergência fica só neste registro.
  - **Estados "Previsto" (detalhes em contrato):** rebranding (F14/F33), painel (F22), bônus de artes (F24), gestão do Google Meu Negócio no Ampliado (F19).
  - **Mudança:** estratégia de posicionamento do Econômico passou a "Fora da mensalidade" (F25–F28 não a listam).
  - **Não definido:** os "três módulos do painel" (F34) não chegaram no briefing; nada foi descrito.
  - **Ainda pendente:** contrato final (mencionado, não fornecido), logo oficial, confirmação de "prospecção" no Essencial (F31) e se o nome da agência deve aparecer na página.

- **02/11/2026 | Revisão comercial definitiva do protótipo (Claude Code):** branch `design/prototipo-esclarecimento`, PR #3. **Decidido pelo responsável:** proposta comercial antes da explicação; abertura "O marketing da Real Polar, sob nossa gestão."; planos logo no início, com nomes padronizados e Presença Ampliada em destaque; mapa mental de serviços com seletor de plano; execução em 4 etapas; 90 dias curto, com o aviso de conversão mantido; acompanhamento por objetivo; simulador com três grupos; sem explicar a operação da Real Polar. **Codado:** `prototipo/index.html` reestruturado (detalhes na seção N da auditoria). **Testado:** 114 verificações + conferência das 10 perguntas comerciais, aprovadas no local e na prévia da Vercel; commit `915d543`; descrição do PR #3 atualizada. **Publicado:** nada em produção. **Divergências registradas:** ver lista abaixo.
  - **Meta Ads na Presença Ampliada:** não consta na lista do Canva; o responsável indica que o plano trabalha conversão. Exibido como **"A confirmar"**, sem entrar formalmente no escopo.
  - **Relatórios na Presença Ampliada:** o responsável orientou acompanhamento **quinzenal**; o Canva registra **mensal**. Exibido como "periodicidade a confirmar em contrato".
  - **Econômico:** a lista usada (gestão do perfil e publicações; Meta Ads com foco enxuto; conteúdos a partir de fotos e informações da Real Polar; peças com IA e orientação) e o "foco em presença digital e posicionamento" vêm do pedido do responsável. "Estratégia de posicionamento" aparece como "Versão básica" no mapa por causa desse foco; confirmar em contrato.
  - **Essencial:** "prospecção com objetivos de conversão" vem do pedido do responsável, não do texto registrado do Canva.
  - **Diária de captação:** fatores de variação informados pelo responsável: duração, deslocamentos, equipamentos, locais e profissionais envolvidos.

- **02/11/2026 | Metas de conversão nos 90 dias (Claude Code):** branch `design/prototipo-esclarecimento`, PR #3. **Decidido pelo responsável:** os objetivos de conversão são trabalhados a partir do Plano Essencial e desde o início, não só depois de 90 dias. O foco dos planos fica assim: Econômico = posicionamento e presença digital; Essencial = posicionamento, prospecção e objetivos de conversão; Presença Ampliada = estratégia mais abrangente, objetivos de conversão e acompanhamento dos resultados. **Codado:** aviso discreto dentro da linha do tempo, com faixa animada do mês 1 ao mês 3. A etapa "Definir metas" e o resumo copiado foram alinhados. **Testado:** 123 verificações (auditoria, seção M.4), aprovadas no local e na prévia da Vercel; commit `5721ddb`. **Publicado:** nada em produção. **Divergência a conferir:** "prospecção" e o foco por plano não constam no texto registrado do Canva (seção 3); confirmar no contrato.

- **02/11/2026 | Refinamento do protótipo, 2ª rodada (Claude Code):** branch `design/prototipo-esclarecimento`, PR #3. **Decidido pelo responsável:** mapas conectados em vez de listas, animações discretas de rolagem, linguagem sem "Esclarecimentos da proposta", Canva ou LKT na interface, métricas por objetivo e audiovisual com responsabilidades. **Codado:** motor de roteiro em SVG (4 mapas + audiovisual), linha do tempo de 90 dias, seletor de objetivos, comparação de investimento, barra de progresso, menu com seção ativa, revelação progressiva, ligação planos ↔ simulador. **Testado:** 111 verificações em 1440, 768 e 390px + movimento reduzido (seção M da auditoria). **Publicado:** nada em produção. **Commit:** `a6d4061`; as 111 verificações também passaram na prévia https://realpolar-proposta-git-design-prototipo-esclarecimento-caio21.vercel.app/prototipo/, e a produção foi conferida sem alteração. **Limitações:** briefing recebido cortado na seção 11; Canva, logo e contrato continuam indisponíveis. **Divergências:** sem novas; continuam as da seção 3.

- **02/11/2026 | Protótipo de esclarecimento (Claude Code):** branch `design/prototipo-esclarecimento`, criada a partir de `docs/alinhamento-chatgpt-claude-20261101`. **Decidido:** protótipo isolado, sem tocar no `index.html` principal. **Codado:** `prototipo/index.html` com dois polos, mapa de 3 perguntas (18 etapas com o que fazemos / por quê / responsável / medição), cronograma de 90 dias, funil de 6 métricas, comparador de verba, trilha do audiovisual, planos com valores do Canva, simulador e próximos passos. **Testado:** 48 verificações automáticas em 1440×900 e 390×844, porta 5500 e conferência textual (seção L da auditoria). **Publicado:** nada em produção; prévia somente pela Vercel da branch. **Divergências novas:** Meta Ads não listado na Presença Ampliada no texto extraído do Canva; prazo de 48h do bônus sem confirmação no Canva. **Limitações:** Canva inacessível ao Claude; logo ausente; contrato não recebido. **PR #3** (base: `docs/alinhamento-chatgpt-claude-20261101`): https://github.com/caio090/REALPOLAR/pull/3. **Prévia:** https://realpolar-proposta-git-design-prototipo-esclarecimento-caio21.vercel.app/prototipo/ (48 verificações também aprovadas na prévia; produção conferida sem alteração).

- **01/11/2026 | Preparação para auditoria de design Claude:** criados `CLAUDE.md` e `docs/AUDITORIA_DESIGN_REALPOLAR.md`; auditados estaticamente os componentes do `index.html` (hero, 3 planos, processo em 5 etapas, 15 FAQs, filtros e simulador). Registradas lacunas: mapa clicável, timeline 30/60/90 e aplicação da logo. **Nenhum HTML modificado; sem screenshot/teste visual/deploy nesta etapa.** PR #2 mantém a revisão apenas documental.
- **01/11/2026 | Documentação de alinhamento:** leitura do `AGENTS.md`, `README.md` e `index.html`; conferência do Canva `DAHZWbzR63g`, sobretudo página 9. Registradas divergências de preços, proposta do mapa interativo, processo de 90 dias e protocolo ChatGPT/Claude. **Nenhuma alteração de código de produção nesta etapa.** Conferir o PR desta documentação para identificação do commit e aprovação.

> Princípio final: **proposta é o combinado, conceito é o planejado, código é o implementado e deploy é o publicado. Nunca apresentar um como se fosse outro.**
