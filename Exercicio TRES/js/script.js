const botao = document.getElementById("btn");

botao.onclick = function() {

    const numeros = [1, 4, 7, 10, 13, 16];
    const resultado = document.getElementById("resultado");

    let contador = 0;

    for (let i = 0; i < 6; i++) {

        if (numeros[i] % 2 == 0) {
            contador++;
        }
    }

    resultado.textContent = "Números pares: " + contador;
};