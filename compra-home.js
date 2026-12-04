console.log("COMPRA-HOME.JS CARREGADO");
let currentItem = {};
let qty = 1;
let cart = [];

/* ABRIR MODAL AO CLICAR EM PEDIR */

document.querySelectorAll(".produto-home").forEach(item => {

    console.log("PRODUTOS ENCONTRADOS:", document.querySelectorAll(".produto-home").length);

    const botao = item.querySelector(".btn-pedir-home");

    console.log("Botão encontrado:", botao);

    if (!botao) return;

    botao.addEventListener("click", event => {

        console.log("CLIQUE NO BOTÃO PEDIR DETECTADO!");

        event.preventDefault();
        event.stopPropagation();

        const img = item.querySelector("img");
        const title = item.querySelector("h3");
        const desc = item.querySelector("p");
        const price = item.querySelector("strong");

        if (!img || !title || !desc || !price) {
            console.error("Não foi possível encontrar os dados do produto.");
            return;
        }

        const precoTexto = price.innerText;

        currentItem = {
            title: title.innerText.trim(),
            price: parseFloat(
                precoTexto
                    .replace("R$", "")
                    .replace(/\./g, "")
                    .replace(",", ".")
                    .trim()
            ),
            img: img.src
        };

        document.getElementById("modal-img").src = img.src;
        document.getElementById("modal-title").innerText = currentItem.title;
        document.getElementById("modal-desc").innerText = desc.innerText;
        document.getElementById("modal-price").innerText = precoTexto;

        qty = 1;
        document.getElementById("qty").innerText = qty;

       const modal = document.getElementById("modal");

console.log("MODAL ENCONTRADO:", modal);

modal.style.display = "flex";

console.log("DISPLAY DO MODAL:", getComputedStyle(modal).display);

    });

});


/* FECHAR MODAL */

function closeModal() {
    document.getElementById("modal").style.display = "none";
}


/* ALTERAR QUANTIDADE */

function changeQty(value) {

    qty += value;

    if (qty < 1) {
        qty = 1;
    }

    document.getElementById("qty").innerText = qty;
}


/* TEMPORÁRIO: O CARRINHO SERÁ INTEGRADO NA PRÓXIMA ETAPA */


/* ADICIONAR PRODUTO AO CARRINHO */

function addToCart() {

    if (!currentItem.title || !currentItem.price) {
        alert("Selecione um produto antes de continuar.");
        return;
    }

    cart.push({
        ...currentItem,
        qty: qty
    });

    updateCart();

    closeModal();

}


/* ATUALIZAR CARRINHO */

function updateCart() {

    const list = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");

    list.innerHTML = "";

    let total = 0;
    let quantidadeTotal = 0;

    cart.forEach((item, index) => {

        const subtotal = item.price * item.qty;

        total += subtotal;
        quantidadeTotal += item.qty;

        const li = document.createElement("li");

        const nome = document.createElement("span");
        nome.textContent = `${item.qty}x ${item.title}`;

        const preco = document.createElement("span");
        preco.textContent =
            "R$ " + subtotal.toFixed(2).replace(".", ",");

        const remover = document.createElement("button");
        remover.type = "button";
        remover.className = "remove-item";
        remover.textContent = "×";
        remover.setAttribute("aria-label", "Remover produto");

        remover.addEventListener("click", () => {
            removeItem(index);
        });

        li.appendChild(nome);
        li.appendChild(preco);
        li.appendChild(remover);

        list.appendChild(li);

    });

    cartTotal.textContent =
        "R$ " + total.toFixed(2).replace(".", ",");

    cartCount.textContent = quantidadeTotal;

}


/* REMOVER PRODUTO */

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


/* ABRIR E FECHAR CARRINHO */

function toggleCart() {

    document.getElementById("cart").classList.toggle("open");

}


/* CANCELAR PEDIDO */

function cancelOrder() {

    if (cart.length === 0) {
        alert("Seu carrinho já está vazio.");
        return;
    }

    const confirmar = confirm(
        "Deseja realmente cancelar todo o pedido?"
    );

    if (!confirmar) return;

    cart = [];

    updateCart();

    document.getElementById("cart").classList.remove("open");

}


/* =====================================
   CHECKOUT - HOME MERAKI SUSHI
===================================== */

// WhatsApp do restaurante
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


/* ATUALIZAR RESUMO DO PEDIDO */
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

}


/* FORMA DE PAGAMENTO */
function alterarPagamento() {

    const pagamento = document.getElementById("pagamento").value;

    const campoTroco = document.getElementById("campo-troco");

    campoTroco.style.display =
        pagamento === "Dinheiro" ? "block" : "none";

}


/* SITUAÇÃO DO RESTAURANTE */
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

    return { aberto };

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

    /* DADOS DA ENTREGA OU ATENDIMENTO */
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

    } else if (modalidade === "Mesa") {

        const mesa = document.getElementById("numero-mesa").value.trim();

        if (!mesa) {
            alert("Informe o número da mesa.");
            return;
        }

        dadosAtendimento = `Mesa: ${mesa}`;

    } else {

        dadosAtendimento = "Retirada no restaurante";

    }


    /* LISTA DE PRODUTOS E TOTAL */
    let total = 0;
    let listaProdutos = "";

    cart.forEach(item => {

        const subtotal = item.price * item.qty;

        total += subtotal;

        listaProdutos +=
            `• ${item.qty}x ${item.title}\n` +
            `  Subtotal: R$ ${subtotal.toFixed(2).replace(".", ",")}\n`;

    });


    /* TROCO */
    let dadosTroco = "";

    if (pagamento === "Dinheiro") {

        const valorTroco = document.getElementById("valor-troco").value;

        if (valorTroco && Number(valorTroco) > 0) {

            dadosTroco =
                `\nTroco para: R$ ${Number(valorTroco).toFixed(2).replace(".", ",")}`;

        }

    }


    /* TEMPO ESTIMADO */
    const temposEstimados = {
        "Entrega": "40 a 60 minutos",
        "Retirada": "20 a 30 minutos",
        "Mesa": "25 a 40 minutos"
    };

    const tempoEstimado = temposEstimados[modalidade];


    /* FUNCIONAMENTO */
    const situacaoRestaurante = obterSituacaoRestaurante();

    const avisoFuncionamento = situacaoRestaurante.aberto
        ? "Restaurante aberto. Pedido enviado durante o expediente."
        : "RESTAURANTE FECHADO. Pedido recebido fora do expediente. Aguardar retorno da equipe na próxima abertura.";


    /* MENSAGEM DO WHATSAPP */
    const mensagem =
`🍣 *NOVO PEDIDO - MERAKI SUSHI*

🏪 *FUNCIONAMENTO*
${avisoFuncionamento}

👤 *DADOS DO CLIENTE*
Nome: ${nome}
Telefone: ${telefone}

📦 *MODALIDADE*
${modalidade}
${dadosAtendimento}

⏰ *TEMPO ESTIMADO*
${tempoEstimado}

🛒 *PRODUTOS*
${listaProdutos}
💰 *TOTAL: R$ ${total.toFixed(2).replace(".", ",")}*

💳 *PAGAMENTO*
${pagamento}${dadosTroco}

📝 *OBSERVAÇÕES*
${observacao || "Nenhuma"}

Aguardo a confirmação do pedido!`;


    /* ABRIR WHATSAPP */
    const numero = WHATSAPP_RESTAURANTE.replace(/\D/g, "");

    if (!/^\d{12,13}$/.test(numero)) {
        alert("Configure corretamente o número do WhatsApp do restaurante.");
        return;
    }

    const mensagemCodificada = encodeURIComponent(mensagem);

    const dispositivoMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    let url;

    if (dispositivoMobile) {

        url = `https://wa.me/${numero}?text=${mensagemCodificada}`;

    } else {

        url = `https://web.whatsapp.com/send?phone=${numero}&text=${mensagemCodificada}`;

    }

    window.open(url, "_blank");

});
