/* =============================================================================
   TRIDIUM ENGENHARIA — conteúdo
   -----------------------------------------------------------------------------
   Frente com dados oficiais já confirmados pelo cliente.
   Pendências restantes: fotos reais dos cases e números de obra.
   ============================================================================= */

import type { CaseItem } from "@/components/GaleriaCases";

export const engenharia = {
  marca: "Tridium Engenharia",
  posicionamento: "Engenharia, construção, arquitetura e reforma.",

  hero: {
    eyebrow: "Florianópolis · SC",
    titulo: ["Engenharia", "que assume", "a obra inteira."],
    lead: "Projeto, execução e reforma sob uma mesma responsabilidade técnica. Sem repasse de culpa entre projetista e construtor — a Tridium responde pelas duas pontas.",
    /* A capa de tela inteira saiu: quem abre a página vê obra no carrossel,
       não uma foto de prancheta. `/img/engenharia/hero.webp` continua em uso
       como imagem de compartilhamento (site.ts e lib/seo.ts). */
  },

  /* --- Serviços --------------------------------------------------------- */
  servicos: [
    {
      chave: "construcao",
      titulo: "Construção",
      resumo: "Obra nova, do gabarito à entrega.",
      descricao:
        "Execução completa de residências, edifícios e espaços comerciais. Cronograma físico-financeiro fechado antes da primeira concretagem, com medição por etapa.",
      itens: [
        "Residencial unifamiliar e multifamiliar",
        "Comercial e corporativo",
        "Gerenciamento e fiscalização de obra",
        "Regularização e documentação",
      ],
    },
    {
      chave: "reforma",
      titulo: "Reforma",
      resumo: "Intervenção em imóvel ocupado ou vazio.",
      descricao:
        "Reformas estruturais e de acabamento, com avaliação prévia do que pode ser mantido. O diagnóstico vem antes do orçamento — não o contrário.",
      itens: [
        "Reforma estrutural e reforço",
        "Retrofit de fachada e cobertura",
        "Ampliação e mudança de layout",
        /* Entrou quando a demolição de Santo Antônio virou case: o serviço
           aparecia no portfólio e não na lista, e quem procurasse por ele
           não achava. */
        "Demolição e remoção de entulho",
        "Laudo técnico e patologia construtiva",
      ],
    },
    {
      chave: "arquitetura",
      titulo: "Arquitetura & Projetos",
      resumo: "Projeto executivo pensado para ser construído.",
      descricao:
        "Arquitetura, estrutural, elétrico, hidrossanitário e detalhamento executivo. Projetos compatibilizados entre si antes de ir para a obra.",
      itens: [
        "Projeto arquitetônico e executivo",
        "Projetos complementares compatibilizados",
        "Aprovação em prefeitura e corpo de bombeiros",
        "Interiores e detalhamento de marcenaria",
      ],
    },
    {
      chave: "especiais",
      titulo: "Projetos Especiais",
      resumo: "O que não cabe no catálogo.",
      descricao:
        "Estruturas que exigem cálculo e execução fora do padrão: pistas de skate, marquises de grande vão, playgrounds, totens e mobiliário urbano.",
      itens: [
        "Pistas de skate e equipamento esportivo",
        "Marquises e coberturas metálicas",
        "Playgrounds e brinquedotecas",
        "Totens, fachadas e comunicação visual",
      ],
    },
  ],


  /* --- Processo ---------------------------------------------------------
     Aqui a numeração é legítima: é uma sequência real e a ordem importa. */
  processo: [
    {
      passo: "01",
      titulo: "Conversa e visita",
      texto:
        "Entendemos o que você quer construir e vamos até o local. Sem custo e sem compromisso.",
    },
    {
      passo: "02",
      titulo: "Diagnóstico técnico",
      texto:
        "Levantamento do que existe, do que pode ser aproveitado e do que precisa ser refeito. É o que impede surpresa de orçamento no meio da obra.",
    },
    {
      passo: "03",
      titulo: "Projeto e orçamento",
      texto:
        "Projeto compatibilizado e orçamento aberto por etapa, com prazo e escopo definidos por escrito.",
    },
    {
      passo: "04",
      titulo: "Execução acompanhada",
      texto:
        "Obra com responsável técnico presente e medição por etapa concluída. Você acompanha o avanço, não só o resultado.",
    },
    {
      passo: "05",
      titulo: "Entrega e garantia",
      texto:
        "Vistoria final, manual do proprietário e garantia formal sobre os serviços executados.",
    },
  ],

  /* --- Provas / números ------------------------------------------------- */
  /* Os tres confirmados pelo cliente. Havia um quarto, "[N] projetos
     especiais executados", que nunca ganhou numero e mostrava o colchete
     na tela — numero de mentira ao lado de tres verdadeiros estraga os
     tres. Volta quando houver a contagem. */
  numeros: [
    { valor: "10 anos", rotulo: "de atuação em Florianópolis" },
    { valor: "+2.000", rotulo: "obras entregues" },
    { valor: "+100.000 m²", rotulo: "construídos e reformados" },
  ],

  cta: {
    titulo: "Faça seu orçamento sem compromisso.",
    texto:
      "Conte o que você precisa construir ou reformar. Respondemos com um diagnóstico honesto — inclusive quando a resposta é que a obra não vale a pena agora.",
    botao: "Falar no WhatsApp",
  },
} as const;

/* --- Portfólio --------------------------------------------------------
   Cada obra tem as suas fotos, na ordem em que a obra aconteceu. A primeira
   abre o card no portfólio e, quando não há `capa` própria, é também a que
   vai para a capa da página. As demais aparecem pelas setas, dentro do card.
   Três ou quatro funcionam bem; acima disso o contador vira ruído.

   TODAS AS OBRAS AQUI SÃO REAIS, com registro fotográfico da Tridium. Havia
   quatro de demonstração — skatepark, marquise, playground e totens — com
   imagem de banco e o selo de foto provisória; saíram quando as reais
   chegaram, porque passaram a ocupar espaço mostrando o que não é da casa.

   Obra nova entra com foto própria. Enquanto a foto não existir, `fotos: []`
   e `descricaoFoto` com a pauta do que precisa ser fotografado: o card mostra
   um painel dizendo o que falta, em vez de uma imagem emprestada.

   Se alguma precisar mesmo de imagem de banco, `provisoria: true` acende o
   selo por cima — é o que impede uma foto genérica de passar despercebida na
   revisão e ir ao ar como se fosse o projeto.

   O array está fora do objeto `engenharia` de propósito: com `as const`, o
   TypeScript cria um tipo literal por obra e as que não usam todos os campos
   opcionais deixam de encaixar em CaseItem. */
export const cases: CaseItem[] = [
  /* --- Floripa Shopping ---------------------------------------------
     ÚNICA OBRA COM REGISTRO FOTOGRÁFICO REAL ATÉ AQUI, e por isso abre o
     portfólio e a capa da página: é o case que o visitante de Florianópolis
     reconhece de imediato.

     O texto abaixo foi escrito a partir do que as fotos mostram e do que o
     cliente informou (reforma da praça de alimentação e pintura do teto).
     [A CONFIRMAR] com o cliente antes de considerar fechado: o ano, a área
     intervinda, se a obra correu com o shopping em operação (e, nesse caso,
     o regime de trabalho noturno) e o nome do contratante. */
  {
    chave: "floripa-shopping",
    nome: "Floripa Shopping",
    categoria: "Reforma",
    tipo: "Retrofit geral, em operação",
    local: "Florianópolis, SC",
    destaque: true,
    resumo:
      "Dez anos de obra no mesmo shopping em funcionamento: o retrofit geral da parte interna, feito de madrugada.",
    descricao:
      "Forro, piso, pilares, halls de elevador, praça de alimentação, seis mesaninos e a demolição das paredes que viraram a fachada de vidro. Tudo de madrugada, com o shopping abrindo no dia seguinte como se nada tivesse acontecido.",
    escopo: [
      "Retrofit de shopping",
      "Trabalho noturno",
      "Alpinismo industrial",
      "Praça de alimentação",
      "Obra em prédio em operação",
    ],
    fotos: [
      {
        src: "/img/engenharia/obra-floripa-shopping.webp",
        alt: "Fachada do Floripa Shopping vista do alto, com os morros ao fundo",
      },
      {
        src: "/img/engenharia/obra-floripa-shopping-02.webp",
        alt: "Praça de alimentação reformada: piso claro, mobiliário novo e iluminação linear no forro",
        posicao: "center 62%",
      },
      {
        src: "/img/engenharia/obra-floripa-shopping-03.webp",
        alt: "Estrutura metálica da cobertura repintada, vista de baixo",
        posicao: "center 40%",
      },
    ],
    /* A PÁGINA PRÓPRIA, reescrita a partir do DESCRITIVO DO CLIENTE —
       a transcrição de uma caminhada pelo shopping, contando obra por obra
       o que a casa fez ali em dez anos.

       ANTES DELE esta página descrevia MÉTODO: como se trabalha num prédio
       em operação, o que a norma exige em altura. Era honesto e era pouco,
       porque método qualquer concorrente também escreve. O que não se
       inventa é o que está aqui agora: 2019, a demolição das paredes de
       alvenaria à noite com alpinista e andaime, os seis mesaninos, as seis
       claraboias serradas, o porcelanato de 2,70 m da praça, a placa com o
       nome do shopping.

       A FACULDADE JÁ TEM NOME. A transcrição trazia "univante"/"unha van",
       e a pasta de fotos do cliente diz "Faculdade Uniavan". Duas linhas
       independentes batem: a Rede Avantis (UNIAVAN) anunciou em 2018 o
       campus no Floripa Shopping, no piso L1, e o parecer CNE/CES 108/2024
       credencia o campus fora de sede da UNIAVAN em Florianópolis na
       Rodovia José Carlos Daux, 3.116 — o endereço do shopping. Com isso o
       nome entrou na página.

       O QUE CONTINUA [A CONFIRMAR] é o órgão público de fiscalização com
       2.000 m², que a transcrição deu como "serra"/"cerco"/"cerpo".
       Metragem e atividade estão ditas com clareza; o nome, não, e nome
       errado numa página pública é pior do que nome nenhum.

       ⚠ NOMES DE TERCEIROS. A página cita Voss Engenharia, UNIAVAN,
       Centauro, Riachuelo, C&A e a unidade de passaportes da Polícia
       Federal porque o cliente pediu e disse ter a documentação arquivada.
       Vale um aviso à Voss antes de publicar: a obra foi tocada como
       parceira dela, e quem administrou costuma querer saber que o nome
       vai ao ar. */
    pagina: {
      chamada:
        "Dez anos de obra dentro do mesmo shopping em funcionamento: o retrofit geral da parte interna, feito de madrugada, entregue limpo antes de cada abertura — e sem um acidente em obra desse porte.",
      ficha: [
        { rotulo: "Tipo de obra", valor: "Retrofit e reforma geral" },
        { rotulo: "Local", valor: "Florianópolis, SC" },
        { rotulo: "Período", valor: "Dez anos de obras contínuas" },
        { rotulo: "Regime", valor: "Trabalho noturno, shopping em operação" },
        { rotulo: "Administração da obra", valor: "Voss Engenharia" },
        { rotulo: "Execução e mão de obra", valor: "Tridium Engenharia" },
        { rotulo: "Mesaninos construídos", valor: "Seis" },
        { rotulo: "Histórico de acidentes", valor: "Nenhum em dez anos" },
      ],
      numeros: [
        { valor: "10", rotulo: "anos de obras no mesmo shopping" },
        { valor: "6", rotulo: "mesaninos construídos" },
        { valor: "6", rotulo: "claraboias retiradas" },
        { valor: "0", rotulo: "acidentes em dez anos" },
      ],
      /* AS FRENTES, em grade visual, cada uma com até seis fotos reais.

         A PRIMEIRA FOTO DE CADA FRENTE É A QUE APARECE NA GRADE, e por isso
         é a mais legível — quase sempre a obra pronta. As de processo vêm
         atrás, ao folhear: quem administra shopping reconhece o serviço pela
         foto do meio da obra, não pela do dia da entrega.

         AS FOTOS VIERAM DO ARQUIVO DA CASA e passaram só por redução de
         tamanho e correção de exposição medida — nenhuma montagem, nenhum
         corte que mude o que está na cena. Muitas são de celular em obra
         noturna, e vinham escuras demais para ler.

         SÓ ENTRA FRENTE COM FOTO. Três serviços reais — as seis
         claraboias, o retrofit de forro, piso e pilares, e a decoração de
         Natal — não têm registro no arquivo. Ficavam aqui como painel de
         pendente, e três buracos verdes numa grade de fotos faziam a
         página parecer inacabada justamente para quem ela quer convencer.
         O que eles contam está preservado na seção "O que as fotos não
         pegaram", logo abaixo da grade: o fato continua na página, só
         deixou de ocupar espaço de imagem que não existe.

         Se as fotos aparecerem, voltam a ser frentes. */
      frentes: [
        {
          titulo: "Fachada de vidro",
          quando: "2019",
          texto:
            "O que hoje é vidro era parede de alvenaria com reboco e pilares. A Tridium demoliu à noite, mantendo apenas o estrutural, e preparou os pilares e as cantoneiras para a empresa especializada instalar os vidros. Sem danificar nada do shopping em operação.",
          fotos: [
            {
              src: "/img/engenharia/obra-floripa-shopping.webp",
              alt: "Fachada envidraçada do Floripa Shopping vista do alto",
            },
            {
              src: "/img/engenharia/floripa/fachada-vidro-01.webp",
              alt: "Pano de vidro azulado da fachada visto de baixo, com as cantoneiras e a estrutura aparentes",
            },
          ],
        },
        {
          titulo: "Praça de alimentação",
          texto:
            "Refeita por inteiro. Porcelanato de 2,70 m, cantoneiras de acabamento, juntas de dilatação executadas à vista e frisos marcando a junção entre pisos. Todas as mesas e cadeiras montadas pela equipe da casa.",
          fotos: [
            {
              src: "/img/engenharia/obra-floripa-shopping-02.webp",
              alt: "Praça de alimentação reformada: piso claro, mobiliário novo e iluminação linear no forro",
              posicao: "center 62%",
            },
          ],
        },
        {
          titulo: "Seis mesaninos",
          texto:
            "Em seis pontos havia vãos abertos com guarda-corpo, olhando para o piso de baixo. Guarda-corpo removido, malha e laje concretadas em cima, fechamento em gesso por baixo e iluminação trocada — área comercial nova sem ampliar o prédio. Nas fotos a mesma área em três tempos: a concretagem de madrugada, o piso assentado e, depois, loja e café funcionando onde antes era vão.",
          /*  ORDEM DAS FOTOS: OBRA PRIMEIRO, RESULTADO DEPOIS.
           *
           *  As seis fotos estavam na ordem do arquivo, e as duas que provam
           *  o serviço (a concretagem e o piso recém-assentado) caíam nas
           *  posições 5 e 6, atrás de quatro fotos de sofá. Quem abria o
           *  card via uma loja de móveis e não entendia o que a casa fez
           *  ali — foi exatamente o que o cliente apontou ao revisar.
           *
           *  Agora abre com a malha e o concreto sobre o vão, passa pelo
           *  deck pronto e só então mostra o espaço ocupado. O resultado
           *  só vale alguma coisa depois que se vê o vão que ele cobriu.
           */
          fotos: [
            {
              src: "/img/engenharia/floripa/mesaninos-05.webp",
              alt: "Malha de aço estendida sobre o vão e a laje sendo concretada de madrugada, com a escada rolante na beirada",
            },
            {
              src: "/img/engenharia/floripa/mesaninos-04.webp",
              alt: "A laje pronta com o piso de madeira assentado, e o guarda-corpo antigo desmontado e empilhado ao lado",
            },
            {
              src: "/img/engenharia/floripa/mesaninos-02.webp",
              alt: "Café e área de estar funcionando sobre o piso novo, junto ao vão central",
            },
            {
              src: "/img/engenharia/floripa/mesaninos-01.webp",
              alt: "Loja de móveis ocupando a área ganha, com a claraboia e as escadas rolantes ao fundo",
            },
            {
              src: "/img/engenharia/floripa/mesaninos-06.webp",
              alt: "A mesma área vista de frente, com o mobiliário de loja até o limite do guarda-corpo de vidro",
            },
            {
              src: "/img/engenharia/floripa/mesaninos-03.webp",
              alt: "Outro ângulo da área em uso, com o guarda-corpo de vidro no limite da laje",
            },
          ],
        },
        {
          titulo: "Passarela sobre o vão",
          texto:
            "Ligação construída por cima do vão central, no mesmo princípio dos mesaninos: estrutura, malha e laje executadas à noite, forro fechado por baixo e piso assentado — com o shopping abrindo no dia seguinte sobre a área de obra.",
          fotos: [
            {
              src: "/img/engenharia/floripa/passarela-01.webp",
              alt: "Passarela pronta: forro branco novo com luminárias embutidas",
            },
            {
              src: "/img/engenharia/floripa/passarela-02.webp",
              alt: "Vão central do shopping com o piso polido e o guarda-corpo novo",
            },
            {
              src: "/img/engenharia/floripa/passarela-03.webp",
              alt: "Estrutura do forro sendo montada sobre a área de lojas, com plataforma elevatória",
            },
            {
              src: "/img/engenharia/floripa/passarela-04.webp",
              alt: "Plataforma da passarela em construção, avançando sobre o vão",
            },
            {
              src: "/img/engenharia/floripa/passarela-05.webp",
              alt: "Malha de aço montada e concreto sendo espalhado no piso da passarela",
            },
          ],
        },
        {
          titulo: "Corte de concreto e demolição de piso",
          texto:
            "Serra de piso, marreta e rompedor, de madrugada, com o entulho retirado antes da abertura. Corte de concreto é o serviço mais barulhento e mais sujo da obra — é por isso que ele acontece quando não há ninguém no shopping.",
          fotos: [
            {
              src: "/img/engenharia/floripa/corte-de-piso-01.webp",
              alt: "Operador conduzindo a serra de piso, com as placas de concreto já cortadas empilhadas ao lado",
            },
            {
              src: "/img/engenharia/floripa/corte-de-piso-02.webp",
              alt: "Duas serras de piso trabalhando ao mesmo tempo, com a poeira do corte no ar",
            },
            {
              src: "/img/engenharia/floripa/corte-de-piso-03.webp",
              alt: "Equipe lavando e cortando a laje junto à abertura da fachada",
            },
            {
              src: "/img/engenharia/floripa/corte-de-piso-04.webp",
              alt: "Vista ampla da frente de corte, com vários operadores e a laje já aberta",
            },
            {
              src: "/img/engenharia/floripa/corte-de-piso-05.webp",
              alt: "Operador recolhendo o material cortado junto ao pilar",
            },
            {
              src: "/img/engenharia/floripa/corte-de-piso-06.webp",
              alt: "Rompimento da laje com marreta, depois do corte da serra",
            },
          ],
        },
        {
          titulo: "Escadarias dos novos andares",
          texto:
            "Caixas de escada dos andares novos: fechamento de vigas e pilares, forro e paredes em placa de gesso rosa — a placa RF, resistente ao fogo, que a caixa de escada exige — seguidos de textura e pintura.",
          fotos: [
            {
              src: "/img/engenharia/floripa/escadarias-01.webp",
              alt: "Caixa de escada com o forro em placa de gesso rosa executado e o corrimão instalado",
            },
            {
              src: "/img/engenharia/floripa/escadarias-02.webp",
              alt: "Escada vista de cima, com as paredes já acabadas e o forro em placa rosa",
            },
            {
              src: "/img/engenharia/floripa/escadarias-03.webp",
              alt: "Três operadores erguendo uma placa de gesso até o teto da escada",
            },
            {
              src: "/img/engenharia/floripa/escadarias-04.webp",
              alt: "Operador fixando a placa de gesso rosa na laje metálica, sobre cavalete",
            },
            {
              src: "/img/engenharia/floripa/escadarias-05.webp",
              alt: "Paredes da caixa de escada com a primeira demão, antes da textura",
            },
            {
              src: "/img/engenharia/floripa/escadarias-06.webp",
              alt: "Vãos de passagem enquadrados e paredes acabadas no andar novo",
            },
          ],
        },
        {
          titulo: "Halls de elevador",
          texto:
            "Todos os halls de elevador do shopping foram executados pela casa: gesso, textura, pintura e o porcelanato das paredes e do piso, com o friso escuro marcando o caminho até a porta.",
          fotos: [
            {
              src: "/img/engenharia/floripa/halls-elevador-01.webp",
              alt: "Hall de elevador pronto, com as portas metálicas e o friso escuro no piso",
            },
            {
              src: "/img/engenharia/floripa/halls-elevador-02.webp",
              alt: "Corredor de acesso ao hall, com o piso e a pintura novos",
            },
            {
              src: "/img/engenharia/floripa/halls-elevador-03.webp",
              alt: "Porta de elevador e parede acabada em textura clara",
            },
            {
              src: "/img/engenharia/floripa/halls-elevador-04.webp",
              alt: "Canto do hall com o forro e a iluminação embutida executados",
            },
          ],
        },
        {
          titulo: "Docas: paredes e teto em gesso",
          texto:
            "A área de carga e descarga, que é a porta de serviço do shopping e trabalha o dia inteiro. Paredes e teto em gesso, posto de controle envidraçado, pintura e faixas de proteção nas quinas.",
          fotos: [
            {
              src: "/img/engenharia/floripa/docas-01.webp",
              alt: "Docas prontas, com o posto de controle envidraçado e as paredes pintadas",
            },
            {
              src: "/img/engenharia/floripa/docas-02.webp",
              alt: "Posto de controle das docas em operação, com o piso novo",
            },
            {
              src: "/img/engenharia/floripa/docas-03.webp",
              alt: "A mesma área durante a obra, com escada, cones e o balcão ainda sem acabamento",
            },
          ],
        },
        {
          titulo: "Refeitório dos lojistas",
          texto:
            "O espaço de descanso de quem trabalha nas lojas, refeito por inteiro: piso, forro, iluminação, pintura, a copa com bancada e pia e a marcenaria das mesas e bancos.",
          fotos: [
            {
              src: "/img/engenharia/floripa/refeitorio-lojistas-01.webp",
              alt: "Refeitório pronto, com mesas, bancos altos e jardineiras",
            },
            {
              src: "/img/engenharia/floripa/refeitorio-lojistas-02.webp",
              alt: "Copa do refeitório, com bancada, pia e ar-condicionado instalados",
            },
            {
              src: "/img/engenharia/floripa/refeitorio-lojistas-03.webp",
              alt: "Parede de destaque em cinza, com os quadros já montados e a escada do último retoque",
            },
            {
              src: "/img/engenharia/floripa/refeitorio-lojistas-04.webp",
              alt: "Mesas e banquetas sobre o porcelanato novo do refeitório",
            },
            {
              src: "/img/engenharia/floripa/refeitorio-lojistas-05.webp",
              alt: "O salão ainda vazio, depois do piso, do forro e da iluminação",
            },
            {
              src: "/img/engenharia/floripa/refeitorio-lojistas-06.webp",
              alt: "Canto do salão acabado, com a pintura branca e as luminárias embutidas",
            },
          ],
        },
        {
          titulo: "Administração e escritórios",
          texto:
            "A área administrativa do shopping: autonivelante no contrapiso, piso vinílico, divisórias, pintura e as salas de reunião. Obra em andar que continua trabalhando — feita por partes, sala a sala.",
          fotos: [
            {
              src: "/img/engenharia/floripa/administracao-01.webp",
              alt: "Corredor da administração com o piso vinílico assentado",
            },
            {
              src: "/img/engenharia/floripa/administracao-02.webp",
              alt: "Área administrativa durante o acabamento, com a parede ainda em massa",
            },
            {
              src: "/img/engenharia/floripa/administracao-03.webp",
              alt: "Operador assentando as réguas do piso vinílico",
            },
            {
              src: "/img/engenharia/floripa/administracao-04.webp",
              alt: "Autonivelante aplicado no corredor, ainda fresco",
            },
            {
              src: "/img/engenharia/floripa/administracao-05.webp",
              alt: "Sala de reunião pronta, com mesas, cadeiras e as janelas em fita",
            },
            {
              src: "/img/engenharia/floripa/administracao-06.webp",
              alt: "A mesma sala de reunião pelo outro ângulo, com o piso escuro",
            },
          ],
        },
        {
          titulo: "Cobertura e estrutura metálica",
          texto:
            "Tratamento e pintura da estrutura metálica do vão livre, em altura, sobre a área que horas depois recebe público. Pintura em aço é proteção, não acabamento: é ela que separa a estrutura da umidade.",
          fotos: [
            {
              src: "/img/engenharia/obra-floripa-shopping-03.webp",
              alt: "Estrutura metálica da cobertura repintada, vista de baixo",
              posicao: "center 40%",
            },
          ],
        },
        {
          titulo: "Marquise da entrada",
          texto:
            "Fechamento e impermeabilização da marquise envidraçada da entrada. Serviço em altura sobre a porta do shopping, com a manta aplicada por cima e o acabamento fechado por baixo.",
          fotos: [
            {
              src: "/img/engenharia/floripa/marquise-01.webp",
              alt: "Dois operadores instalando a placa de fechamento sob a marquise de vidro",
            },
            {
              src: "/img/engenharia/floripa/marquise-02.webp",
              alt: "Operador subindo a escada junto à fachada envidraçada da entrada",
            },
            {
              src: "/img/engenharia/floripa/marquise-03.webp",
              alt: "Manta de impermeabilização aplicada sobre a marquise",
            },
          ],
        },
        {
          titulo: "Trabalho em altura e alpinismo industrial",
          texto:
            "Demolição, recuperação e pintura por acesso por corda e andaime, sobre área de público, no regime que a NR-35 exige — ancoragem definida com responsabilidade técnica, proteção da área abaixo e plano de resgate anterior ao início.",
          fotos: [
            {
              src: "/img/engenharia/floripa/trabalho-em-altura-01.webp",
              alt: "Operador em rapel descendo dentro do shopping, sobre o vão",
            },
            {
              src: "/img/engenharia/floripa/trabalho-em-altura-02.webp",
              alt: "Operador em cadeirinha trabalhando na parede interna, em altura",
            },
            {
              src: "/img/engenharia/floripa/trabalho-em-altura-03.webp",
              alt: "Acesso por corda na fachada externa, com o operador junto às janelas",
            },
            {
              src: "/img/engenharia/floripa/trabalho-em-altura-04.webp",
              alt: "Operador equipado com cinto, capacete e cordas, suspenso na fachada",
            },
            {
              src: "/img/engenharia/floripa/trabalho-em-altura-05.webp",
              alt: "Dois operadores em rapel na parede externa, com o morro ao fundo",
            },
            {
              src: "/img/engenharia/floripa/trabalho-em-altura-06.webp",
              alt: "Operador em corda dentro do pavimento em obra, junto às aberturas",
            },
          ],
        },
        {
          titulo: "Recuperação das paredes externas",
          texto:
            "Recuperação de reboco e pintura das paredes externas do shopping, com plataforma articulada onde há espaço para a máquina e acesso por corda onde não há. A foto do reboco picotado é o estado em que a parede estava.",
          fotos: [
            {
              src: "/img/engenharia/floripa/paredes-externas-01.webp",
              alt: "Parede externa com o reboco solto já removido, e a plataforma articulada posicionada",
            },
            {
              src: "/img/engenharia/floripa/paredes-externas-02.webp",
              alt: "Operador na cesta da plataforma recuperando o reboco em altura",
            },
            {
              src: "/img/engenharia/floripa/paredes-externas-03.webp",
              alt: "A mesma parede com a recuperação adiantada e a superfície uniforme",
            },
            {
              src: "/img/engenharia/floripa/paredes-externas-04.webp",
              alt: "Acesso por corda na empena alta, ao lado do painel colorido",
            },
            {
              src: "/img/engenharia/floripa/paredes-externas-05.webp",
              alt: "Plataforma articulada alcançando o painel alto da parede externa",
            },
            {
              src: "/img/engenharia/floripa/paredes-externas-06.webp",
              alt: "Operador em corda pintando a faixa alta da parede externa",
            },
          ],
        },
        {
          titulo: "Pintura e deck da L3",
          texto:
            "O último pavimento: pintura das paredes e das vigas em altura, tratamento da cobertura metálica e o deck de convivência entregue com os bancos, as mesas e as jardineiras montados.",
          fotos: [
            {
              src: "/img/engenharia/floripa/pintura-l3-01.webp",
              alt: "Deck da L3 pronto, com mesas de madeira, bancos e jardineiras",
            },
            {
              src: "/img/engenharia/floripa/pintura-l3-02.webp",
              alt: "Operador em corda pintando a viga alta, com o telhado metálico abaixo",
            },
            {
              src: "/img/engenharia/floripa/pintura-l3-03.webp",
              alt: "Vista da cobertura metálica e do andaime montado junto à fachada",
            },
            {
              src: "/img/engenharia/floripa/pintura-l3-04.webp",
              alt: "Dois operadores em corda na parede externa da L3",
            },
            {
              src: "/img/engenharia/floripa/pintura-l3-05.webp",
              alt: "Fachada externa do pavimento, vista da área de serviço",
            },
            {
              src: "/img/engenharia/floripa/pintura-l3-06.webp",
              alt: "Interior da L3 em obra, com a laje metálica aparente",
            },
          ],
        },
        {
          titulo: "A placa do shopping",
          texto:
            "A placa com o nome do Floripa Shopping, na frente do empreendimento, foi executada pela Tridium — painéis e letreiro instalados por plataforma articulada, sobre a via de acesso em funcionamento.",
          fotos: [
            {
              src: "/img/engenharia/floripa/placa-do-shopping-01.webp",
              alt: "Fachada do Floripa Shopping com o logotipo e o letreiro instalados",
            },
            {
              src: "/img/engenharia/floripa/placa-do-shopping-02.webp",
              alt: "Plataforma articulada junto à fachada, com o logotipo já no lugar",
            },
            {
              src: "/img/engenharia/floripa/placa-do-shopping-03.webp",
              alt: "Duas plataformas trabalhando nos painéis da fachada, com a via isolada por cones",
            },
            {
              src: "/img/engenharia/floripa/placa-do-shopping-04.webp",
              alt: "Operador na cesta instalando o painel da fachada",
            },
            {
              src: "/img/engenharia/floripa/placa-do-shopping-05.webp",
              alt: "Painéis sendo posicionados na fachada envidraçada",
            },
          ],
        },
        {
          titulo: "Vaga de carro elétrico",
          texto:
            "Do piso intertravado antigo ao posto de recarga pronto: demolição, nova laje, pintura epóxi verde, demarcação e sinalização. Uma frente curta que mostra a sequência inteira em fotos.",
          fotos: [
            {
              src: "/img/engenharia/floripa/vaga-carro-eletrico-01.webp",
              alt: "Vaga de recarga pronta, com piso epóxi verde, faixas amarelas e sinalização",
            },
            {
              src: "/img/engenharia/floripa/vaga-carro-eletrico-02.webp",
              alt: "Piso intertravado removido e o entulho amontoado, no início da frente",
            },
            {
              src: "/img/engenharia/floripa/vaga-carro-eletrico-03.webp",
              alt: "Área isolada e limpa, com a base preparada para a nova laje",
            },
            {
              src: "/img/engenharia/floripa/vaga-carro-eletrico-04.webp",
              alt: "Operador sarrafeando o concreto fresco da nova laje",
            },
            {
              src: "/img/engenharia/floripa/vaga-carro-eletrico-05.webp",
              alt: "Aplicação do fundo antes da pintura epóxi, com a área protegida",
            },
            {
              src: "/img/engenharia/floripa/vaga-carro-eletrico-06.webp",
              alt: "Montagem da estrutura e da sinalização do ponto de recarga",
            },
          ],
        },
        {
          titulo: "Estacionamento: muretas, pintura e demarcação",
          texto:
            "Construção e demolição de muretas, pintura de pilares e paredes, faixas de proteção e demarcação do piso. É o serviço que mais se repete num shopping, porque o estacionamento desgasta rápido e é a primeira coisa que o cliente vê.",
          fotos: [
            {
              src: "/img/engenharia/floripa/estacionamento-01.webp",
              alt: "Vaga pronta, com a seta amarela, os pilares pintados e a mureta acabada",
            },
            {
              src: "/img/engenharia/floripa/estacionamento-02.webp",
              alt: "Mureta nova em bloco construída junto à cancela",
            },
            {
              src: "/img/engenharia/floripa/estacionamento-03.webp",
              alt: "Parede e pilar recém-pintados, com o material do serviço ainda no local",
            },
            {
              src: "/img/engenharia/floripa/estacionamento-04.webp",
              alt: "Operador pintando o meio-fio ao lado do passeio intertravado",
            },
            {
              src: "/img/engenharia/floripa/estacionamento-05.webp",
              alt: "Mureta de proteção com as faixas amarela e preta, junto ao vidro da academia",
            },
            {
              src: "/img/engenharia/floripa/estacionamento-06.webp",
              alt: "Operador aplicando a tinta amarela no meio-fio do estacionamento",
            },
          ],
        },
        {
          titulo: "Elevador de carga",
          texto:
            "Obra no poço e no patamar do elevador de carga, com a demarcação de segurança no piso. Equipamento de serviço que o shopping usa todos os dias, liberado de volta à operação a cada etapa.",
          fotos: [
            {
              src: "/img/engenharia/floripa/elevador-de-carga-01.webp",
              alt: "Operador trabalhando no patamar do elevador de carga, com o portão amarelo aberto",
            },
            {
              src: "/img/engenharia/floripa/elevador-de-carga-02.webp",
              alt: "Demarcação amarela concluída no piso em frente ao elevador",
            },
          ],
        },
        {
          titulo: "Faculdade dentro do shopping",
          quando: "2018",
          texto:
            "Quatro mil metros quadrados construídos do zero para o campus da UNIAVAN — Rede Avantis —, a primeira instituição de ensino superior de Florianópolis a funcionar dentro de um shopping. Salas, laboratórios, divisórias de vidro, forro, pisos e toda a infraestrutura, no mesmo regime noturno das demais obras.",
          fotos: [
            {
              src: "/img/engenharia/floripa/faculdade-01.webp",
              alt: "Laboratório pronto, com bancadas pretas, banquetas e tela de projeção",
            },
            {
              src: "/img/engenharia/floripa/faculdade-02.webp",
              alt: "Sala de aula entregue, com piso em hexágonos verdes e mobiliário colorido",
            },
            {
              src: "/img/engenharia/floripa/faculdade-03.webp",
              alt: "Sala com divisórias de vidro instaladas, na montagem final",
            },
            {
              src: "/img/engenharia/floripa/faculdade-04.webp",
              alt: "Circulação interna do campus, com as portas de vidro e as divisórias novas",
            },
            {
              src: "/img/engenharia/floripa/faculdade-05.webp",
              alt: "Ambiente acabado e ainda vazio, com piso claro e teto técnico aparente",
            },
          ],
        },
        {
          titulo: "Posto de passaportes da Polícia Federal",
          texto:
            "Todo o interior do posto de emissão de passaportes — guichês, divisórias, forro, iluminação, piso e pintura. Exceto o ACM e as letras da fachada, o que se vê ali foi executado pela casa.",
          fotos: [
            {
              src: "/img/engenharia/floripa/policia-federal-01.webp",
              alt: "Fachada do posto de emissão de passaportes, com o letreiro e a entrada de vidro",
            },
            {
              src: "/img/engenharia/floripa/policia-federal-02.webp",
              alt: "Linha de guichês de atendimento pronta, com as divisórias e o piso novos",
            },
            {
              src: "/img/engenharia/floripa/policia-federal-03.webp",
              alt: "Guichês vistos de dentro, com os postos de atendimento numerados",
            },
            {
              src: "/img/engenharia/floripa/policia-federal-04.webp",
              alt: "Área interna de trabalho, com bancadas corridas e equipamentos instalados",
            },
            {
              src: "/img/engenharia/floripa/policia-federal-05.webp",
              alt: "A mesma área durante a obra, com o mobiliário protegido por lona e a equipe trabalhando",
            },
          ],
        },
        {
          titulo: "Academia",
          texto:
            "Da laje nua à academia funcionando: alvenaria, forro, instalações, piso e pintura, entregue pronta para a montagem dos equipamentos. As quatro fotos são a mesma área em quatro momentos.",
          fotos: [
            {
              src: "/img/engenharia/floripa/academia-01.webp",
              alt: "Academia em funcionamento, com os equipamentos montados sobre o piso novo",
            },
            {
              src: "/img/engenharia/floripa/academia-02.webp",
              alt: "Sala pronta e ainda vazia, com espelhos e o vidro para o estacionamento",
            },
            {
              src: "/img/engenharia/floripa/academia-03.webp",
              alt: "Salão com o piso assentado e os últimos materiais no chão",
            },
            {
              src: "/img/engenharia/floripa/academia-04.webp",
              alt: "O mesmo espaço no começo: laje nua, andaime e tambor de material",
            },
          ],
        },
        {
          titulo: "Pista de skate",
          texto:
            "Pista de skate coberta construída dentro do empreendimento: estrutura e revestimento das rampas, tratamento acústico do forro, bancada, pintura e o piso de madeira sobre as curvas.",
          fotos: [
            {
              src: "/img/engenharia/floripa/pista-de-skate-01.webp",
              alt: "Pista pronta, com as rampas coloridas e o forro acústico instalado",
            },
            {
              src: "/img/engenharia/floripa/pista-de-skate-02.webp",
              alt: "Espaço em obra, com a madeira das rampas separada no chão",
            },
            {
              src: "/img/engenharia/floripa/pista-de-skate-03.webp",
              alt: "Operadores pintando o grafismo azul na parede, sobre andaime",
            },
            {
              src: "/img/engenharia/floripa/pista-de-skate-04.webp",
              alt: "Bancada em construção ao lado da pista, com as paredes já pintadas",
            },
            {
              src: "/img/engenharia/floripa/pista-de-skate-05.webp",
              alt: "Assentamento do piso de madeira sobre a estrutura da rampa",
            },
          ],
        },
        {
          titulo: "Lojas e espaços entregues",
          texto:
            "Uma cafeteria, uma papelaria, a área de entrada do cinema e intervenções em boa parte das lojas do shopping, entre elas Centauro, Riachuelo e C&A. Loja é obra de prazo curto: entra depois que o shopping fecha e devolve o ponto pronto.",
          fotos: [
            {
              src: "/img/engenharia/floripa/lojas-01.webp",
              alt: "Cafeteria pronta, com forro de madeira, balcões e jardineiras",
            },
            {
              src: "/img/engenharia/floripa/lojas-02.webp",
              alt: "A mesma cafeteria pelo outro ângulo, com a iluminação já instalada",
            },
            {
              src: "/img/engenharia/floripa/lojas-03.webp",
              alt: "Loja entregue, com piso e revestimento claros assentados",
            },
            {
              src: "/img/engenharia/floripa/lojas-04.webp",
              alt: "A mesma loja durante a troca de piso, com o contrapiso preparado",
            },
            {
              src: "/img/engenharia/floripa/lojas-05.webp",
              alt: "Hall de entrada do cinema pronto, com o piso polido e a sinalização",
            },
            {
              src: "/img/engenharia/floripa/lojas-06.webp",
              alt: "Pintura do hall do cinema em andamento, com o mobiliário protegido",
            },
          ],
        },
      ],
      /* OS VÍDEOS CURTOS. A seção já existe na página; faltam os links.
         Cada vaga vira vídeo assim que entrar aqui uma linha com o id — o
         trecho depois de `/shorts/` ou de `?v=` na URL do YouTube:

             { id: "AbC123xyz", titulo: "Corte de piso de madrugada",
               legenda: "Corte de concreto" },

         GUARDE O ID, NÃO A URL. Dele saem o player, a capa e o link, e URL
         copiada do celular vem com `?si=...` de rastreamento grudado.

         É YOUTUBE E NÃO INSTAGRAM por três motivos práticos: o Instagram
         barra quem não está logado, e boa parte deste público abre o link
         no computador do trabalho; o embed de Reel em site de terceiro é
         restrito, então o vídeo não tocaria aqui dentro e o visitante seria
         jogado num feed de concorrentes; e a miniatura do Instagram vem de
         CDN com link que expira, enquanto a do YouTube é permanente. */
      videos: {
        titulo: "A obra em vídeo",
        chamada:
          "Vinte segundos de serviço acontecendo dizem o que uma foto parada não diz. Toque para assistir sem sair da página.",
        vagas: 10,
        /* TÍTULO DO CARD ≠ TÍTULO DO YOUTUBE. Lá o título é longo porque
           disputa atenção em feed e serve de busca. Aqui o card tem 14rem,
           e "Transformação da Praça de Alimentação do Floripa Shopping |
           Obra Finalizada" ocuparia cinco linhas debaixo da capa. O que
           está escrito é o mesmo, encurtado — nada que o vídeo não diga. */
        lista: [
          {
            id: "EbyUjsna7Pw",
            titulo: "A praça de alimentação pronta",
            legenda: "Obra finalizada",
          },
          {
            id: "nWUmI_SK4-0",
            titulo: "Pintura, revestimentos e acabamentos",
            legenda: "Retrofit interno",
          },
          {
            id: "1uBNuDA3jQo",
            titulo: "Pintura técnica em shopping",
            legenda: "Conforto visual",
          },
          {
            id: "MTKmRExA5sQ",
            titulo: "Muito além da estética",
            legenda: "Engenharia e acabamento",
          },
          {
            id: "LXxNqbIJOGU",
            titulo: "Concretagem no Floripa Shopping",
            legenda: "Engenharia na prática",
          },
          {
            id: "u80sSpa929o",
            titulo: "Reforma e ampliação da Smart Fit",
            legenda: "Obra em andamento",
          },
          {
            id: "hkxEdSCHfJY",
            titulo: "Reforma com o shopping aberto",
            legenda: "Sem parar a operação",
          },
          {
            id: "OEyjx6QRCzc",
            titulo: "Pintura em grandes alturas",
            legenda: "Bastidores da obra",
          },
          {
            id: "eOsq4HqKxzY",
            titulo: "A ampliação da Smart Fit",
            legenda: "Academia dentro do shopping",
          },
          {
            id: "xlbOOiSBUcc",
            titulo: "Concretagem de laje na Smart Fit",
            legenda: "Estrutura da ampliação",
          },
        ],
      },
      secoes: [
        /* OS TRÊS SERVIÇOS SEM FOTO. Saíram da grade porque quadro vazio
           numa página de imagens parece obra inacabada. O conteúdo fica:
           as claraboias são um dos argumentos mais fortes do descritivo, e
           a decoração de Natal é o contrato que se repete todo ano — a
           coisa que uma administração mais quer ouvir. */
        {
          titulo: "O que as fotos não pegaram",
          texto:
            "Três serviços desta obra não têm registro fotográfico no arquivo da casa. Estão aqui porque aconteceram, e porque dois deles dizem mais sobre o tipo de trabalho do que boa parte do que está nas imagens acima.",
          itens: [
            "AS SEIS CLARABOIAS — a praça recebia luz natural por seis claraboias. As seis foram serradas e cortadas à noite, com profissional protegendo o shopping embaixo durante todo o serviço, e os vãos concretados para o forro fechar no dia seguinte.",
            "FORRO, PISO E PILARES — o retrofit geral da parte interna: troca do piso do shopping, retrofit de todo o forro e preparo de todos os pilares para o revestimento, incluindo as cantoneiras do envidraçamento.",
            "DECORAÇÃO DE NATAL — a montagem da decoração natalina do shopping é feita pela Tridium e se repete todo ano. Trabalho em altura, com prazo curto e sobre área de público, no período de maior movimento do calendário.",
          ],
        },
        {
          titulo: "Dez anos no mesmo shopping",
          texto:
            "A Tridium toca obras no Floripa Shopping há dez anos, como parceira da Voss Engenharia: a Voss administra, a Tridium executa e responde pela mão de obra. Nesse período a casa fez o retrofit geral da parte interna do shopping — e é desse tempo, e não de um contrato só, que vem a especialidade em obra de shopping center.",
        },
        {
          titulo: "Obra em shopping não para o shopping",
          texto:
            "É a diferença que define esse tipo de contrato. Num canteiro aberto, a obra manda no espaço; num shopping em operação, a operação manda na obra. Tudo o que está nesta página foi feito de madrugada, com a área entregue limpa antes da abertura.",
          itens: [
            "JANELA DE TRABALHO — demolição, corte de concreto e troca de piso fora do horário de funcionamento.",
            "ISOLAMENTO — a frente de serviço fechada e sinalizada, com barreira que separa de fato.",
            "ROTAS DE FUGA — nenhuma intervenção reduz saída de emergência. É onde a administração é mais rígida, e com razão.",
            "LOGÍSTICA — carga, descarga e entulho com horário e caminho definidos, sem cruzar circulação de público.",
            "ENTREGA DIÁRIA — área limpa e conferida antes de o shopping abrir.",
          ],
        },
        {
          titulo: "Dez anos sem um acidente",
          texto:
            "Obra em shopping é trabalho de alta periculosidade: gente em altura, sobre piso que horas depois recebe público. Em dez anos de obras desse porte no Floripa Shopping, a Tridium não registrou um acidente. É o número que uma administração pede antes de qualquer orçamento.",
        },
        {
          titulo: "Tudo documentado",
          texto:
            "A casa mantém arquivados os orçamentos aprovados, as notas e os registros de tudo o que executou no shopping ao longo dos dez anos. Para quem administra um empreendimento e precisa checar referência antes de contratar, a comprovação existe e pode ser apresentada.",
        },
      ],
      tituloServicos: "O que a Tridium faz em shopping center",
      servicos: [
        {
          titulo: "Retrofit de shopping em operação",
          texto:
            "Forro, piso, pilares, halls e circulação, por etapas, sem fechar o empreendimento nem interditar loja no horário comercial.",
        },
        {
          titulo: "Obra noturna com entrega diária",
          texto:
            "Demolição, corte de concreto e troca de piso de madrugada, com entulho retirado e área limpa antes da abertura.",
        },
        {
          titulo: "Alpinismo industrial e trabalho em altura",
          texto:
            "Demolição, recuperação e pintura por acesso por corda, onde andaime não cabe ou atrapalharia a operação.",
        },
        {
          titulo: "Mesaninos e ampliação de área comercial",
          texto:
            "Estrutura, piso, fechamento em gesso e iluminação para transformar vão ocioso em ponto de quiosque.",
        },
        {
          titulo: "Praça de alimentação completa",
          texto:
            "Piso em porcelanato de grande formato, mármore, juntas de dilatação, forro, iluminação e montagem do mobiliário.",
        },
        {
          titulo: "Decoração de Natal",
          texto:
            "Montagem e instalação da decoração natalina, em altura e com o prazo curto que a data impõe.",
        },
        {
          titulo: "Reforma de loja e espaço corporativo",
          texto:
            "Da loja de rede à faculdade de 4.000 m² dentro do shopping, dentro das regras e dos horários do empreendimento.",
        },
      ],
      faq: [
        {
          pergunta: "A obra precisa fechar o shopping?",
          resposta:
            "Não. Em dez anos de obra no Floripa Shopping, nada foi feito com o shopping fechado. O serviço pesado — demolição, corte de concreto, troca de piso — acontece de madrugada, e a área é entregue limpa e liberada antes da abertura.",
        },
        {
          pergunta: "Dá para demolir parede e serrar concreto sem danificar o shopping?",
          resposta:
            "Dá, e foi o que aconteceu em 2019, quando as paredes de alvenaria que hoje são a fachada de vidro foram demolidas à noite com alpinistas e andaimes, mantendo apenas o estrutural, sem dano ao empreendimento. As seis claraboias da praça de alimentação foram serradas no mesmo regime, com proteção da área de baixo.",
        },
        {
          pergunta: "Vocês fazem trabalho em altura sobre área de público?",
          resposta:
            "Sim, por acesso por corda ou andaime, conforme a frente. É trabalho de alta periculosidade e exige proteção da área abaixo, ancoragem definida com responsabilidade técnica e equipe treinada. Em dez anos de obra nesse porte, a Tridium não registrou acidente.",
        },
        {
          pergunta: "Quem administrou a obra do Floripa Shopping?",
          resposta:
            "A administração foi da Voss Engenharia, que chamou a Tridium como parceira. A Voss administrou e a Tridium executou, respondendo pela mão de obra de todo o trabalho.",
        },
        {
          pergunta: "Como comprovar o que foi feito?",
          resposta:
            "A Tridium mantém arquivados orçamentos aprovados, notas e registros de tudo o que executou no shopping ao longo dos dez anos. A comprovação pode ser apresentada a quem for contratar.",
        },
        {
          pergunta: "Vocês atendem shopping fora de Florianópolis?",
          resposta:
            "A Tridium é de Florianópolis e atende Santa Catarina. Para retrofit em outra praça, o caminho é conversar sobre prazo, equipe e logística antes de qualquer orçamento.",
        },
        {
          pergunta: "Quanto tempo leva uma reforma desse tipo?",
          resposta:
            "Depende da área, do escopo e principalmente de quantas horas por noite a administração libera. Numa obra em prédio em operação, é a janela de trabalho — e não o tamanho da obra — que costuma definir o prazo.",
        },
      ],
    },
  },
  /* --- Hotel Porto da Ilha -------------------------------------------
     Segunda obra com registro real. Faz par com o Floripa Shopping: as duas
     aconteceram em prédio que recebe público, e é isso que as duas provam
     junto — a Tridium trabalha sem fechar o lugar.

     O texto saiu do que as fotos mostram: a fachada em recuperação sob lona,
     o operador em rapel tratando fissuras já mapeadas em branco, e a entrada
     pronta. [A CONFIRMAR] com o cliente: o ano, a área de fachada, a altura
     do prédio, se a obra correu com o hotel em operação e se o contrato
     permite nomear o Porto da Ilha. */
  {
    chave: "hotel-porto-da-ilha",
    nome: "Hotel Porto da Ilha",
    categoria: "Reforma",
    tipo: "Recuperação e pintura de fachada",
    local: "Florianópolis, SC",
    destaque: true,
    resumo:
      "Recuperação e pintura da fachada de um hotel no centro, com acesso por corda — sem andaime subindo pela rua.",
    descricao:
      "Fachada de edifício alto: as fissuras são mapeadas uma a uma, tratadas e só então a pintura entra. O acesso é por corda, com o operador descendo em rapel — o que dispensa andaime, libera a calçada e encurta o tempo em que o hóspede convive com a obra.",
    escopo: [
      "Tratamento de fissuras",
      "Pintura de fachada",
      "Acesso por corda",
      "Obra em prédio em operação",
    ],
    /* A capa continua sendo o corpo do edifício: é deitada e aguenta o corte
       panorâmico. A entrada, que abre o card, é mais fechada e na capa
       perderia a marquise. */
    capa: {
      src: "/img/engenharia/obra-porto-da-ilha.webp",
      alt: "Fachada do hotel em recuperação, com lona de proteção sobre parte do edifício",
    },
    fotos: [
      {
        src: "/img/engenharia/obra-porto-da-ilha-03.webp",
        alt: "Entrada do Hotel Porto da Ilha, com a marquise e a sinalização",
      },
      {
        src: "/img/engenharia/obra-porto-da-ilha.webp",
        alt: "Fachada do hotel em recuperação, com lona de proteção sobre parte do edifício",
      },
      {
        src: "/img/engenharia/obra-porto-da-ilha-02.webp",
        alt: "Operador em rapel na fachada, tratando as fissuras já mapeadas em branco",
      },
    ],
  },
  /* --- Demolição em Santo Antônio ------------------------------------
     Terceira obra com registro real, e a que mostra o serviço menos óbvio do
     portfólio: derrubar sem atingir quem está ao lado.

     ORDEM DAS FOTOS: o cliente marcou a foto final como a do carrossel, e ela
     é mesmo a melhor capa — mostra o terreno limpo com as divisas de pé. Como
     a foto 1 abre também o card, o card fica em ordem editorial (resultado,
     depois o processo) e não cronológica. Para ficar cronológico, a capa teria
     de ser a do começo. Os textos alternativos dizem a etapa de cada uma.

     [A CONFIRMAR] com o cliente: o ano, a área do terreno, o prazo, se é
     Santo Antônio de Lisboa e o destino do entulho — demolição tem exigência
     de descarte, e dizer para onde foi o material é diferencial de verdade. */
  {
    chave: "demolicao-santo-antonio",
    nome: "Demolição em Santo Antônio",
    categoria: "Demolição",
    tipo: "Três casas em lote urbano",
    local: "Santo Antônio, Florianópolis, SC",
    destaque: true,
    resumo:
      "Três casas derrubadas num lote cercado de vizinhos — com as construções ao lado em pé e a rua funcionando.",
    descricao:
      "Numa demolição urbana o que define a obra não é o que cai: é o que precisa continuar em pé. Aqui havia casas ocupadas encostadas nas duas divisas e uma via movimentada à frente. A cobertura sai primeiro, depois a estrutura, e a máquina trabalha de dentro para fora, puxando o material para o centro do terreno.",
    escopo: [
      "Demolição mecanizada",
      "Remoção seletiva de cobertura",
      "Preservação das divisas",
      "Remoção de entulho",
    ],
    fotos: [
      {
        src: "/img/engenharia/obra-demolicao-santo-antonio.webp",
        alt: "Terreno limpo ao fim da demolição, com a escavadeira removendo o entulho e os muros dos vizinhos intactos",
      },
      {
        src: "/img/engenharia/obra-demolicao-santo-antonio-02.webp",
        alt: "Começo da demolição: as coberturas sendo retiradas, com a baía ao fundo",
      },
      {
        src: "/img/engenharia/obra-demolicao-santo-antonio-03.webp",
        alt: "Demolição em andamento, entre as casas vizinhas que permanecem de pé",
      },
    ],
  },
  /* --- Escritório Tridium --------------------------------------------
     A única obra em que a Tridium foi a própria cliente — e o endereço que
     está no rodapé do site. Quem quiser conferir o acabamento vai até lá.

     Quatro fotos: é o case que mais ganha com a sequência, porque o assunto
     aqui é justamente o detalhe.

     [A CONFIRMAR] com o cliente: o ano, a área e se a marcenaria foi
     executada pela equipe ou por terceiro — o texto diz "sob medida", que
     vale nos dois casos, mas se foi pela equipe dá para dizer melhor. */
  {
    chave: "escritorio-tridium",
    nome: "Escritório Tridium",
    categoria: "Obra própria",
    tipo: "Projeto, execução e interiores",
    local: "Agronômica, Florianópolis, SC",
    destaque: true,
    resumo:
      "A sede da Tridium, construída pela Tridium: projeto, obra e acabamento pela mesma equipe que atende o cliente.",
    descricao:
      "Num escritório próprio não há cliente para negociar o acabamento para baixo — o que fica de pé é o padrão que a empresa escolheu para si. Fachada em tijolo, marcenaria sob medida com iluminação embutida, escada caracol e sala de reunião resolvidas no mesmo projeto. É também o endereço da Tridium: dá para ir ver de perto.",
    escopo: [
      "Projeto arquitetônico",
      "Execução",
      "Marcenaria sob medida",
      "Interiores e detalhamento",
    ],
    fotos: [
      {
        src: "/img/engenharia/obra-escritorio.webp",
        alt: "Fachada do escritório da Tridium, em tijolo, com a vitrine e a placa da empresa",
      },
      {
        src: "/img/engenharia/obra-escritorio-02.webp",
        alt: "Recepção: banco curvo em marcenaria sob medida, com iluminação embutida, e prateleira com capacetes da equipe",
      },
      {
        src: "/img/engenharia/obra-escritorio-03.webp",
        alt: "Vista do mezanino sobre a recepção, com a escada caracol ao centro",
      },
      {
        src: "/img/engenharia/obra-escritorio-04.webp",
        alt: "Sala de reunião com parede em verde cimentício e marcenaria em madeira",
      },
    ],
  },

  /* --- Alpinismo civil ----------------------------------------------- */
  {
    chave: "alpinismo-civil",
    nome: "Alpinismo civil",
    categoria: "Trabalho em altura",
    tipo: "Fachada e vidros por corda",
    local: "Florianópolis, SC",
    resumo:
      "Manutenção de fachada em edifício alto pendurado em corda — sem andaime e sem interditar a calçada.",
    descricao:
      "Montar andaime num prédio alto custa semanas, ocupa a calçada e incomoda quem mora ou trabalha ali. O acesso por corda troca isso por operadores descendo em rapel: chega-se ao mesmo ponto no mesmo dia, o térreo continua livre e o prédio não para. A técnica exige certificação específica e plano de resgate — não é escalada, é procedimento.",
    escopo: [
      "Acesso por corda",
      "Fachada e vidros",
      "Trabalho em altura",
      "Obra em prédio em operação",
    ],
    fotos: [
      {
        src: "/img/engenharia/obra-alpinismo-civil.webp",
        alt: "Fachada de vidro vista de baixo, com os pontos de ancoragem no topo",
      },
      {
        src: "/img/engenharia/obra-alpinismo-civil-02.webp",
        alt: "Edifício alto com operador descendo pela fachada em corda",
      },
      {
        src: "/img/engenharia/obra-alpinismo-civil-03.webp",
        alt: "Operador em rapel trabalhando na fachada, com a cidade ao fundo",
      },
    ],
  },

  /* --- Gabinete do Prefeito ------------------------------------------
     [A CONFIRMAR] nomear a Prefeitura de Florianópolis como cliente. O
     brasão aparece na foto 3, então ou se confirma ou a foto sai. */
  {
    chave: "gabinete-prefeito",
    nome: "Gabinete do Prefeito",
    categoria: "Reforma",
    tipo: "Gabinete e salas de reunião",
    local: "Centro, Florianópolis, SC",
    destaque: true,
    resumo:
      "Gabinete e salas de reunião da Prefeitura de Florianópolis, de frente para a baía.",
    descricao:
      "Reforma de ambientes de representação, onde o acabamento é parte do trabalho: é ali que a cidade recebe visita. Piso, forro, iluminação e marcenaria resolvidos no mesmo projeto, num prédio público que seguiu funcionando durante a obra.",
    escopo: [
      "Marcenaria sob medida",
      "Piso e forro",
      "Iluminação",
      "Obra em prédio em operação",
    ],
    fotos: [
      {
        src: "/img/engenharia/obra-gabinete-prefeito.webp",
        alt: "Sala de reunião envidraçada com vista para a ponte e a baía",
      },
      {
        src: "/img/engenharia/obra-gabinete-prefeito-02.webp",
        alt: "Sala de trabalho com mesa, poltronas e parede de vidro",
      },
      {
        src: "/img/engenharia/obra-gabinete-prefeito-03.webp",
        alt: "Gabinete com painel da Prefeitura de Florianópolis e vista para o mar",
      },
    ],
  },

  /* --- Hotel no Centro ------------------------------------------------
     [A CONFIRMAR] o nome do hotel. Sem ele, o case fica genérico. */
  {
    chave: "hotel-centro-floripa",
    nome: "Hotel no Centro",
    categoria: "Reforma",
    tipo: "Sala de apoio e convivência",
    local: "Centro, Florianópolis, SC",
    resumo:
      "Carpete fora, piso novo e parede ripada numa sala de hotel que não podia ficar fechada.",
    descricao:
      "Reforma de ambiente interno em hotel: remoção do carpete antigo, piso novo, marcenaria ripada e pintura. Obra curta por necessidade — cada dia de sala fechada é receita que não volta —, o que empurra o planejamento para antes e deixa pouca margem para improviso no canteiro.",
    escopo: [
      "Remoção de carpete",
      "Piso novo",
      "Marcenaria ripada",
      "Obra em prédio em operação",
    ],
    fotos: [
      {
        src: "/img/engenharia/obra-hotel-centro-floripa.webp",
        alt: "Sala pronta, com piso de madeira e parede ripada",
      },
      {
        src: "/img/engenharia/obra-hotel-centro-floripa-02.webp",
        alt: "A mesma sala durante a obra, com o carpete removido e lona de proteção",
      },
      {
        src: "/img/engenharia/obra-hotel-centro-floripa-03.webp",
        alt: "Vista da sala concluída a partir da entrada",
      },
    ],
  },

  /* --- Centro Pastoral São Paulo --------------------------------------
     A faixa na foto identifica a Igreja São Paulo Apóstolo e o Centro de
     Pastoral. Cidade confirmada pelo cliente; [A CONFIRMAR] ainda o bairro,
     que daria ao case a mesma precisão dos outros. */
  {
    chave: "centro-pastoral-sao-paulo",
    nome: "Centro Pastoral São Paulo",
    categoria: "Construção",
    tipo: "Estrutura de concreto em curva",
    local: "Florianópolis, SC",
    destaque: true,
    resumo:
      "Estrutura curva de concreto para o centro de pastoral da Igreja São Paulo Apóstolo.",
    descricao:
      "Parede em curva não se resolve com fôrma de prateleira: o escoramento é desenhado para aquele raio, montado em madeira no próprio canteiro e conferido antes da concretagem. É o tipo de obra em que o trabalho que ninguém vê — a fôrma — define o que todo mundo vai ver.",
    escopo: [
      "Projeto executivo",
      "Fôrma e escoramento",
      "Estrutura de concreto",
      "Alvenaria",
    ],
    fotos: [
      {
        src: "/img/engenharia/obra-igreja-sao-paulo.webp",
        alt: "Vista geral da obra, com a estrutura curva e o escoramento em madeira",
      },
      {
        src: "/img/engenharia/obra-igreja-sao-paulo-02.webp",
        alt: "Prancha do projeto aberta em frente à obra",
      },
      {
        src: "/img/engenharia/obra-igreja-sao-paulo-03.webp",
        alt: "Escoramento de madeira acompanhando a curva da estrutura",
      },
      {
        src: "/img/engenharia/obra-igreja-sao-paulo-04.webp",
        alt: "Detalhe do escoramento e das fôrmas, visto de perto",
      },
    ],
    /* A foto 1 é em pé e na capa apareceria uma faixa estreita; a 3 é
       deitada e mostra a obra inteira. */
    capa: {
      src: "/img/engenharia/obra-igreja-sao-paulo-03.webp",
      alt: "Escoramento de madeira acompanhando a curva da estrutura",
    },
  },

  /* --- Parede decorativa ---------------------------------------------- */
  {
    chave: "parede-decorativa",
    nome: "Parede decorativa",
    categoria: "Acabamento",
    tipo: "Parede ripada em sala de reunião",
    local: "Florianópolis, SC",
    resumo:
      "Parede ripada preta numa sala de reunião, executada com a empresa trabalhando em volta.",
    descricao:
      "Ripado é acabamento que denuncia erro de base: se a parede não estiver no prumo, o desalinho aparece em cada régua. O preparo leva mais tempo que a instalação — e é ele que decide o resultado.",
    escopo: [
      "Preparo de base",
      "Marcenaria ripada",
      "Pintura",
      "Obra em prédio em operação",
    ],
    fotos: [
      {
        src: "/img/engenharia/obra-parede-decorativa.webp",
        alt: "Sala de reunião com mesa longa, antes da parede nova",
      },
      {
        src: "/img/engenharia/obra-parede-decorativa-02.webp",
        alt: "A parede em preparo, com proteção no piso",
      },
      {
        src: "/img/engenharia/obra-parede-decorativa-03.webp",
        alt: "A parede ripada preta concluída",
      },
    ],
  },

  /* --- Reforma em Jurerê ---------------------------------------------- */
  {
    chave: "reforma-jurere",
    nome: "Reforma em Jurerê",
    categoria: "Reforma",
    tipo: "Residencial",
    local: "Jurerê, Florianópolis, SC",
    resumo:
      "Casa de praia reformada por dentro: acabamento claro, marcenaria e iluminação.",
    descricao:
      "Reforma residencial com o repertório que a orla pede — branco, madeira clara, luz indireta. O que não aparece na foto pronta é o que mais importa na praia: maresia come ferragem e esquadria, e a escolha de material tem de contar com isso.",
    escopo: ["Pintura", "Marcenaria", "Iluminação", "Acabamento"],
    fotos: [
      {
        src: "/img/engenharia/obra-reforma-jurere.webp",
        alt: "Sala de estar com parede ripada branca e arandelas",
      },
      {
        src: "/img/engenharia/obra-reforma-jurere-02.webp",
        alt: "Vista da sala e da copa a partir da escada",
      },
      {
        src: "/img/engenharia/obra-reforma-jurere-03.webp",
        alt: "Ambiente durante a obra, com piso protegido e parede em pintura",
      },
    ],
  },

  /* --- Casa no Santa Mônica -------------------------------------------- */
  {
    chave: "casa-santa-monica",
    nome: "Casa no Santa Mônica",
    categoria: "Reforma",
    tipo: "Área externa e piscina",
    local: "Santa Mônica, Florianópolis, SC",
    resumo:
      "Área de lazer refeita: piso antigo demolido, nova pavimentação e o entorno da piscina resolvido.",
    descricao:
      "Obra de área externa começa quebrando. O piso antigo sai, o contrapiso é refeito com a caída certa — em área de piscina, caimento errado é poça parada — e só então entra o revestimento novo. O jardim e a borda entram no mesmo projeto, para não virar remendo depois.",
    escopo: [
      "Demolição de piso",
      "Pavimentação",
      "Área de piscina",
      "Paisagismo",
    ],
    fotos: [
      {
        src: "/img/engenharia/obra-casa-santa-monica.webp",
        alt: "Área da piscina durante a obra, com material espalhado no piso",
      },
      {
        src: "/img/engenharia/obra-casa-santa-monica-02.webp",
        alt: "Operador demolindo o piso antigo com rompedor",
      },
      {
        src: "/img/engenharia/obra-casa-santa-monica-03.webp",
        alt: "Área de lazer concluída, com a piscina e o paisagismo",
      },
    ],
  },

  /* --- Sala comercial no Centro ---------------------------------------- */
  {
    chave: "sala-comercial-centro",
    nome: "Sala comercial no Centro",
    categoria: "Reforma",
    tipo: "Laje corporativa",
    local: "Centro, Florianópolis, SC",
    resumo:
      "Uma laje comercial inteira, do vazio à entrega: instalações, forro, pintura e piso.",
    descricao:
      "Reforma de andar corporativo completo. A ordem manda: instalação elétrica e de ar antes do forro, forro antes da pintura, pintura antes do piso. Inverter qualquer uma significa refazer. As fotos acompanham essa sequência.",
    escopo: ["Instalações", "Forro de gesso", "Pintura", "Piso"],
    fotos: [
      {
        src: "/img/engenharia/obra-sala-comercial-centro.webp",
        alt: "Assentamento do piso, com o ambiente já pintado",
      },
      {
        src: "/img/engenharia/obra-sala-comercial-centro-03.webp",
        alt: "Andar aberto durante a obra, com o forro sendo fechado",
      },
      {
        src: "/img/engenharia/obra-sala-comercial-centro-05.webp",
        alt: "Ambiente pronto, branco e com a janela corrida",
      },
      {
        src: "/img/engenharia/obra-sala-comercial-centro-07.webp",
        alt: "Circulação concluída, com as portas instaladas",
      },
    ],
    /* A foto 1 é em pé; a 3 é deitada e mostra o andar inteiro. */
    capa: {
      src: "/img/engenharia/obra-sala-comercial-centro-03.webp",
      alt: "Andar aberto durante a obra, com o forro sendo fechado",
    },
  },

  /* --- Teste de cor -----------------------------------------------------
     Não é obra: é método. Entra no portfólio a pedido do cliente, e vale,
     porque mostra uma prática que quem já se decepcionou com cor reconhece
     na hora. */
  {
    chave: "teste-de-cor",
    nome: "Teste de cor",
    categoria: "Método",
    tipo: "Amostra aprovada no próprio ambiente",
    local: "Florianópolis, SC",
    resumo:
      "A cor é decidida em amostra, na luz do próprio ambiente — não no catálogo da loja.",
    descricao:
      "A mesma tinta muda conforme a luz do lugar, a hora do dia e o que está na parede ao lado. Por isso a escolha não é feita no leque: são pintadas placas de verdade, deixadas no ambiente, e o cliente decide vendo. Custa uma tarde e evita repintar um andar inteiro.",
    escopo: [
      "Amostra em placa",
      "Avaliação na luz do ambiente",
      "Aprovação do cliente",
    ],
    fotos: [
      {
        src: "/img/engenharia/obra-teste-de-cor.webp",
        alt: "Três placas pintadas em tons diferentes, dispostas no chão com as latas de tinta",
      },
      {
        src: "/img/engenharia/obra-teste-de-cor-02.webp",
        alt: "As placas vistas de perto, lado a lado para comparação",
      },
      {
        src: "/img/engenharia/obra-teste-de-cor-03.webp",
        alt: "Placas e material de pintura preparados no local",
      },
      {
        src: "/img/engenharia/obra-teste-de-cor-04.webp",
        alt: "Rolos e latas das cores em teste",
      },
    ],
  },

  /* --- Voss Engenharia --------------------------------------------------
     [A CONFIRMAR] a marca de um terceiro aparece na parede da foto 2. Se o
     contrato não permitir, essa foto sai. */
  {
    chave: "voss-engenharia",
    nome: "Voss Engenharia",
    categoria: "Reforma",
    tipo: "Andar corporativo",
    local: "Florianópolis, SC",
    resumo:
      "Recepção, convivência e circulação de um andar corporativo, refeitos.",
    descricao:
      "Escritório de empresa não é só mesa: é recepção que recebe cliente, área de convivência que segura equipe e circulação que aguenta movimento o dia inteiro. Cada um pede um acabamento diferente, e os três foram resolvidos no mesmo contrato.",
    escopo: ["Marcenaria", "Pintura", "Piso", "Obra em prédio em operação"],
    fotos: [
      {
        src: "/img/engenharia/obra-voss-engenharia.webp",
        alt: "Recepção e área de convivência do andar corporativo",
      },
      {
        src: "/img/engenharia/obra-voss-engenharia-02.webp",
        alt: "Área de convivência com painel de madeira e parede azul",
      },
      {
        src: "/img/engenharia/obra-voss-engenharia-03.webp",
        alt: "Circulação com marcenaria escura e piso contínuo",
      },
    ],
  },
];


/* -----------------------------------------------------------------------------
   AS OBRAS QUE TÊM PÁGINA PRÓPRIA
   -----------------------------------------------------------------------------
   Nem toda obra do portfólio vira página, e isso é escolha e não atraso: só
   entra aqui a que tem conteúdo real para uma página inteira. As demais vivem
   no card da galeria, que é onde elas têm o que dizer.

   Quem decide é a presença do campo `pagina` no case. Acrescentar uma página
   nova é escrever esse campo — a rota, o corpo e o link do card já funcionam
   para qualquer obra que o tenha.
   ----------------------------------------------------------------------------- */

export const casesComPagina = cases.filter((c) => c.pagina);

export function buscarCase(chave: string): CaseItem | undefined {
  return cases.find((c) => c.chave === chave && c.pagina);
}
