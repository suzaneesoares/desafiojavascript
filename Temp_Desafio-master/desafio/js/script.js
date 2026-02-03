function alteraTemperatura() {
    const inputTemperatura = document.getElementById("temperatura");
    const celsius = parseFloat(inputTemperatura.value);
    const fahrenheit = (celsius * 9/5) + 32;
    
    document.getElementById("resultado").textContent = celsius + "°C = " + fahrenheit.toFixed(2) + "°F";
}

function resetar(){
    let contador = document.getElementById('cont');
    contador.textContent = "0";
}

function incrementar(){
    let contador = document.getElementById('cont');
    contador.textContent = parseInt(contador.textContent) + 1;
}

function decrementar(){
    let contador = document.getElementById('cont');
    contador.textContent = parseInt(contador.textContent) - 1;
}
