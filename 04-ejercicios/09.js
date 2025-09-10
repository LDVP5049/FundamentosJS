let pairs = [
    [1, {nombre: "Luis"}],
    [2, {nombre: "Maria"}],
    [3, {nombre: "Pedro"}]
];

function toCollection(arr) {
    let collection = [];
    for (let idx in arr) {
        let elemento = arr[idx];
        collection[idx] = elemento[1]; 
        collection[idx].id = elemento[0];
    }
    return collection;
}

let resultado = toCollection(pairs);
console.log(resultado);