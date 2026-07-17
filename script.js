//CRIAÇÃO DE UMA TIMELINE DO GSAP COM ANIMAÇÕES SINCRONIZADAS COM O SCROLL
var tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".two",
    start: "0% 95%",
    end: "70% 50%",
    scrub: true,
    markers: true, //Depuração
  },
});

tl.to(
  "#fanta",
  {
    top: "120%", //MOVE O ELEMENTO COM ID FANTA PARA O 120% DO TOPO
    left: "0%",
  },
  "orange",
); //NOMEANDO ESSE TRECHO DE ANIMAÇÃO COMO 'ORANGE' PARA SINCRONIZAÇÃO

tl.to(
  "#laranja-cortada",
  {
    top: "160%", //MOVE O ELEMENTO COM ID 'ORANGE-CUT' PARA 160% DO TOPO
    left: "23%", // MOVE O ELEMENTO PARA 23% DA ESQUERDA
  },
  "orange",
); // SINCRONIZANDO COM A ANIMAÇÃO NOMEADA 'ORANGE'

tl.to(
  "#laranja",
  {
    top: "160%", //MOVE O ELEMENTO PARA 160% DO TOPO
    width: "15%", // REDUZ A LARGURA DO ELEMENTO COM ID'LARABJA' APRA 15%
    right: "10%", // MOVE O ELEMENTO PARA 10% DA DIREITA
  },
  "orange",
); //SINCRONIZANDO COM A ANIMAÇÃO NOMEADA 'ORANGE'

tl.to(
  "#folha",
  {
    top: "110%", //MOVE O ELEMENTO COM ID 'LEAF' PARA 110% DO TOPO
    rotate: "530deg", // ROTACIONA O ELEMENTO EM 130°
    left: "70%", // MOVE O ELEMENTO PARA 70% DA ESQUERDA
  },
  "orange",
); //SINCRONIZANDO COM A ANIMAÇÃO NOMEADA 'ORANGE'

tl.to(
  "#folha2",
  {
    top: "110%", //MOVE O ELEMENTO COM ID 'LEAF' PARA 110% DO TOPO
    rotate: "530deg", // ROTACIONA O ELEMENTO EM 130°
    left: "0%", // MOVE O ELEMENTO PARA 0% DA ESQUERDA
  },
  "orange",
); //SINCRONIZANDO COM A ANIMAÇÃO NOMEADA 'ORANGE'

//CRIANDO OUTRA TIME LINE

var tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".three",
    start: "0% 93%",
    end: "20% 50%", //FIM DA ANIMAÇÃO(TOPO DA TELA ATINGE 50% DA ALTURA QUANDO ESTIVER 20% DA SEÇÃO .three )
    scrub: true,
    markers: true, //Depuração
  },
});
//DEFININDO A ANIMAÇÃO DOS ELEMENTOS COM TIMELINE 'TL2'
tl2.from(
  ".lemon1",
  {
    rotate: "-90deg", // INICIA O ELEMENTO COM CLASSE 'LEMON1' ROTACIONANDO EM -90°
    left: "-100%", //INICIA O ELEMENTO FORA DA TELA, À ESQUERDA (-100%)
    top: "110%", //INICIA O ELEMENTO LIGEIRAMENTE ABAIXO DA TELA (110% DE TOPO)
  },
  "ca",
); //NOMEANDO ESTE TRECHO DE ANIMAÇÃO COM 'CA' PARA SINCRONIZAÇÃO

tl2.from(
  "#cocacola",
  {
    rotate: "-90deg", // INICIA O ELEMENTO COM CLASSE 'COCACOLA' ROTACIONANDO EM -90°
    left: "-100%", //INICIA O ELEMENTO FORA DA TELA, À ESQUERDA (-100%)
    top: "110%", //INICIA O ELEMENTO LIGEIRAMENTE ABAIXO DA TELA (110% DE TOPO)
  },
  "ca",
); //NOMEANDO ESTE TRECHO DE ANIMAÇÃO COM 'CA' PARA SINCRONIZAÇÃO

tl2.from(
  ".lemon2",
  {
    rotate: "90deg", // INICIA O ELEMENTO COM CLASSE 'LEMON2' ROTACIONANDO EM 90°
    left: "100%", //INICIA O ELEMENTO FORA DA TELA, À ESQUERDA (-100%)
    top: "110%", //INICIA O ELEMENTO LIGEIRAMENTE ABAIXO DA TELA (110% DE TOPO)
  },
  "ca",
); //NOMEANDO ESTE TRECHO DE ANIMAÇÃO COM 'CA' PARA SINCRONIZAÇÃO

tl2.from(
  "#pepsi",
  {
    rotate: "90deg", // INICIA O ELEMENTO COM CLASSE 'LEMON1' ROTACIONANDO EM -90°
    left: "100%", //INICIA O ELEMENTO FORA DA TELA, À ESQUERDA (-100%)
    top: "110%", //INICIA O ELEMENTO LIGEIRAMENTE ABAIXO DA TELA (110% DE TOPO)
  },
  "ca",
); //NOMEANDO ESTE TRECHO DE ANIMAÇÃO COM 'CA' PARA SINCRONIZAÇÃO

tl2.to(
  "#laranja-cortada",
  {
    width: "17%", //AUMENTA A LARGURA DO ELEMENTO COM ID 'LARANJA-CORTADA' PARA 18%
    left: "41.5%", //MOVE O ELEMENTO PARA 41% DA ESQUERDA
    top: "204.5%", //MOVE O ELEMENTO PARA 204% DO TOPO
  },
  "ca",
); //NOMEANDO ESTE TRECHO DE ANIMAÇÃO COM 'CA' PARA SINCRONIZAÇÃO

tl2.to(
  "#fanta",
  {
    width: "34.5%", //AUMENTA A LARGURA DO ELEMENTO COM ID 'LARANJA' PARA 18%
    left: "33%", //MOVE O ELEMENTO PARA 41% DA ESQUERDA
    top: "211%", //MOVE O ELEMENTO PARA 204% DO TOPO
  },
  "ca",
); //NOMEANDO ESTE TRECHO DE ANIMAÇÃO COM 'CA' PARA SINCRONIZAÇÃO
