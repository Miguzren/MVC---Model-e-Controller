let produtos = [];

//CREATE
function adicionar(nome, preco, categoria, estoque, ativo){

    const produto = {
        id: produtos.length + 1,
        nome,
        preco,
        categoria,
        estoque,
        ativo,
    }

    produtos.push(produto)

    return produto 
}

// adicionar("prod01", 100, "cat01", 50, true)
// console.log(produtos)

function listar(){
    return produtos;
}



module.exports = {
    adicionar,
    listar
}