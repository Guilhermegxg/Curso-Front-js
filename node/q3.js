const idades = [16, 20, 18, 22, 15];

function maioresDe18(array) {
  return array.filter(idade => idade >= 18);
}

const resultado = maioresDe18(idades);
console.log("Jogadores maiores de 18 anos:", resultado);
