/*
    Nombre: ancho x alto
    8k 7680 x 4320
    4k 3840 x 2160
    1080p 1920 x 1080
    720p 1280 x 720
*/

function nombreResolucion(ancho, alto) {
    if (ancho === 7680 && alto === 4320) {
        return "8k";
    }else if (ancho === 3840 && alto === 2160) {
        return "4k";
    }else if (ancho === 1920 && alto === 1080) {
        return "1080p";
    }else if (ancho === 1280 && alto === 720) {
        return "720p";
    }
}

let nombre = nombreResolucion(1920, 1080);
console.log(nombre);