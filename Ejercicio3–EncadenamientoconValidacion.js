function obtenerEdad(edad) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(edad);
        }, 2000);
    });
}

function verificarMayorDeEdad(edad) {
    return new Promise((resolve, reject) => {
        if (edad >= 18) {
            resolve("Tienes " +edad +"eres mayor de edad");
        } else {
            reject("Tienes "+edad +" eres menor de edad");
        }
    });
}
obtenerEdad(4) // aqui s epuede modificar el numero esad
    .then((edad) => {
        return verificarMayorDeEdad(edad);
    })
    .then((mensaje) => {
        console.log(mensaje);
    })
    .catch((error) => {
        console.error(error);
    });