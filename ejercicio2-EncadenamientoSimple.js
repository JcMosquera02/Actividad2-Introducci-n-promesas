function obtenerNumero(numero) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(numero);
    }, 2000);
  });
}

function multiplicarPorDos(numero) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(numero * 2);
    }, 2000);
  });
}

obtenerNumero(10)
  .then((num) => {
    return multiplicarPorDos(num);
  })
  
  .then((resultado) => {
    console.log(resultado);
  })
  .catch((error) => {
    console.error(error);
  });
