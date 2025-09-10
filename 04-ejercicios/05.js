let array = [1, 2, 3, 4, 5, 200, 100, -10];

function getMenorMayor(arr) {
    let menor = arr[0];
    let mayor = arr[0];
    for (numero of arr) {
        menor = menor < numero ? menor : numero;
        mayor = mayor > numero ? mayor : numero;
    }
    return [menor, mayor]; 
}

let numeros = getMenorMayor(array);
console.log(numeros);