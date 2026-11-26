const anoAtual = new Date().getFullYear();
document.getElementById("anoatual").textContent = anoAtual;

const lasUpdate = document.getElementById("ultimaModificacao");
const hoje = new Date();

lasUpdate.innerHTML = `Ultima modificacao: <span class="destaque">${new Intl.DateTimeFormat(
    "pt-br",
    {
        dateStyle: "short"
    }
).format(hoje)}</span>`;

const produtos = [
    {
        id: "fc-1888",
        nome: "capacitor de fluxo",
        classificacaomedia: 4.5
    },
    {
        id: "fc-2050",
        nome: "fios elétricos",
        classificacaomedia: 4.7
    },
    {
        id: "fs-1987",
        nome: "circuitos de tempo",
        classificacaomedia: 3.5
    },
    {
        id: "ac-2000",
        nome: "reator de baixa tensão",
        classificacaomedia: 3.9
    },
    {
        id: "jj-1969",
        nome: "equalizador de distorção",
        classificacaomedia: 5.0
    }
];

const selectProduto = document.querySelector("#nome-produto");

produtos.forEach((produto) => {
    const option = document.createElement("option");

    option.textContent = produto.nome;
    option.value = produto.id;

    selectProduto.appendChild(option);
});

