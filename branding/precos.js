/*
  FONTE ÚNICA DA PROPOSTA DA REAL POLAR (página interativa e versão para imprimir).
  Edite valores e textos só aqui. Reais, sem centavos.
  Valores da página são de proposta, não de contrato. Níveis 2 e 3 são referência: entram em contratos separados.
  Histórico de valores: só no registro interno da Lokat (este repositório é público).
*/
var PRECOS = {
  /* prazo do nível 1: muda aqui e vale para página, cronograma, resumo e impresso */
  prazo: {n1:"1 mês", n1Longo:"um mês", semanas:4},
  /* NÍVEL 1: implantação paga uma vez (não é mensalidade). Escolha exclusiva entre os dois caminhos. */
  fundacao: [
    {id:"organizar", n:"Atualizar a marca atual", tag:"Brand refresh", v:1790,
     fica:"nome, essência e o logo que as pessoas já reconhecem", muda:"traço, proporção, cores e o padrão de uso",
     inc:["Logo atual ajustado, em todas as versões"],
     nao:"Logo novo."},
    {id:"nova", n:"Criar uma identidade visual nova", tag:"Redesign de identidade visual", v:2290,
     fica:"nome e a estratégia definida na fundação", muda:"logo, cores, fontes e elementos visuais",
     inc:["3 propostas de logo novo","A escolhida ajustada, em todas as versões"],
     nao:"Mudança de nome ou de mercado. Por isso não chamamos de rebranding.",
     rec:true, porque:"Indicamos este caminho: com uma identidade nova, site, perfis e obra já nascem no mesmo padrão, sem carregar ajustes do visual antigo."}
  ],
  /* entregas comuns aos dois caminhos (não são vendidas duas vezes) */
  comum: ["Leitura da marca","Posicionamento","Jeito de falar","Cores e fontes","Manual da marca","Arquivos finais organizados (SVG, PNG e PDF)"],
  /* pagamento do nível 1: 2x no valor cheio, ou à vista com desconto sobre o nível 1 */
  avista: {pct:10},
  /* NÍVEL 2: referência, pago uma vez, contrato separado. Desconto só nos itens da Lokat. */
  complemento: {pct:15},
  /* v = valor cheio; a página mostra v riscado e o valor com o desconto de complemento (290 → 250).
     bonus:true = já vem marcado, valor cheio riscado e sai por R$ 0 para quem fecha a fundação. */
  estrutura: [
    {id:"perfil", n:"Perfil, capa e destaques das redes", d:"Foto de perfil, capas dos destaques do Instagram, capa do LinkedIn (se fizer sentido) e bio. Não são postagens.", v:590, bonus:true},
    {id:"papelaria", n:"Kit papelaria", d:"Arquivos de cartão de visita, papel timbrado, assinatura de e-mail e capa de proposta. Impressão por fora.", v:290},
    {id:"apresentacao", n:"Apresentação da empresa", d:"Slides com a marca e o conteúdo que vocês enviarem, em arquivo editável e PDF.", v:290},
    {id:"obra", n:"Kit obra", d:"Artes de uniforme, placa de obra e adesivo de veículo para o fornecedor de produção. Fabricação por fora.", v:490},
    {id:"site", n:"Site", d:"Até 5 páginas com a identidade da fundação, funcionando bem no celular. Domínio e hospedagem por fora.", v:2190}
  ],
  /* gravação nas obras: fornecedor terceirizado em São Paulo. Fica no nível 2, sem desconto, fora das parcelas do nível 1. */
  diaria: {v:1200, padrao:0, min:0, max:4},
  /* NÍVEL 3: referência, mensal, contrato separado. Valores podem ser ajustados de acordo com a necessidade. */
  ajusteN3: "Valores de referência: podem ser ajustados de acordo com a necessidade.",
  constancia: [
    {id:"nenhum", n:"Decidir depois", d:"Escolhemos o plano quando marca e canais estiverem prontos.", v:0},
    {id:"economico", n:"Econômico", quem:"Feito com IA", d:"Direto ao ponto: publicações com artes e imagens feitas com IA, no padrão da marca.", v:1280,
     inc:["Publicações do mês com artes e imagens feitas com IA","Textos no jeito de falar da marca","Anúncios em formato enxuto"],
     obs:"Imagem feita com IA não substitui foto de obra: não mostramos obra fictícia como se fosse real."},
    {id:"essencial", n:"Essencial", quem:"Com profissional", d:"Um profissional cuida do planejamento e da produção todo mês.", v:2100,
     inc:["Planejamento do mês","Artes criadas pela equipe","Roteiro e edição dos vídeos previstos","Anúncios com testes e ajustes","Revisão do perfil da empresa no Google","Relatório do mês"]},
    {id:"ampliado", n:"Presença ampliada", quem:"Com profissional e gestão completa", d:"Profissional dedicado e a gestão mais completa.", v:3200,
     inc:["Tudo do Essencial","Gestão completa dos anúncios na Meta","Gestão do perfil da empresa no Google","Acompanhamento mais próximo das campanhas"]}
  ],
  /* sempre por fora dos valores acima, quando houver */
  externos: ["Verba de anúncios, paga direto à Meta ou ao Google","Impressão e fabricação (papelaria, uniforme, placa, adesivo)","Domínio e hospedagem do site","Deslocamento fora de São Paulo","Licença de fonte paga, se a escolhida for paga (avisamos antes)"],
  /* fora do nível 1, salvo contrato próprio (página, regras e impresso) */
  foraN1: ["Site pronto","Posts, stories, Reels, artigos e anúncios do mês","Gestão de perfis e de mídia paga","LinkedIn como obrigação","Gravação de foto ou vídeo nas obras e edição","Impressão de uniformes, placas, brindes e papelaria","Registro da marca no INPI","Conversas de pesquisa com arquitetos e clientes","Modelos editáveis em Canva (não usamos a ferramenta)"]
};
/* caminho sugerido (já vem marcado; a escolha continua livre) */
PRECOS.sugerido="nova";
/* QUEM SOMOS (painel "Conhecer a Lokat"). Fonte: DNA Lokat 2026. Sem nomes de clientes ou equipe: repositório público. */
var LOKAT={
  titulo:"Estratégia, marca e tecnologia no mesmo lugar",
  lead:"Somos um grupo de marketing que começa pelo problema, não pelo serviço. Marca é uma das frentes que mais fazemos: posicionamento, identidade e o padrão que sustenta tudo o que vem depois.",
  frentes:[["Grupo Lokat","Diagnóstico, estratégia e crescimento"],["Lokat.REC","Posicionamento, branding, design, conteúdo e audiovisual"],["Lokat.TECH","Sites, CRM, automações e IA"]],
  metodo:["Entender","Estruturar","Executar","Validar","Medir","Aprender"],
  prometemos:["Clareza de objetivo e escopo","Execução com responsável e critério","Medição coerente com o objetivo","Cada entrega documentada"],
  naoPrometemos:"Resultado garantido que depende do mercado, ou serviço sem limite de escopo.",
  ponte:"É o que esta proposta faz: fundação primeiro, cada passo com dono, aprovação e entrega."
};
/* compatibilidade: cada caminho lê o prazo da fonte única */
PRECOS.fundacao.forEach(function(o){o.prazo=PRECOS.prazo.n1});

/* CRONOGRAMA DO NÍVEL 1 (página e impresso). Planejamento proposto, não garantia: depende de materiais e aprovações. */
var CRONO = [
  {quando:"Antes", t:"Contrato", d:"Proposta aprovada, contrato assinado e quem aprova cada passo definido.",
   envia:"Contrato assinado, entrada e quem aprova", recebe:"Cronograma e lista de materiais", aprova:"Direção da Real Polar", passa:"Os materiais para a leitura", ap:"Começamos"},
  {quando:"Semana 1", t:"Início e leitura", d:"Reunião de início, coleta dos materiais atuais e leitura do que existe hoje.",
   envia:"Logo original, fotos, propostas e lista de serviços", recebe:"Leitura: o que manter, corrigir e o que falta", aprova:"Quem foi definido no contrato, por escrito", passa:"A base para a direção da marca", ap:"Vocês aprovam a leitura"},
  {quando:"Semana 2", t:"Direção da marca", d:"Posicionamento e jeito de falar. No caminho B, começam as 3 rotas de logo.",
   envia:"Uma reunião para escolher a direção", recebe:"Posicionamento e guia de como falar", aprova:"Quem foi definido no contrato, por escrito", passa:"A direção para o visual", ap:"Vocês aprovam a direção"},
  {quando:"Semana 3", t:"Identidade visual", d:"Logo ajustado (A) ou 3 propostas e a escolhida (B), cores e fontes, testadas em tamanho pequeno, no celular e impresso.",
   envia:"A escolha e os ajustes numa única mensagem", recebe:"Logo em todas as versões, cores e fontes", aprova:"Quem foi definido no contrato, por escrito", passa:"O sistema visual para o manual", ap:"Vocês aprovam o visual"},
  {quando:"Semana 4", t:"Manual e entrega", d:"Manual da marca, arquivos exportados e organizados, e reunião de encerramento.",
   envia:"A reunião final com quem aprova", recebe:"Manual, pasta de arquivos e sugestão do próximo passo", aprova:"Direção, com o aceite final", passa:"Manual e arquivos para o nível 2, se contratado", ap:"Fundação entregue"}
];

/*
  NÚCLEO DA FUNDAÇÃO: os documentos que a Real Polar recebe no nível 1.
  Não é um pacote novo: é a mesma entrega do nível 1, mostrada peça por peça. Sem preço próprio.
*/
var DOCS = [
  {id:"leitura", nome:"Leitura da marca", anim:"leitura",
   oque:"Analisamos o material de hoje para saber o que manter, corrigir e padronizar.",
   recebe:"Um resumo curto com observações: manter, corrigir e o que falta.",
   depois:"Evita refazer o que já funciona e orienta todas as decisões seguintes.",
   aprova:"Vocês aprovam a leitura na semana 1.",
   nao:"Pesquisa com clientes ou arquitetos e análise de vendas.", usa:["proposta","site"]},
  {id:"pos", nome:"Posicionamento", anim:"pos",
   oque:"Definimos como a Real Polar quer ser percebida e o que comunica primeiro.",
   recebe:"Um documento curto: público prioritário, promessa e provas.",
   depois:"Vira o texto do site, da apresentação e da mensagem comercial.",
   aprova:"Vocês aprovam na semana 2, por escrito.",
   nao:"Mudança de nome, de mercado ou de serviços, e entrevistas externas.", usa:["site","proposta","perfil"]},
  {id:"voz", nome:"Jeito de falar", anim:"voz",
   oque:"Uma regra comum para a empresa se comunicar do mesmo jeito.",
   recebe:"Um guia com palavras que usamos, palavras que evitamos e exemplos.",
   depois:"Orienta a bio, a apresentação, as propostas e os conteúdos futuros.",
   aprova:"Aprovado junto com o posicionamento, na semana 2.",
   nao:"Redação do site, de posts ou de campanhas.", usa:["perfil","proposta","conteudo"]},
  {id:"ident", nome:"Identidade visual", anim:"ident",
   oque:"O logo e o sistema visual em volta dele, conforme o caminho escolhido.",
   recebe:"Logo em versões horizontal, vertical, reduzida e em uma cor.",
   depois:"Aparece no perfil, nas peças de obra, no site e nos documentos comerciais.",
   aprova:"Vocês aprovam a versão final na semana 3.",
   nao:"Registro no INPI e fabricação de placas ou fachadas.", usa:["perfil","placa","site","proposta"]},
  {id:"cores", nome:"Cores e tipografia", anim:"cores",
   oque:"A paleta e as fontes oficiais, numa folha de referência.",
   recebe:"Códigos de cor para tela e impressão (HEX, RGB e CMYK) e as fontes.",
   depois:"Gráfica, site e redes usam exatamente o mesmo tom e a mesma letra.",
   aprova:"Faz parte da identidade visual: aprovado junto, na semana 3.",
   nao:"Compra de licença de fonte paga, se for o caso (avisamos antes).", usa:["site","placa","proposta"]},
  {id:"manual", nome:"Manual da marca", anim:"manual",
   oque:"O documento de consulta para quem criar os próximos materiais.",
   recebe:"Um PDF com logo, cores, fontes, jeito de falar e o uso certo e errado.",
   depois:"Qualquer fornecedor aplica a marca sem perder o padrão.",
   aprova:"Aceite final da fundação, na semana 4.",
   nao:"Peças prontas, como papelaria, apresentação e site (nível 2).", usa:["site","perfil","proposta","placa"]},
  {id:"arquivos", nome:"Arquivos finais", anim:"arquivos",
   oque:"Tudo exportado e organizado numa pasta, pronto para usar.",
   recebe:"Logo e variações em SVG, PNG e PDF, manual e paleta, por pasta.",
   depois:"Quem fizer o site, o perfil ou uma placa já recebe o arquivo certo.",
   aprova:"Entregues com o manual, na semana 4.",
   nao:"Formatos para peças de nível 2 que ainda não existem.", usa:["site","perfil","placa"]}
];

/*
  O QUE É CADA ENTREGA (painéis "Ver o que é" e versão para imprimir).
  nome = como o cliente entende; tag = etiqueta técnica discreta.
*/
var SERVICOS = {
  refresh:{nome:"Atualizar a marca atual", tag:"Brand refresh",
    faz:"Mantemos o nome, a essência e o logo que as pessoas já reconhecem. Ajustamos traço, proporção, cores e o padrão de uso.",
    recebe:"O logo atual ajustado em todas as versões, mais o que é comum aos dois caminhos: leitura da marca, posicionamento, jeito de falar, cores, fontes, manual e arquivos finais.",
    serve:"Para a Real Polar continuar reconhecível e passar a aparecer igual em tudo.",
    nao:"Logo novo, aplicação em peças (nível 2), impressão e registro no INPI.",
    marco:"Semana 3: vocês aprovam o logo ajustado. Semana 4: aceite do manual.",
    obra:"Uma reforma. A casa continua de pé e reconhecível; ajustamos a planta onde ela não funciona. É essa planta revisada que guia o que vem depois."},
  rebranding:{nome:"Criar uma identidade visual nova", tag:"Redesign de identidade visual",
    faz:"Mantemos o nome e a estratégia definida na fundação. Redesenhamos o sistema visual: logo novo, cores, fontes e elementos.",
    recebe:"3 propostas de logo novo; a escolhida ajustada em todas as versões, mais o que é comum aos dois caminhos.",
    serve:"Quando o visual atual não acompanha o nível da empresa e vale começar o padrão do zero.",
    nao:"Mudança de nome ou de mercado. Por isso não é rebranding: a direção da empresa continua, o que muda é o visual. Também não inclui peças do nível 2, impressão e registro no INPI.",
    marco:"Semana 2: começam as 3 rotas. Semana 3: vocês escolhem uma e aprovam a versão final. Semana 4: aceite do manual.",
    obra:"Um projeto novo no mesmo terreno: a planta é desenhada do zero e guia o que vem depois."},
  leitura:{nome:"Leitura da marca", tag:"Diagnóstico de marca",
    faz:"Olhamos logo, site, redes, fotos e propostas de hoje e comparamos com empresas do setor, a partir de material público e do que vocês enviarem.",
    recebe:"Um resumo curto: o que manter, o que corrigir e o que falta.",
    serve:"Para decidir com base no que existe, sem refazer o que já funciona.",
    nao:"Pesquisa com clientes ou arquitetos e análise de vendas.",
    marco:"Semana 1: vocês aprovam a leitura.",
    obra:"A vistoria do terreno antes de projetar."},
  pos:{nome:"Posicionamento", tag:"Estratégia de marca",
    faz:"Definimos para quem a Real Polar fala primeiro, o que promete e qual prova sustenta cada promessa.",
    recebe:"Um documento curto com público prioritário, promessa e provas.",
    serve:"É a base dos textos do site, da proposta comercial e das redes.",
    nao:"Mudança de mercado ou de serviços, escolha de canais e volume de posts (isso vem depois).",
    marco:"Semana 2: uma reunião de escolha e a aprovação por escrito.",
    obra:"O programa do projeto: para quem a casa é feita."},
  voz:{nome:"Jeito de falar", tag:"Identidade verbal",
    faz:"Definimos o tom e as palavras da marca com arquitetos, clientes e empresas.",
    recebe:"Um guia com palavras que usamos, palavras que evitamos e exemplos prontos.",
    serve:"Para a marca soar igual em qualquer lugar, não importa quem escreva.",
    nao:"Redação do site, de posts ou de campanhas.",
    marco:"Semana 2, aprovado junto com o posicionamento.",
    obra:"O padrão de acabamento, o mesmo em todos os cômodos."},
  logo:{nome:"Logo", tag:"Assinatura visual",
    faz:"Ajustamos o logo atual ou criamos um novo, conforme o caminho escolhido.",
    recebe:"Versões horizontal, vertical, reduzida e em uma cor, em SVG, PNG e PDF.",
    serve:"Para usar certo do cartão ao uniforme e à fachada.",
    nao:"Registro no INPI e fabricação de placas ou fachadas.",
    marco:"Semana 3: vocês aprovam a versão final.",
    obra:"A fachada: o que todo mundo vê primeiro."},
  cores:{nome:"Cores e fontes", tag:"Sistema visual",
    faz:"Definimos a paleta e as fontes oficiais.",
    recebe:"Códigos de cor para tela e impressão (HEX, RGB e CMYK) e as fontes da marca.",
    serve:"Para gráfica, site e redes usarem exatamente o mesmo tom.",
    nao:"Compra de licença de fonte paga, se for o caso (avisamos antes).",
    marco:"Semana 3, aprovado junto com o logo.",
    obra:"A paleta de materiais da obra."},
  manual:{nome:"Manual da marca", tag:"Guia de marca",
    faz:"Reunimos tudo num guia com o uso certo e o errado.",
    recebe:"Um PDF com logo, cores, fontes, jeito de falar e exemplos.",
    serve:"Qualquer fornecedor aplica a marca sem errar. É o que passa para o nível 2.",
    nao:"Peças prontas (papelaria, apresentação, site): são do nível 2.",
    marco:"Semana 4: aceite final da fundação.",
    obra:"A planta com o memorial descritivo: qualquer equipe constrói igual."},
  perfil:{nome:"Perfil, capa e destaques", tag:"Estrutura de canal",
    faz:"Aplicamos a marca na estrutura do Instagram e, se fizer sentido para a Real Polar, do LinkedIn.",
    recebe:"Foto de perfil, capas dos destaques, capa do LinkedIn e a bio escrita.",
    serve:"Quem visita entende em segundos quem é a Real Polar.",
    nao:"Posts, Reels, stories e gestão do perfil (isso é o nível 3).",
    marco:"Depois do manual aprovado. Vocês aprovam antes de subirmos.",
    obra:"A porta de entrada e a placa na frente da casa."},
  papelaria:{nome:"Kit papelaria", tag:"Aplicação de marca",
    faz:"Desenhamos as peças do dia a dia comercial com a marca.",
    recebe:"Arquivos de cartão de visita, papel timbrado, assinatura de e-mail e capa de proposta, para gráfica e uso digital.",
    serve:"Cada contato com cliente já tem a cara da marca.",
    nao:"Impressão e custo de gráfica.",
    marco:"Vocês aprovam os arquivos antes de irem para a gráfica.",
    obra:"Os acabamentos que o cliente toca."},
  apresentacao:{nome:"Apresentação da empresa", tag:"Material comercial",
    faz:"Montamos a apresentação com a marca e o conteúdo que vocês enviarem.",
    recebe:"Slides em arquivo editável e PDF. O número de páginas é combinado no contrato do nível 2.",
    serve:"Reuniões com arquitetos, construtoras e clientes.",
    nao:"Fotos novas de obra (vêm da gravação) e textos técnicos que não forem enviados.",
    marco:"Vocês aprovam a versão final.",
    obra:"O portfólio que o arquiteto abre na mesa com o cliente."},
  obra:{nome:"Kit obra", tag:"Aplicação de marca",
    faz:"Preparamos as artes da marca para o canteiro.",
    recebe:"Artes de uniforme, placa de obra e adesivo de veículo, prontas para o fornecedor de produção.",
    serve:"Cada obra vira vitrine e gera fotos com padrão.",
    nao:"Fabricação, compra de uniformes e placas, e instalação.",
    marco:"Vocês aprovam as artes antes da produção.",
    obra:"A placa e o uniforme no canteiro."},
  site:{nome:"Site", tag:"Site institucional",
    faz:"Desenhamos e publicamos um site de até 5 páginas com a identidade da fundação. As páginas definimos juntos, por exemplo início, serviços, obras, sobre e contato.",
    recebe:"O site no ar, funcionando no celular, com botão ou formulário de contato.",
    serve:"Receber quem chega pelos anúncios, pelo Google e pelos arquitetos. Para isso, precisamos dos textos-base, das fotos e do acesso ao domínio.",
    nao:"Domínio e hospedagem (pagos por fora), redação de textos novos além do posicionamento, loja virtual e integrações avançadas.",
    marco:"Vocês aprovam o layout antes de publicarmos.",
    obra:"A casa pronta, onde o cliente entra."},
  imagens:{nome:"Gravação nas obras", tag:"Captação audiovisual (fornecedor)",
    faz:"Combinamos com vocês as obras e a lista do que gravar. Um fotógrafo ou videomaker terceirizado vai ao local, por diária.",
    recebe:"O material da diária organizado por obra. O que vem tratado ou editado, e em que prazo, depende do fornecedor e fica escrito na cotação, antes da gravação.",
    serve:"Ter obra de verdade no site, na apresentação e nos conteúdos, sem imagem fictícia ou gerada por IA.",
    nao:"Edição de vídeo e tratamento além do combinado, deslocamento fora de São Paulo e autorizações de uso de imagem dos locais e das pessoas, que organizamos antes com vocês.",
    marco:"Depois do manual. Cada gravação é agendada e confirmada por escrito.",
    fluxo:"Autorização da obra → lista do que gravar → diária → seleção e organização → tratamento ou edição, se contratados → acervo para site, materiais e conteúdos.",
    obra:"As fotos da obra de verdade, que provam o trabalho."},
  plan:{nome:"Planejamento do mês", tag:"Planejamento editorial",
    faz:"Montamos a pauta do mês com vocês: obras, serviços e campanhas.",
    recebe:"Um calendário do mês para aprovar.", serve:"Nada sai sem combinado.",
    nao:"Volume de publicações fora do que o plano prevê.", marco:"Começo de cada mês.", obra:"O cronograma da obra do mês."},
  artes:{nome:"Artes", tag:"Criação de peças",
    faz:"Criamos posts e stories no padrão da marca.", recebe:"As peças do mês, conforme a quantidade do plano.",
    serve:"Perfil organizado e reconhecível.", nao:"Quantidade além da definida no contrato do plano.",
    marco:"Vocês aprovam antes de publicar.", obra:"A vitrine arrumada, renovada todo mês."},
  videos:{nome:"Roteiro e edição de vídeo", tag:"Roteiro e edição",
    faz:"Roteirizamos e editamos os vídeos previstos no plano, a partir do material gravado.",
    recebe:"Vídeos curtos prontos para publicar.", serve:"Mostrar o trabalho em movimento.",
    nao:"Gravação nova: é diária de fornecedor, cotada à parte.", marco:"Vocês aprovam antes de publicar.", obra:"O tour pela obra."},
  anuncios:{nome:"Anúncios", tag:"Gestão de mídia paga",
    faz:"Configuramos, testamos e ajustamos as campanhas previstas no plano.", recebe:"Campanhas ativas e o resultado no relatório.",
    serve:"Levar a marca a quem ainda não conhece a Real Polar.", nao:"A verba, que é de vocês e vai direto para a plataforma, e qualquer garantia de contatos ou vendas.",
    marco:"Vocês definem a verba e aprovam os anúncios.", obra:"A placa na avenida que leva gente até a porta."},
  google:{nome:"Perfil da empresa no Google", tag:"Perfil da Empresa no Google",
    faz:"Revisamos (Essencial) ou cuidamos de forma contínua (Presença ampliada) das informações e fotos da ficha.", recebe:"A ficha atualizada.",
    serve:"Quem procura climatização na região encontra a Real Polar.", nao:"Não está no Econômico e não é SEO do site.",
    marco:"Conforme o plano contratado.", obra:"O endereço certo no mapa."},
  relatorio:{nome:"Relatório do mês", tag:"Relatório mensal",
    faz:"Reunimos o que trouxe contato, o que funcionou e o que muda.", recebe:"O relatório e as prioridades do próximo mês.",
    serve:"Decidir com base no que deu resultado.", nao:"Promessa de número de contatos ou de vendas.",
    marco:"Fim de cada mês.", obra:"A medição do mês."}
};

/* CICLO DO NÍVEL 3 (página e impresso) */
var CICLO = [
  {n:"Planejar", sub:"pauta do mês", feito:"Escolhemos tema, objetivo e prioridades do período.", precisa:"Manual da marca, acervo e o relatório do mês anterior.", rp:"Contam o que está acontecendo e aprovam a pauta.", entrega:"Calendário do mês aprovado.", alimenta:"Produzir"},
  {n:"Produzir", sub:"artes e vídeos", feito:"Criamos os materiais com a marca e as imagens disponíveis.", precisa:"Acervo das gravações e a marca.", rp:"Enviam fotos novas ou informações técnicas quando preciso.", entrega:"Peças prontas para revisão.", alimenta:"Revisar"},
  {n:"Revisar", sub:"e aprovar", feito:"Conferimos informação, padrão e ortografia antes de ir ao ar.", precisa:"As peças produzidas.", rp:"Aprovam ou pedem ajustes numa única rodada.", entrega:"Peças aprovadas por escrito.", alimenta:"Publicar"},
  {n:"Publicar", sub:"e anunciar", feito:"Distribuímos nos canais definidos e, quando contratado, anunciamos.", precisa:"Peças aprovadas e a verba definida por vocês.", rp:"Pagam a verba direto à plataforma.", entrega:"Publicações no ar e campanhas ativas.", alimenta:"Medir"},
  {n:"Medir", sub:"contatos", feito:"Observamos contatos, pedidos de orçamento e o que dá para rastrear.", precisa:"Acesso às contas.", rp:"Contam quais contatos viraram conversa ou proposta.", entrega:"Números do mês reunidos.", alimenta:"Ajustar"},
  {n:"Ajustar", sub:"o próximo mês", feito:"Levamos o que aprendemos para o planejamento seguinte.", precisa:"Os números do mês.", rp:"Decidem as prioridades do próximo mês.", entrega:"Relatório e prioridades.", alimenta:"Planejar o próximo mês"}
];
