const display = document.getElementById("main-display");

/* ================= TROCA DE MÓDULOS ================= */

function abrirModulo(id) {

    document.querySelectorAll(".nav-btn").forEach(btn =>
        btn.classList.remove("active")
    );

    event.currentTarget.classList.add("active");

    document.querySelectorAll(".modulo").forEach(mod =>
        mod.classList.remove("active")
    );

    document.getElementById("mod-" + id).classList.add("active");
}

/* ================= CALCULADORA ================= */

function inserirNoCursor(valor) {

    if (display.value === "0" || display.value === "Erro")
        display.value = "";

    display.value += valor;
}

function limparVisor() {
    display.value = "";
}

function apagarNoCursor() {
    display.value = display.value.slice(0, -1);
}

function calcular() {

    try {

        let resultado = Function("return " + display.value)();

        adicionarHistorico(`${display.value} = ${resultado}`);

        display.value =
            Number.isInteger(resultado) ?
                resultado :
                resultado.toFixed(2);

    } catch {

        display.value = "Erro";

        setTimeout(() => {
            display.value = "";
        }, 1500);
    }
}

/* ================= CONVERSOR DE MOEDAS ================= */

function converterMoeda() {

    const valor = parseFloat(document.getElementById("valorMoeda").value);
    const de = document.getElementById("moedaDe").value;
    const para = document.getElementById("moedaPara").value;

    if (isNaN(valor)) return;

    const taxas = {
        BRL: 1,
        USD: 5.0,
        EUR: 5.4
    };

    const emReal = valor * taxas[de];
    const convertido = emReal / taxas[para];

    document.getElementById("resultadoMoeda").textContent =
        convertido.toFixed(2) + " " + para;

    adicionarHistorico(`${valor} ${de} → ${convertido.toFixed(2)} ${para}`);
}

/* ================= CONVERSOR DE MEDIDAS ================= */

function converterMedida() {

    const valor = parseFloat(document.getElementById("valorConversao").value);
    const tipo = document.getElementById("tipoConversao").value;

    if (isNaN(valor)) return;

    let resultado;

    switch (tipo) {

        case "km-m":
            resultado = valor * 1000;
            break;

        case "m-km":
            resultado = valor / 1000;
            break;

        case "c-f":
            resultado = (valor * 9 / 5) + 32;
            break;

        case "f-c":
            resultado = (valor - 32) * 5 / 9;
            break;

        default:
            resultado = valor;
    }

    document.getElementById("resultadoConversao").textContent = resultado;

    adicionarHistorico(`Conversão: ${valor} → ${resultado}`);
}

/* ================= FINANCEIRO ================= */

function calcularJuros() {

    const valor = parseFloat(document.getElementById("valorInicial").value);
    const taxa = parseFloat(document.getElementById("taxaJuros").value) / 100;
    const tempo = parseFloat(document.getElementById("tempo").value);

    if (isNaN(valor) || isNaN(taxa) || isNaN(tempo)) return;

    const montante = valor * Math.pow((1 + taxa), tempo);

    document.getElementById("resultadoJuros").textContent =
        "R$ " + montante.toFixed(2);

    adicionarHistorico(`Juros: ${valor} → ${montante.toFixed(2)}`);
}

/* ================= HISTÓRICO ================= */

function adicionarHistorico(texto) {

    const lista = document.getElementById("history-list");

    const item = document.createElement("div");

    item.textContent = "• " + texto;

    lista.prepend(item);
}

/* ================= WHATSAPP ================= */

function enviarWhatsApp() {

    const txt = document.getElementById("notepad").value;

    if (!txt) return;

    const url =
        "https://wa.me/?text=" +
        encodeURIComponent(txt);

    window.open(url, "_blank");
}