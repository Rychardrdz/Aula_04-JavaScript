var carrinho = [];

function adicionarItem(nome, preco) {
    carrinho.push({ nome: nome, preco: preco });
    atualizarCarrinho();
}

function atualizarCarrinho() {
    var total = 0;
    var lista = "";
    for (var i = 0; i < carrinho.length; i++) {
        total += carrinho[i].preco;
        lista += carrinho[i].nome + " - R$ " + carrinho[i].preco.toFixed(2) + "\n";
    }
    document.getElementById("lista-carrinho").innerText = lista;
    document.getElementById("total").innerHTML = "Total: R$ " + total.toFixed(2);
}