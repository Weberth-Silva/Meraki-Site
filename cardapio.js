const testeEmojis =
    "\u{1F363} \u{1F3EA} \u{23F0} \u{1F4B3}";

console.log(testeEmojis);


console.log("JS CARREGOU");
let cart = [];
let currentItem = {};
let qty = 1;

/* ABRIR MODAL */
document.querySelectorAll(".menu-grid li").forEach(item => {
    item.addEventListener("click", () => {
        const img = item.querySelector("img").src;
        const title = item.querySelector("h3").innerText;
        const desc = item.querySelector("p").innerText;
        const price = item.querySelector("strong").innerText;

        currentItem = { title, price: parseFloat(price.replace("R$", "").replace(",", ".")) };

        document.getElementById("modal-img").src = img;
        document.getElementById("modal-title").innerText = title;
        document.getElementById("modal-desc").innerText = desc;
        document.getElementById("modal-price").innerText = price;

        qty = 1;
        document.getElementById("qty").innerText = qty;

        document.getElementById("modal").style.display = "flex";
    });
});

/* FECHAR */
function closeModal() {
    document.getElementById("modal").style.display = "none";
}

/* QUANTIDADE */
function changeQty(value) {
    qty += value;
    if (qty < 1) qty = 1;
    document.getElementById("qty").innerText = qty;
}

/* ADICIONAR AO CARRINHO */
function addToCart() {

    console.log("BOTÃO ADICIONAR FOI CLICADO");

    console.log("Produto:", currentItem);
    console.log("Quantidade:", qty);

    cart.push({ ...currentItem, qty });

    console.log("Carrinho:", cart);

    updateCart();

    console.log(
        "Contador HTML:",
        document.getElementById("cart-count")?.innerText
    );

    closeModal();
}

//* ATUALIZAR CARRINHO */
function updateCart() {

    const list = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");

    list.innerHTML = "";

    let total = 0;
    let quantidadeTotal = 0;

    cart.forEach((item, index) => {

        total += item.price * item.qty;
        quantidadeTotal += item.qty;

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${item.qty}x ${item.title}</span>
            <button onclick="removeItem(${index})" 
                class="remove-item">×</button>
        `;

        list.appendChild(li);
    });

    cartTotal.innerText =
        "R$ " + total.toFixed(2).replace(".", ",");

    // ATUALIZA O CONTADOR
    cartCount.innerText = quantidadeTotal;
}

/* REMOVER PRODUTO */
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}

/* TOGGLE CARRINHO */
function toggleCart() {
    document.getElementById("cart").classList.toggle("open");
}




// CATEGORIA ATIVA AO ROLAR (AUTO HIGHLIGHT)


const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".menu-categorias a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    links.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


//ANIMAÇÕES NO SCROLL (EFEITO PREMIUM)

const reveals = document.querySelectorAll(".menu-grid li");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach(item => {
        const elementTop = item.getBoundingClientRect().top;

        if (elementTop < windowHeight - 50) {
            item.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);


//BUSCA COM SCROLL AUTOMÁTICO | BOTÃO DE BUSCA

const searchInput = document.getElementById("search");
const noResults = document.getElementById("no-results");

searchInput.addEventListener("input", function () {
    const value = this.value.toLowerCase().trim();

    const sections = document.querySelectorAll("main section:not(.navegacao)");
    let totalVisible = 0;

    sections.forEach(section => {
        const items = section.querySelectorAll(".menu-grid li");
        let sectionVisible = 0;

        const subtitles = section.querySelectorAll("h4");

        subtitles.forEach(subtitle => {
            subtitle.style.display = value ? "none" : "";
        });


        items.forEach(item => {
            const title = item.querySelector("h3")?.innerText.toLowerCase() || "";
            const desc = item.querySelector("p")?.innerText.toLowerCase() || "";
            const category = section.querySelector("h2")?.innerText.toLowerCase() || "";

            const match =
                title.includes(value) ||
                desc.includes(value) ||
                category.includes(value);

            if (match) {
                item.style.display = "flex";
                item.classList.add("active");
                sectionVisible++;
                totalVisible++;
            } else {
                item.style.display = "none";
            }
        });

        section.style.display = sectionVisible > 0 ? "" : "none";
    });

    noResults.style.display = totalVisible === 0 ? "block" : "none";
});

/* CANCELAR PEDIDO */
function cancelOrder() {

    if (cart.length === 0) {
        alert("Seu pedido já está vazio.");
        return;
    }

    const confirmar = confirm(
        "Tem certeza que deseja cancelar todo o pedido?"
    );

    if (!confirmar) return;

    cart = [];

    updateCart();

    toggleCart();

    alert("Pedido cancelado com sucesso.");
}

/* FINALIZAÇÃO TEMPORÁRIA */
/* ==============================
   CHECKOUT MERAKI SUSHI
============================== */

// IMPORTANTE: coloque aqui o WhatsApp do restaurante.
// Formato: código do país + DDD + número, somente números.
const WHATSAPP_RESTAURANTE = "5591981511371";


/* ABRIR CHECKOUT */
function finalizarPedido() {

    if (cart.length === 0) {
        alert("Adicione produtos antes de finalizar.");
        return;
    }

    document.getElementById("cart").classList.remove("open");

    atualizarResumoCheckout();


    document.getElementById("checkout-modal").classList.add("open");
}


/* FECHAR CHECKOUT */
function fecharCheckout() {

    document.getElementById("checkout-modal").classList.remove("open");

}


/* RESUMO DOS PRODUTOS */
function atualizarResumoCheckout() {

    const resumo = document.getElementById("checkout-itens");

    let total = 0;

    resumo.innerHTML = "";

    cart.forEach(item => {

        const subtotal = item.price * item.qty;

        total += subtotal;

        const linha = document.createElement("p");

        linha.textContent =
            `${item.qty}x ${item.title} — R$ ${subtotal.toFixed(2).replace(".", ",")}`;

        resumo.appendChild(linha);

    });

    document.getElementById("checkout-total").innerText =
        "R$ " + total.toFixed(2).replace(".", ",");

}


/* MODALIDADE DE ATENDIMENTO */
function alterarModalidade() {

    const modalidade = document.getElementById("modalidade").value;

    const campoEndereco = document.getElementById("campo-endereco");
    const campoMesa = document.getElementById("campo-mesa");

    const camposEndereco = [
        "cliente-endereco",
        "cliente-numero",
        "cliente-bairro"
    ];

    const mostrarEndereco = modalidade === "Entrega";
    const mostrarMesa = modalidade === "Mesa";

    campoEndereco.style.display = mostrarEndereco ? "block" : "none";
    campoMesa.style.display = mostrarMesa ? "block" : "none";

    camposEndereco.forEach(id => {

        const campo = document.getElementById(id);

        campo.required = mostrarEndereco;
        campo.disabled = !mostrarEndereco;

    });

    const mesa = document.getElementById("numero-mesa");

    mesa.required = mostrarMesa;
    mesa.disabled = !mostrarMesa;

    atualizarTempoEstimado();
    /* TEMPO ESTIMADO POR MODALIDADE */

function atualizarTempoEstimado() {

    const modalidade = document.getElementById("modalidade").value;

    const container = document.getElementById("tempo-estimado");
    const texto = document.getElementById("tempo-estimado-valor");

    const tempos = {
        "Entrega": "40 a 60 minutos",
        "Retirada": "20 a 30 minutos",
        "Mesa": "25 a 40 minutos"
    };

    if (!tempos[modalidade]) {
        container.style.display = "none";
        return;
    }

    texto.textContent = tempos[modalidade];

    container.style.display = "block";
}
}


/* FORMA DE PAGAMENTO */
function alterarPagamento() {

    const pagamento = document.getElementById("pagamento").value;

    const campoTroco = document.getElementById("campo-troco");

    campoTroco.style.display =
        pagamento === "Dinheiro" ? "block" : "none";

}

/* OBTER SITUAÇÃO ATUAL DO RESTAURANTE */

function obterSituacaoRestaurante() {

    const agora = new Date();

    const dia = agora.getDay();
    const horarioAtual = agora.getHours() * 60 + agora.getMinutes();

    const abertura = 19 * 60;
    const fechamento = 23 * 60;

    const diaAberto = dia !== 1;

    const aberto =
        diaAberto &&
        horarioAtual >= abertura &&
        horarioAtual < fechamento;

    return {
        aberto: aberto
    };
}

/* ENVIAR PEDIDO PELO WHATSAPP */
document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Seu carrinho está vazio.");
        fecharCheckout();
        return;
    }

    const nome = document.getElementById("cliente-nome").value.trim();
    const telefone = document.getElementById("cliente-telefone").value.trim();

    const modalidade = document.getElementById("modalidade").value;
    const pagamento = document.getElementById("pagamento").value;

    const observacao = document.getElementById("observacao-pedido").value.trim();

    if (!nome || !telefone || !modalidade || !pagamento) {
        alert("Preencha todos os campos obrigatórios.");
        return;
    }

    let dadosAtendimento = "";

    if (modalidade === "Entrega") {

        const endereco = document.getElementById("cliente-endereco").value.trim();
        const numero = document.getElementById("cliente-numero").value.trim();
        const bairro = document.getElementById("cliente-bairro").value.trim();
        const complemento = document.getElementById("cliente-complemento").value.trim();

        if (!endereco || !numero || !bairro) {
            alert("Preencha o endereço completo.");
            return;
        }

        dadosAtendimento =
            `Endereço: ${endereco}, nº ${numero}\n` +
            `Bairro: ${bairro}\n` +
            `Complemento: ${complemento || "Não informado"}`;

    }

    else if (modalidade === "Mesa") {

        const mesa = document.getElementById("numero-mesa").value.trim();

        if (!mesa) {
            alert("Informe o número da mesa.");
            return;
        }

        dadosAtendimento = `Mesa: ${mesa}`;

    }

    else {

        dadosAtendimento = "Retirada no restaurante";

    }


    let total = 0;

    let listaProdutos = "";

    cart.forEach(item => {

        const subtotal = item.price * item.qty;

        total += subtotal;

        listaProdutos +=
            `• ${item.qty}x ${item.title}\n` +
            `  Subtotal: R$ ${subtotal.toFixed(2).replace(".", ",")}\n`;

    });


    let dadosTroco = "";

    if (pagamento === "Dinheiro") {

        const valorTroco = document.getElementById("valor-troco").value;

        if (valorTroco && Number(valorTroco) > 0) {

            dadosTroco =
                `\nTroco para: R$ ${Number(valorTroco).toFixed(2).replace(".", ",")}`;

        }

    }

    const situacaoRestaurante = obterSituacaoRestaurante();

    const temposEstimados = {
    "Entrega": "40 a 60 minutos",
    "Retirada": "20 a 30 minutos",
    "Mesa": "25 a 40 minutos"
};

const tempoEstimado = temposEstimados[modalidade];

    const avisoFuncionamento = situacaoRestaurante.aberto
        ? "Restaurante aberto. Pedido enviado durante o expediente."
        : "RESTAURANTE FECHADO. Pedido recebido fora do expediente. Aguardar retorno da equipe na próxima abertura.";

   

const mensagem =
`\u{1F363} NOVO PEDIDO - MERAKI SUSHI

\u{1F3EA} FUNCIONAMENTO
${avisoFuncionamento}

\u{1F4E6} MODALIDADE
${modalidade}

\u{23F0} TEMPO ESTIMADO
${tempoEstimado}

DADOS DO CLIENTE
Nome: ${nome}
Telefone: ${telefone}

PRODUTOS
${listaProdutos}

TOTAL: R$ ${total.toFixed(2).replace(".", ",")}

PAGAMENTO
${pagamento}

OBSERVACOES
${observacao || "Nenhuma"}

Aguardo a confirmacao do pedido!`;


console.log("MENSAGEM ANTES DO WHATSAPP:");
console.log(mensagem);

    const numero = WHATSAPP_RESTAURANTE.replace(/\D/g, "");

    if (!/^\d{12,13}$/.test(numero)) {
        alert("Configure corretamente o número do WhatsApp do restaurante no JavaScript.");
        return;
    }

   const mensagemCodificada = encodeURIComponent(mensagem);

const dispositivoMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

let url;

if (dispositivoMobile) {
    // Celular: direciona para o WhatsApp instalado
    url = `https://wa.me/${numero}?text=${mensagemCodificada}`;
} else {
    // Computador: abre diretamente o WhatsApp Web
    url = `https://web.whatsapp.com/send?phone=${numero}&text=${mensagemCodificada}`;
}

window.open(url, "_blank");
});


/* STATUS AUTOMÁTICO DO RESTAURANTE */

function atualizarStatusRestaurante() {

    const agora = new Date();

    const dia = agora.getDay();
    const hora = agora.getHours();
    const minutos = agora.getMinutes();

    const status = document.getElementById("status-restaurante");
    const indicador = document.getElementById("status-indicador");
    const proximo = document.getElementById("proximo-funcionamento");
    const statusInfo = document.querySelector(".status-info");

    if (!status || !indicador || !proximo || !statusInfo) return;

    // Segunda-feira é o único dia fechado
    const diaAberto = dia !== 1;

    const horarioAtual = hora * 60 + minutos;

    const abertura = 19 * 60;
    const fechamento = 23 * 60;

    const aberto =
        diaAberto &&
        horarioAtual >= abertura &&
        horarioAtual < fechamento;

    statusInfo.classList.remove("aberto", "fechado");

    if (aberto) {

        status.textContent = "Aberto agora";
        statusInfo.classList.add("aberto");

        proximo.textContent = "Fecha às 23h";

    } else {

        status.textContent = "Fechado";
        statusInfo.classList.add("fechado");

        // Encontrar o próximo dia de funcionamento
        let proximaAbertura = new Date(agora);

        for (let i = 0; i <= 7; i++) {

            const diaCandidato = proximaAbertura.getDay();

            const horarioPassado =
                proximaAbertura.getHours() * 60 +
                proximaAbertura.getMinutes();

            if (
                diaCandidato !== 1 &&
                (i > 0 || horarioPassado < abertura)
            ) {
                break;
            }

            proximaAbertura.setDate(
                proximaAbertura.getDate() + 1
            );

            proximaAbertura.setHours(0, 0, 0, 0);
        }

        const hoje = agora.toDateString();
        const proximoDia = proximaAbertura.toDateString();

        if (hoje === proximoDia) {

            proximo.textContent = "Abre hoje às 19h";

        } else {

            const nomeDia = proximaAbertura.toLocaleDateString(
                "pt-BR",
                { weekday: "long" }
            );

            proximo.textContent = `Abre ${nomeDia} às 19h`;
        }
    }
}

// Executa ao carregar
atualizarStatusRestaurante();

// Atualiza a cada minuto
setInterval(atualizarStatusRestaurante, 60000);

