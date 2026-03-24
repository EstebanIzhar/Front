// Función principal
function calcularOperacion(valor1, valor2, operacion) {
    try {
        // Validar campos vacíos
        if (valor1 === '' || valor2 === '') {
            throw new Error('Campos vacíos');
        }
        
        // Convertir a números
        let num1 = parseFloat(valor1);
        let num2 = parseFloat(valor2);
        
        // Validar que sean números
        if (isNaN(num1) || isNaN(num2)) {
            throw new Error('Datos no numéricos');
        }
        
        let resultado;
        
        // Realizar operación
        if (operacion === 'suma') {
            resultado = num1 + num2;
        } else if (operacion === 'resta') {
            resultado = num1 - num2;
        } else if (operacion === 'multiplicacion') {
            resultado = num1 * num2;
        } else if (operacion === 'division') {
            if (num2 === 0) {
                throw new Error('División entre cero');
            }
            resultado = num1 / num2;
        } else {
            throw new Error('Operación no válida');
        }
        
        return {
            exito: true,
            mensaje: `${num1} ${obtenerSimbolo(operacion)} ${num2} = ${resultado}`
        };
        
    } catch (error) {
        console.error('Error:', error.message);
        
        return {
            exito: false,
            mensaje: error.message
        };
        
    } finally {
        console.log('Operación finalizada');
    }
}

// Obtener símbolo de operación
function obtenerSimbolo(operacion) {
    if (operacion === 'suma') return '+';
    if (operacion === 'resta') return '-';
    if (operacion === 'multiplicacion') return '×';
    if (operacion === 'division') return '÷';
    return '?';
}

// Mostrar resultado en pantalla
function mostrarResultado(mensaje, tipo) {
    let resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = mensaje;
    resultadoDiv.className = tipo;
}

// Eventos al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('calcular').addEventListener('click', function() {
        let num1 = document.getElementById('num1').value;
        let num2 = document.getElementById('num2').value;
        let operacion = document.getElementById('operacion').value;
        
        let resultado = calcularOperacion(num1, num2, operacion);
        
        if (resultado.exito) {
            mostrarResultado(resultado.mensaje, 'exito');
            document.getElementById('num1').value = '';
            document.getElementById('num2').value = '';
        } else {
            let mensaje = resultado.mensaje;
            let tipo = 'error';
            
            if (mensaje === 'Campos vacíos' || mensaje === 'Datos no numéricos') {
                tipo = 'advertencia';
            }
            
            mostrarResultado('Error: ' + mensaje, tipo);
        }
    });
});