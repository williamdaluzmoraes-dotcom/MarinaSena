
// Busca os produtos salvos no carrinho
function buscarCarrinho() {
    let carrinho = localStorage.getItem("carrinho");

    if (carrinho === null) {
        return [];
    }

    return JSON.parse(carrinho);
}

// Salva os produtos no carrinho
function salvarCarrinho(carrinho) {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

// Adiciona um produto ao carrinho
function adicionarCarrinho(id, nome, preco, imagem) {
    let carrinho = buscarCarrinho();

    let produto = {
        id: id,
        nome: nome,
        preco: preco,
        imagem: imagem
    };

    carrinho.push(produto);

    salvarCarrinho(carrinho);

    alert(nome + " foi adicionado ao carrinho!");
}

// Mostra os produtos do carrinho
function mostrarCarrinho() {

    let carrinho = buscarCarrinho();

    let lista = document.getElementById("lista-carrinho");

    let total = 0;

    lista.innerHTML = "";

    if (carrinho.length === 0) {
        lista.innerHTML = "<p>Seu carrinho está vazio!</p>";
    }

    for (let i = 0; i < carrinho.length; i++) {

        lista.innerHTML += `
            <div class="produto-carrinho">

                <img src="${carrinho[i].imagem}" width="100">

                <h3>${carrinho[i].nome}</h3>

                <p>Preço: R$ ${carrinho[i].preco.toFixed(2).replace(".", ",")}</p>

                <button onclick="removerCarrinho(${i})">
                    Remover
                </button>

            </div>
        `;

        total = total + carrinho[i].preco;
    }

    document.getElementById("valor-total").innerHTML =
        "Total: R$ " + total.toFixed(2).replace(".", ",");
}


// Remove um produto do carrinho
function removerCarrinho(indice) {

    let carrinho = buscarCarrinho();

    carrinho.splice(indice, 1);

    salvarCarrinho(carrinho);

    mostrarCarrinho();
}

// Finaliza a compra
function finalizarCompra() {

    let carrinho = buscarCarrinho();

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let total = 0;

    for (let i = 0; i < carrinho.length; i++) {
        total = total + carrinho[i].preco;
    }

    let confirmar = confirm(
        "Deseja finalizar sua compra?\n\n" +
        "Valor total: R$ " +
        total.toFixed(2).replace(".", ",")
    );

    if (confirmar) {

        localStorage.removeItem("carrinho");

        alert("Compra realizada com sucesso! Obrigado pela preferência!");

        mostrarCarrinho();
    }
}
