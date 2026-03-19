function carregarDashboard(){

let pedidos = JSON.parse(localStorage.getItem("pedidos")) || []

document.getElementById("totalPedidos").innerText = pedidos.length

let totalVendas = 0
let faturamento = 0
let produtos = {}

pedidos.forEach(pedido => {

pedido.itens.forEach(item =>{

totalVendas += item.quantidade
faturamento += item.preco * item.quantidade

if(produtos[item.nome]){
produtos[item.nome] += item.quantidade
}else{
produtos[item.nome] = item.quantidade
}

})

})

document.getElementById("totalVendas").innerText = totalVendas
document.getElementById("faturamento").innerText =
"R$ " + faturamento.toLocaleString("pt-BR")

let lista = document.getElementById("listaTop")
lista.innerHTML=""

let ranking = Object.entries(produtos).sort((a,b)=>b[1]-a[1])

ranking.forEach(produto =>{

let nome = produto[0]
let qtd = produto[1]

let nomeArquivo = nome.toLowerCase().replace(" ","")

let div = document.createElement("div")
div.classList.add("produto")

div.innerHTML = `
<img src="img/${nomeArquivo}.png">

<div class="produtoInfo">

<span class="produtoNome">${nome}</span>

<span class="produtoQtd">${qtd} vendas</span>

</div>
`

lista.appendChild(div)

})

if(ranking.length > 0){

let nome = ranking[0][0]
let nomeArquivo = nome.toLowerCase().replace(" ","")

document.getElementById("topBurger").innerText = nome

document.getElementById("topBurgerImg").src =
`img/${nomeArquivo}.png`

}

}

carregarDashboard()