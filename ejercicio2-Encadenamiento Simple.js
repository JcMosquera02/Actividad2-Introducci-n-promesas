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

obtenerNumero(numero)
  .then((num) => {
    return multiplicarPorDos(num);
  })
  .then((resultado) => {
    console.log(resultado);
  })
  .catch((error) => {
    console.error(error);
  });
/*
obtenerNumero()
.then((num) => {
  multiplicarPorDos(num);
})
.then((resultado) => {
  console.log(resultado);
});

* ¿Qué imprime?
* ¿Por qué?
* ¿Qué faltó?
* ¿Qué retorna realmente .then() ?

1. resulta "ObtenerNumero is not defined"
2. Dentro del .then() no esta retornando nada porque no esta definido
3. faltaria retornar la promesa
".then((num) => {
  return multiplicarPorDos(num);
})"

4. .then() sirve para retornar una nueva promesa
*/
