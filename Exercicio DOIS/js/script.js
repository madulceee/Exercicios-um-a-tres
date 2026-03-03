const botao = document.getElementById("btn");

botao.onclick = function() {

    const nomes = ["Ana", "João", "Carlos"];
    const resultado = document.getElementById("resultado");
    resultado.textContent = "";

    for (let i = 0; i < nomes.length; i++) {

        const mensagem = document.createElement("p");

        mensagem.textContent = "Olá " + nomes[i] + " Seja bem vindo!";

        resultado.appendChild(mensagem);
    };
};