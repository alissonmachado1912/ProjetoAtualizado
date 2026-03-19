const total = localStorage.getItem("totalPedido");
const pagamento = localStorage.getItem("pagamento");

document.getElementById("mensagem").innerText =
`Seu pedido foi realizado com sucesso! Total: R$ ${total}`;

document.getElementById("infoPagamento").innerText =
`Forma de pagamento: ${pagamento}`;

function voltarHome() {
    window.location.href = "../index.html";
}