//1071
let valor1 = Number(prompt("Digite um primeiro número"))
let valor2 = Number(prompt("Digite um segundo número"))

if (valor1 > valor2) {
    [valor1, valor2] = [valor2, valor1]; 
}

let soma = 0;

for (let i = valor1 + 1; i < valor1; i++) {
    if (i % 2 !== 0) {
        soma = soma + i;
    }
}

console.log(soma);

//1074

let valor1 = Number(prompt("Digite um valor inteiro"))

contador = 1
if (valor1 === 0){
  console.log("NULL")
} else if (valor1 < 0){
  console.log("ODD NEGATIVE ")
} if (valor1 < 0 && valor1 % 2 === 0){
  console.log("EVEN NEGATIVE")
} else if (valor1 % 2 === 0){
  console.log("EVEN")
} else {
  console.log("ODD")
}

//1078
let valor1 = Number(prompt("Digite um número"))

for (let i = 1; i <= 10; i++) {
    let resultado = i * valor1;
    
    console.log(`${i} x ${valor1} = ${resultado}`);
}