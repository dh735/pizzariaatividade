// ======== Dados do Cardápio ========
const listaDePizzas = [
  {
    "id": 1,
    "nome": "Margherita Clássica",
    "ingredientes": "Molho de tomate, mussarela fresca, manjericão e azeite.",
    "preco": "R$ 45,00",
    "imagem": "../imagem/images.jpg"
  },
  {
    "id": 2,
    "nome": "Calabresa Picante",
    "ingredientes": "Molho de tomate, mussarela, calabresa, pimenta e cebola roxa.",
    "preco": "R$ 48,00",
    "imagem": "../imagem/images2.jpg"
  },
  {
    "id": 3,
    "nome": "Quatro Queijos",
    "ingredientes": "Molho de tomate, mussarela, provolone, parmesão e gorgonzola.",
    "preco": "R$ 52,00",
    "imagem": "../imagem/images3.jpg"
  },
  {
    "id": 4,
    "nome": "Frango com Catupiry",
    "ingredientes": "Molho de tomate, mussarela, frango desfiado e catupiry original.",
    "preco": "R$ 50,00",
    "imagem": "../imagem/images4.jpg"
  },
  {
    "id": 5,
    "nome": "Portuguesa Completa",
    "ingredientes": "Molho, mussarela, presunto, ovo, cebola, pimentão e azeitonas.",
    "preco": "R$ 53,00",
    "imagem": "../imagem/images5.jpg"
  },
  {
    "id": 6,
    "nome": "Vegana (Nova!)",
    "ingredientes": "Molho de tomate, queijo vegano, brócolis, milho, ervilha e pimentão.",
    "preco": "R$ 55,00",
    "imagem": "../imagem/images6.jpg"
  }
];

// ======== Função que monta os cards ========
const menuContainer = document.getElementById("pizza-menu");

listaDePizzas.forEach(pizza => {
  const card = document.createElement("div");
  card.className = "col-lg-4 col-md-6 col-sm-12";

  card.innerHTML = `
    <div class="card h-100 text-center">
      <img src="${pizza.imagem}" class="card-img-top" alt="${pizza.nome}">
      <div class="card-body">
        <h5 class="card-title">${pizza.nome}</h5>
        <p class="card-text">${pizza.ingredientes}</p>
      </div>
      <div class="card-footer">
        <span class="fw-bold text-warning">${pizza.preco}</span>
      </div>
    </div>
  `;

  menuContainer.appendChild(card);
});
