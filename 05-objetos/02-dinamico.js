const user = {id: 1 };

user.name = 'luisito';
user.guardar = function() {
    console.log('Guardando usuario...', user.name);
}

user.guardar();

delete user.guardar;
console.log(user);

const user1 = Object.freeze({
    id: 1,
    name: 'luisito'
});

user1.name = 'lui';
console.log(user1);