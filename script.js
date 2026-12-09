const form = document.getElementById("formGasto");
const inputDescricao = document.getElementById("descricao");
const inputValor = document.getElementById("valor");
const inputData = document.getElementById("data");
const listaGastos = document.getElementById("listaGastos");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("Formulário enviado!");
})