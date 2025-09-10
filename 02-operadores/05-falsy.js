//short-circuit

//Falso
//false
//0
//''
//null
//undefined
//NaN

let nombre = 'Diego';
let username = nombre || 'Anonimo';
console.log(username);


function fn1() {
    console.log('Soy funcion 1');
    return true;
}

function fn2() {
    console.log('Soy funcion 2');
    return false;
}

function fn3() {
    console.log('Soy funcion 3');
    return false;
}

let x = fn1() && fn2() && fn3();

console.log('Resultado de x:', x); 
console.log("x es un operador: ", typeof x);

//Es decir que el operador se detiene en el primer valor falso que encuentra, sin importar los valores verdaderos que pueda haber después.
