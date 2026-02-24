let numerosEvaluados = [];
let mayorNumero = -Infinity;

function evaluarNumero(num) {
    if (num < 0) return "Número negativo";
    else if (num >= 0 && num <= 10) return "Número pequeño";
    else if (num >= 11 && num <= 50) return "Número mediano";
    else if (num > 50) return "Número grande";
}

// Botón Evaluar
document.getElementById("btnEvaluar").onclick = function() {
    let valor = document.getElementById("numeroInput").value;
    let resultadoDiv = document.getElementById("resultado");
    
    // Validaciones
    if (valor === "") {
        resultadoDiv.innerHTML = "Por favor ingresa un número";
        return;
    }
    
    let numero = Number(valor);
    
    if (isNaN(numero)) {
        resultadoDiv.innerHTML = "Entrada no válida";
        return;
    }
    
    if (numero > 1000) {
        resultadoDiv.innerHTML = "Número demasiado alto";
        return;
    }
    
    // Evaluar número
    let resultado = evaluarNumero(numero);
    resultadoDiv.innerHTML = resultado;
    
    // Cambiar color
    if (resultado === "Número negativo") resultadoDiv.style.color = "red";
    else if (resultado === "Número pequeño") resultadoDiv.style.color = "blue";
    else if (resultado === "Número mediano") resultadoDiv.style.color = "orange";
    else if (resultado === "Número grande") resultadoDiv.style.color = "green";
    
    // Guardar en historial
    numerosEvaluados.push(numero);
    
    // Crear fila de tabla
    let row = document.createElement("div");
    row.className = "historial-row";
    
    let numberCell = document.createElement("div");
    numberCell.className = "row-number";
    numberCell.innerHTML = numerosEvaluados.length;
    
    let valueCell = document.createElement("div");
    valueCell.className = "row-value";
    valueCell.innerHTML = numero;
    
    row.appendChild(numberCell);
    row.appendChild(valueCell);
    
    document.getElementById("historial").appendChild(row);
    
    // Actualizar contador
    document.getElementById("contador").innerHTML = numerosEvaluados.length;
    document.getElementById("totalCount").innerHTML = numerosEvaluados.length + " evaluados";
    
    // Actualizar número mayor
    if (numero > mayorNumero) {
        mayorNumero = numero;
        document.getElementById("numeroMayor").innerHTML = mayorNumero;
    }
    
    // Limpiar input
    document.getElementById("numeroInput").value = "";
}

// Botón Limpiar
document.getElementById("btnLimpiar").onclick = function() {
    document.getElementById("numeroInput").value = "";
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("historial").innerHTML = "";
    document.getElementById("contador").innerHTML = "0";
    document.getElementById("numeroMayor").innerHTML = "-";
    document.getElementById("totalCount").innerHTML = "0 evaluados";
    
    numerosEvaluados = [];
    mayorNumero = -Infinity;
}