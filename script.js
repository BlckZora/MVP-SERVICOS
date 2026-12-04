const servicos = [
  {
    nome: "Criação de Site",
    descricao: "Criamos um site simples com as especificações e regras de negócios que desejar",
    preco: "A partir de R$600",
    imagem: "imagens/servico_site.png"
  },
  {
    nome: "Manuntenção de Computadores",
    descricao: "Está com o aparelho quebrado ou ele simplesmente nãi funciona mais? Podemos consertar ele pra você!",
    preco: "A partir de R$800",
    imagem: "imagens/manutencao_computador.png"
  },
  {
    nome: "Suporte remoto",
    descricao: "Precisa de alguma ajuda para resolver problemas de algum aplicativo? Nós podemos resolver!",
    preco: "R$50/hora",
    imagem: "imagens/suporte_remoto.png"
  }
];

// Cria um card reutilizável para cada serviço
function criarCard(servico) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = servico.imagem;
  imagem.alt = servico.nome;

  const nome = document.createElement("h3");
  nome.textContent = servico.nome;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = servico.preco.toLocaleString(
    "pt-BR",
    { style: "currency", currency: "BRL" }
  );

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";

  botao.addEventListener("click", function() {
    alert("Serviço: " + servico.nome);
  });

  card.append(imagem, nome, preco, botao);
  return card;
}

// Exibe cada card no catálogo
function mostrarServicos() {
  const lista = document.getElementById(
    "lista-servicos"
  );

  servicos.forEach(function(servico) {
    const card = criarCard(servico);
    lista.appendChild(card);
  });
}

mostrarServicos();

// Menu para celular: abre e fecha ao clicar no botão "Menu"
const menuBotao = document.getElementById("menuBotao");
const menu = document.getElementById("menu");

menuBotao.addEventListener("click", function() {
  const aberto = menu.classList.toggle("aberto");
  menuBotao.setAttribute("aria-expanded", aberto);
});

// Fecha o menu depois de clicar em um link
menu.addEventListener("click", function(evento) {
  if (evento.target.tagName === "A") {
    menu.classList.remove("aberto");
    menuBotao.setAttribute("aria-expanded", "false");
  }
});
