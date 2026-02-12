function saludar(nombre) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (nombre === "Julian") {
        resolve("Hola julian, bienvenido");
      } else {
        reject("No te conozco");
      }
    }, 2000);
  });
}
saludar("julian")
  .then((mensaje) => {
    console.log(mensaje);
  })
  .catch((error) => {
    console.error(error);
  });
