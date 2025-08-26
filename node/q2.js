const logado = ["Wesney", "Guilherme", "João", "Luis"];

function nome(param) {
  if (logado.includes(param)) {
    console.log("Bem-vindo, " + param + "!");
  } else {
    console.log("Usuário não encontrado");
  }
}

console.log("Qual usuário irá acessar?");

const usuarios = require("readline");

const r1 = usuarios.createInterface({
  input: process.stdin,
  output: process.stdout
});

r1.question("Item: ", (resposta) => {
  nome(resposta.trim());
  r1.close();
});
