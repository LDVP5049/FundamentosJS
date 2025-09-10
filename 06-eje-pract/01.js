class Libro{
    constructor(titulo, autor, anioPublicacion, genero) {
        this.titulo = titulo;
        this.autor = autor;
        this.anioPublicacion = anioPublicacion;
        this.genero = genero;
    }
    obtenerInformacion() {
        return `Título: ${this.titulo}, Autor: ${this.autor}, Año: ${this.anioPublicacion}, Género: ${this.genero}`;
    }
}

const catalogo = [
    new Libro("Cien Años de Soledad", "Gabriel García Márquez", 1967, "Realismo Mágico"),
    new Libro("1984", "George Orwell", 1949, "Distopía"),
    new Libro("Don Quijote de la Mancha", "Miguel de Cervantes", 1605, "Novela"),
    new Libro("El Gran Gatsby", "F. Scott Fitzgerald", 1925, "Novela"),
    new Libro("Matar a un Ruiseñor", "Harper Lee", 1960, "Novela"),
];

catalogo.forEach(libro => {
    console.log(libro.obtenerInformacion());
});

function agregarLibro(titulo, autor, anioPublicacion, genero) {
    const nuevoLibro = new Libro(titulo, autor, anioPublicacion, genero);
    catalogo.push(nuevoLibro);
    console.log(nuevoLibro.obtenerInformacion());
}

agregarLibro("El Hobbit", "J.R.R. Tolkien", 1937, "Fantasía");