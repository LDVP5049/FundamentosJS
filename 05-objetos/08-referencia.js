let a = {prop: 1 };

function suma(n) {
    n.prop++;;
}

suma(a);
console.log(a); 

//Los tipos de datos primitivos se copian cuando los asignamos a otras variables
//Los de referencia, se pasan por referencia (Objetos, Arrays, Funciones)