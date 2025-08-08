//Objeto ejemplo
let nombre = "Skiper";
let anime = "Los puinguinos me la van a mascar";
let edad = 42;

//Objeto con datos
let personaje = {
    nombre: "Skiper",
    anime: "Los pinguinos me la van a mascar",
    edad: 42,
};

personaje.edad = 12;
personaje["edad"] = 20;

delete personaje["anime"];
delete personaje.anime;

