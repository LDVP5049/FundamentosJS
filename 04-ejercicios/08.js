let array = [{
    id: 1,
    nombre: "Luis"
}, {
    id: 2,
    nombre: "Maria"
}, {
    id: 3,
    nombre: "Pedro"
}];

function toPairs(arr) {
    let pairs = [];
    for (idx in arr) {
        let elemento = arr[idx];
        pairs[idx] = [elemento.id, elemento];
    }
    return pairs;
}

let resultado = toPairs(array);
console.log(resultado);