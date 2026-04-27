console.log("Hello World!");
let nombre = "Juan";
console.log("Mi nombre es " + nombre);
let edad = 30;
console.log("Tengo " + edad + " años.");

let suma = 5 + 10;
console.log("La suma de 5 y 10 es: " + suma);

let tunombre = prompt("¿Cuál es tu nombre?");
console.log("Hola, " + tunombre + "!");

alert(`Hola ${tunombre}, bienvenido a JavaScript!`);

let numero1 = parseInt(prompt("Ingresa el primer número:"));
let numero2 = parseInt(prompt("Ingresa el segundo número:"));
let resultado = numero1 + numero2;
alert(`La suma de ${numero1} y ${numero2} es: ${resultado}`);

// calcula la edad de una persona
let añodeNacimiento = parseInt(prompt("¿En que año naciste?"));
let añoActual = new Date().getFullYear();
let edadCalculada = añoActual - añodeNacimiento;
alert(`Tienes ${edadCalculada} años.`);

// Pide una nota de 1 a 7 y muestra si esta aprobado o reprobado
let nota = parseFloat(prompt("Ingresa tu nota (1-7):"));
if (nota >=4) {
    alert("¡Felicidades! Estás aprobado.");
} else {
    alert("Lo siento, estás reprobado.");
}

// Pide un número y muestra si es par o impar|

// muestra los números del 1 al 10

// muestra los primeros | 10 números pares

// muestra los primeros 10 números impares