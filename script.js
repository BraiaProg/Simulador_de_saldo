const form = document.getElementById("formGasto");
const inputDescricao = document.getElementById("descricao");
const inputValor = document.getElementById("valor");
const inputData = document.getElementById("data");
const novaCategoria = document.getElementById("categoria");
const tbody = document.querySelector("tbody");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const descricao = inputDescricao.value;
    const valor = parseFloat(inputValor.value);
    const data = inputData.value;
    const categoria = novaCategoria.value;

    const novaLinha = `<tr>
        <td>${descricao}</td>
        <td>${categoria}</td>
        <td>R$ ${valor.toFixed(2)}</td>
        <td>${data}</td>
        <td><button type="button" class="btn-excluir">Excluir</button></td>
    </tr>`;

    tbody.insertAdjacentHTML("beforeend", novaLinha);
    
    form.reset();
})

tbody.addEventListener("click", function (event) {
    if (event.target.classList.contains("btn-excluir")) {
        const linha = event.target.closest("tr");
        linha.remove();
    };
});