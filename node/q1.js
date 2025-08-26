const lista  = ["arroz", "feijao", "macarrão", "batata"];

function nome(param) {
  if (lista.includes(param)) {
    console.log("✅ Item encontrado");
  } else {
    console.log("❌ Item não encontrado");
  }
}

console.log("Digite qual item você quer");

const itens = require("readline");

const r1 = itens.createInterface({
    input: process.stdin,
    output: process.stdout
});

r1.question("Item: ", (resposta) => {
    nome(resposta.trim());
    r1.close(); 
});
