const formContato = document.getElementById("form-contato");

if (formContato) {
  formContato.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Mensagem enviada com sucesso!");
    formContato.reset();
  });
}
