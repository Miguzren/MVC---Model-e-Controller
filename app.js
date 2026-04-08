const produtoController = require("./produtoController");

//CREATE
produtoController.adicionar("Mouse", 50, "informática", 10, true);
produtoController.adicionar("Teclado", 120, "informática", 5, true);

//READ
console.log(produtoController.listar())