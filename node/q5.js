const numeros = [1,2,3,4,5,6,7,8,9,10];

const temSete = numeros.includes(7);
console.log("O número 7 está no array?", temSete);

const maioresQueCinco = numeros.filter(num => num > 5);

console.log("Números maiores que 5:", maioresQueCinco);
