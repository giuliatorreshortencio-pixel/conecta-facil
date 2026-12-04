let tamanhoFonte = 18;

const conteudo = document.querySelector("main");

const aumentar = document.getElementById("aumentarFonte");

const diminuir = document.getElementById("diminuirFonte");

// Aumentar as letras
aumentar.onclick = function() {

    if (tamanhoFonte < 26) {
        tamanhoFonte += 2;
        conteudo.style.fontSize = tamanhoFonte + "px";
    }

};

// Diminuir as letras
diminuir.onclick = function() {

    if (tamanhoFonte > 14) {
        tamanhoFonte -= 2;
        conteudo.style.fontSize = tamanhoFonte + "px";
    }

};

const campoPesquisa = document.getElementById("campoPesquisa");
const cartoes = document.querySelectorAll(".card");

campoPesquisa.addEventListener("input", function() {
    const pesquisa = campoPesquisa.value.toLowerCase();

    cartoes.forEach(function(cartao) {
        const texto = cartao.textContent.toLowerCase();

        if (texto.includes(pesquisa)) {
            cartao.style.display = "";
        } else {
            cartao.style.display = "none";
        }
    });
});


function mostrarTutorial(id, botao) {
    const tutorial = document.getElementById(id);

    const estaAberto = tutorial.style.display === "block";

    if (estaAberto) {
        tutorial.style.display = "none";
        botao.setAttribute("aria-expanded", "false");
        botao.textContent = "Aprender agora";
    } else {
        tutorial.style.display = "block";
        botao.setAttribute("aria-expanded", "true");
        botao.textContent = "Fechar tutorial";

        tutorial.setAttribute("tabindex", "-1");
        tutorial.focus();
    }
}

// Modo de alto contraste

const botaoContraste = document.getElementById("contraste");

botaoContraste.onclick = function() {
    document.body.classList.toggle("alto-contraste");
};

// Leitura de textos em voz alta

const botaoLer = document.getElementById("lerTexto");
const botaoParar = document.getElementById("pararLeitura");

let partesLeitura = [];
let indiceParte = 0;
let leituraAtiva = false;

function lerProximaParte() {
    if (!leituraAtiva || indiceParte >= partesLeitura.length) {
        leituraAtiva = false;
        return;
    }

    const leitura = new SpeechSynthesisUtterance(
        partesLeitura[indiceParte]
    );

    leitura.lang = "pt-BR";
    leitura.rate = 0.9;

    leitura.onend = function() {
        indiceParte++;
        lerProximaParte();
    };

    window.speechSynthesis.speak(leitura);
}

botaoLer.onclick = function() {
    if (!("speechSynthesis" in window)) {
        alert("Seu navegador não oferece suporte à leitura em voz alta.");
        return;
    }

    window.speechSynthesis.cancel();

    let texto = document.querySelector("main").innerText;
    partesLeitura = [];

    while (texto.length > 0) {
        let corte = 180;

        if (texto.length > corte) {
            const espaco = texto.lastIndexOf(" ", corte);
            if (espaco > 0) corte = espaco;
        } else {
            corte = texto.length;
        }

        partesLeitura.push(texto.substring(0, corte));
        texto = texto.substring(corte).trim();
    }

    indiceParte = 0;
    leituraAtiva = true;
    lerProximaParte();
};

botaoParar.onclick = function() {
    leituraAtiva = false;
    window.speechSynthesis.cancel();
};

function corrigirQuizWhatsApp() {

    const perguntas = [
        {
            nome: "pergunta1",
            correta: "a",
            resposta: "Para conversar e fazer chamadas.",
            explicacao: "O WhatsApp permite enviar mensagens, fotos, vídeos e realizar chamadas."
        },
        {
            nome: "pergunta2",
            correta: "b",
            resposta: "Manter em segredo.",
            explicacao: "O código de confirmação protege sua conta. Nunca compartilhe esse código."
        },
        {
            nome: "pergunta3",
            correta: "a",
            resposta: "Tocar no ícone de câmera na conversa.",
            explicacao: "O ícone de câmera permite iniciar uma chamada de vídeo com o contato."
        }
    ];

    let acertos = 0;
    let correcoes = "";

    for (let i = 0; i < perguntas.length; i++) {

        const pergunta = perguntas[i];

        const selecionada = document.querySelector(
            'input[name="' + pergunta.nome + '"]:checked'
        );

        if (selecionada === null) {
            document.getElementById("resultadoQuiz").textContent =
                "Responda todas as perguntas antes de corrigir.";
            return;
        }

        if (selecionada.value === pergunta.correta) {

            acertos++;

            correcoes +=
                "<div class='resposta-correta'>" +
                "<h4>Questão " + (i + 1) + ": Você acertou!</h4>" +
                "<p>" + pergunta.resposta + "</p>" +
                "<p>" + pergunta.explicacao + "</p>" +
                "</div>";

        } else {

            correcoes +=
                "<div class='resposta-errada'>" +
                "<h4>Questão " + (i + 1) + ": Não foi dessa vez!</h4>" +
                "<p>Resposta correta: " + pergunta.resposta + "</p>" +
                "<p>" + pergunta.explicacao + "</p>" +
                "</div>";
        }
    }

    const resultado = document.getElementById("resultadoQuiz");

    resultado.innerHTML =
        "<h3>Seu resultado: " + acertos + " de 3 acertos!</h3>" +
        correcoes;

    if (acertos === 3) {
        resultado.innerHTML +=
            "<p>Parabéns! Você dominou este conteúdo!</p>";
    } else if (acertos === 2) {
        resultado.innerHTML +=
            "<p>Muito bem! Você está aprendendo!</p>";
    } else {
        resultado.innerHTML +=
            "<p>Continue estudando e tente novamente!</p>";
    }
}

function atualizarProgresso() {

  function atualizarProgresso() {

    const tutoriais = [
        "progressoCelular",
        "progressoWhatsApp",
        "progressoEmail",
        "progressoApps",
        "progressoInternet",
        "progressoSeguranca"
    ];

    let concluidos = 0;

    tutoriais.forEach(function(id) {

        const caixa = document.getElementById(id);

        if (caixa.checked) {
            concluidos++;
        }

        localStorage.setItem(id, caixa.checked);

    });

    const porcentagem = Math.round((concluidos / tutoriais.length) * 100);

    document.getElementById("porcentagemProgresso").textContent = porcentagem + "%";

    document.getElementById("textoProgresso").textContent =
        concluidos + " de 6 tutoriais concluídos";

    document.getElementById("barraPreenchida").style.width = porcentagem + "%";

    document.getElementById("barraAcessivel")
        .setAttribute("aria-valuenow", porcentagem);
  }
    const tutoriais = [
        "progressoCelular",
        "progressoWhatsApp",
        "progressoEmail",
        "progressoApps",
        "progressoInternet",
        "progressoSeguranca"
    ];

    let concluidos = 0;

    tutoriais.forEach(function(id) {

        const caixa = document.getElementById(id);

        if (caixa.checked) {
            concluidos++;
        }

        localStorage.setItem(id, caixa.checked);

    });

    const porcentagem = Math.round(
        (concluidos / tutoriais.length) * 100
    );

    document.getElementById("porcentagemProgresso")
        .textContent = porcentagem + "%";

    document.getElementById("textoProgresso")
        .textContent = concluidos + " de 6 tutoriais concluídos";

    document.getElementById("barraPreenchida")
        .style.width = porcentagem + "%";
}


// Recuperar o progresso salvo ao abrir o site

window.addEventListener("DOMContentLoaded", function() {

    const tutoriais = [
        "progressoCelular",
        "progressoWhatsApp",
        "progressoEmail",
        "progressoApps",
        "progressoInternet",
        "progressoSeguranca"
    ];

    tutoriais.forEach(function(id) {

        const caixa = document.getElementById(id);

        caixa.checked = localStorage.getItem(id) === "true";

    });

    atualizarProgresso();

});


const pesquisaGlossario = document.getElementById("pesquisaGlossario");
const termosGlossario = document.querySelectorAll(".termo");
const mensagemGlossario = document.getElementById("mensagemGlossario");

pesquisaGlossario.addEventListener("input", function() {

    const pesquisa = pesquisaGlossario.value
        .toLowerCase()
        .trim();

    let encontrados = 0;

    termosGlossario.forEach(function(termo) {

        const texto = termo.textContent.toLowerCase();

        if (texto.includes(pesquisa)) {

            termo.style.display = "";

            encontrados++;

        } else {

            termo.style.display = "none";

        }

    });

    if (encontrados === 0) {

        mensagemGlossario.textContent =
            "Nenhuma palavra encontrada. Tente outra pesquisa.";

    } else {

        mensagemGlossario.textContent = "";

    }

});

