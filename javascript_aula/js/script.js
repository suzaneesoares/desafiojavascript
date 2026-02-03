function alteraTexto(){
    const texto = document.getElementById("texto");
    texto.textContent = "Texto alterado com sucesso!";
}

function calcular(){
    const valor1 = document.getElementById("vl1").value;
    const valor2 = document.getElementById("vl2").value;
    
    let soma = parseInt(valor1)+ parseInt(valor2);

    alert(soma);
}

function mostrarBemvindo(){
    let nome = document.getElementById("nomeUsuario").value;
    document.getElementById("bemvindo").textContent = "Seja bem-vindo, " + nome + "!";
}