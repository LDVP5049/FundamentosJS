let array = [1, 2, 3, -4, -5, -19, 2, -89];

function cuantosMayores(arr) {
    let cantidad = 0;
    for (elemento of arr) {
        if (elemento > 0) {
            cantidad++;
        }
    }
    return cantidad;
}

let resultado = cuantosMayores(array);
console.log(resultado);