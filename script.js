const produtos = document.querySelectorAll(".produto");

produtos.forEach(produto => {

let valor = 0;

const botaoMenos = produto.querySelector(".btnMenos");
const botaoMais = produto.querySelector(".btnMais");
const qtnd = produto.querySelector(".valor");

qtnd.innerText = valor;

botaoMenos.addEventListener("click", () => {
    if(valor > 0){
    qtnd.innerText = valor -= 1;
    }
});

botaoMais.addEventListener("click", () => {
    qtnd.innerText = valor += 1;
});
});

const qtndPes = document.getElementById("btnPes");

let valorPes = 0;

const btnMenosPes = qtndPes.querySelector(".btnMenos");
const btnMaisPes = qtndPes.querySelector(".btnMais");
const qtnd = qtndPes.querySelector(".valor");

qtnd.innerText = valorPes;

btnMenosPes.addEventListener("click", () => {
    if (valorPes > 0) {
        qtnd.innerText = valorPes -=1;
    }
});

btnMaisPes.addEventListener("click", () => {
    qtnd.innerText = valorPes +=1;
});

const confirmar = document.getElementById("btnConfirmar");

confirmar.addEventListener("click", () => {

    let total = 0;

    produtos.forEach(produto => {

        const preco = Number(produto.dataset.preco);

        const quantidade = Number(
            produto.querySelector(".valor").innerText
        );

        total += preco * quantidade;

    });

    if(valorPes > 0){

        let dividido = total / valorPes;

        resultado.innerText = "Total: R$ " + total;
        resultado2.innerText = "Cada pessoa paga: R$ " + dividido.toFixed(2);

    } else {

        resultado.innerText = "Total: R$ " + total;
        resultado2.innerText = "Coloque o número de pessoas";

    }

});