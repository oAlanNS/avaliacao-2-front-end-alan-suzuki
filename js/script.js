const botaoDesenvolvimento = document.querySelector("#modo-desenvolvimento");
const botaoProducao = document.querySelector("#modo-producao");
const botoesModo = document.querySelectorAll(".botao-modo");
const mensagem = document.querySelector("#mensagem-modo");
const imagem = document.querySelector("#imagem-modo");

function alterarModo(modo) {
  let texto;
  let botaoSelecionado;
  let caminhoImagem;
  let textoAlternativo;

  botoesModo.forEach((botao) => {
    botao.classList.remove("ativo");
  });

  if (modo === "desenvolvimento") {
    texto =
      "Desenvolvimento: experimente e teste alterações antes de publicar.";
    botaoSelecionado = botaoDesenvolvimento;
    caminhoImagem = "img/desenvolvimento.svg";
    textoAlternativo =
      "Texto alternativo do desenvolvimento";
  } else {
    texto = "Produção: disponibilize a versão aprovada para os usuários.";
    botaoSelecionado = botaoProducao;
    caminhoImagem = "img/producao.svg";
    textoAlternativo =
      "Texto alternativo da produção";
  }

  mensagem.textContent = texto;
  botaoSelecionado.classList.add("ativo");
  imagem.src = caminhoImagem;
  imagem.alt = textoAlternativo;
}

botaoDesenvolvimento.addEventListener("click", function () {
  alterarModo("desenvolvimento");
});

botaoProducao.addEventListener("click", function () {
  alterarModo("producao");
});