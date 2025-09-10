let user = {
    id: 1,
    name: "John",
    age: 25,
};

console.log("Propiedades del objeto user:");
for (let prop in user) {
    console.log(prop + ": " + user[prop]);
}

let animales = ["perro", "gato", "conejo"];

console.log("Elementos del arreglo con for in:");
for (let animal in animales) {
    console.log(animal, animales[animal]);
}

//Es mejor usar for of para recorrer los elementos de un array.