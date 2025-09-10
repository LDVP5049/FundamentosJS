function getByIdx(arr, idx) {
    if (idx < 0 || idx > arr.length - 1) {
        console.log("El elemento no existe dentro del arreglo")
    }
        return arr[idx];
}

let resultado = getByIdx([1, 2, 3], 0)
console.log(resultado);