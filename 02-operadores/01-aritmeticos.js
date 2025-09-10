//Los operadores aritmeticos son utilizados para realizar operaciones matemáticas básicas.
let a = 5;
let b = 7;

console.log('Suma:', a + b); //suma
console.log('Resta:', a - b); //resta
console.log('Multiplicación:', a * b); //multiplicación
console.log('División:', a / b); //división
console.log('Módulo:', a % b); //módulo (residuo de la división)
console.log('Exponenciación:', a ** b); //exponenciación (a elevado a la b)


//incremento (aumenta en 1)
console.log('Incremento:', ++a); 
console.log('Incremento:', a++); 
console.log('Valor actual de a:', a); //valor actual de a

//decremento (disminuye en 1)
console.log('Decremento:', --b); 
console.log('Decremento:', b--); 
console.log('Valor actual de b:', b); //valor actual de b


//Funcion para calcular y mostrar los resultados

function calcular() {
    let num1 = parseFloat(document.getElementById('num1').value);
    let num2 = parseFloat(document.getElementById('num2').value);
    let resultados = `
        <p>Suma: ${num1 + num2}</p>
        <p>Resta: ${num1 - num2}</p>
        <p>Multiplicación: ${num1 * num2}</p>
        <p>División: ${num1 / num2}</p>
        <p>Módulo: ${num1 % num2}</p>
        <p>Exponenciación: ${num1 ** num2}</p>
    `;
    document.getElementById('resultados').innerHTML = resultados;  
    
console.log(resultados) 
}
