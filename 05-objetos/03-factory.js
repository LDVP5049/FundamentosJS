function crearUsuario(name, email) {
  return {
    id: 1,
    email,
    name,
    active: true,
    recuperarClave: function () {
      console.log("Recuperando clave de", this.email);
    },
  };
}


let user1 = crearUsuario("Luisito", "luisito@example.com");
let user2 = crearUsuario("Juanito", "juanito@example.com");


console.log(user1, user2);