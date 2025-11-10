/*
1. Serie de Fibonacci 
Seudocódigo:
Inicio
  Leer n
  a ← 0
  b ← 1
  Para i ← 1 hasta n hacer
     Escribir a
     nuevo ← a + b
     a ← b
     b ← nuevo
  FinPara
Fin
*/

function serieFibonacci() {
    let a = 0;
    let b = 1;
    let n = parseInt(prompt("Ingresar la cantidad de números deseada"));
    let serie = "";

    for (let i = 0; i < n; i++) {
        serie += a; 
        if (i < n - 1) {
          serie += ", ";
        }
        let nuevo = a + b;
        a = b;
        b = nuevo;
    }

    console.log("Serie de Fibonacci: " + serie);
}
serieFibonacci();

/*
2. Divisores de un número 
Seudocódigo:
Inicio
  Leer n
  Para i ← 1 hasta n hacer
     Si n mod i = 0 Entonces
        Escribir i
     FinSi
  FinPara
Fin
*/

function divisoresDeNumero() {
    let n = parseInt(prompt("ingresar el numero deseado"));
    let divisores= "";

    for (let i = 1; i <= n; i++) {
        if (n % i == 0) {
            divisores += i;
        if (i !== n) {
          divisores += ", ";
        }
    }
}
    console.log(`Divisores: ${divisores}`);
}
divisoresDeNumero();

/*
3. Suma de los divisores de un número 
Seudocódigo:
Inicio
  Leer n
  suma ← 0
  Para i ← 1 hasta n hacer
     Si n mod i = 0 Entonces
        suma ← suma + i
     FinSi
  FinPara
  Escribir suma
Fin
*/

function sumarDivisores() {
    let n = parseInt(prompt("ingresar el numero deseado"));
    let divisores= "";
    let suma= 0;

    for (let i = 1; i <= n; i++) {
        if (n % i == 0) {
            divisores += i;
            suma += i;
            if (i !== n) {
                divisores += ", ";

            }
        }
    }
    console.log(`Divisores: ${divisores}`);
    console.log(`Suma de divisores ${suma}`);
}
sumarDivisores();

/*
4. Verificar si un número es perfecto 
Seudocódigo:
Inicio
  Leer n
  suma ← 0
  Para i ← 1 hasta n - 1 hacer
     Si n mod i = 0 Entonces
        suma ← suma + i
     FinSi
  FinPara
  Si suma = n Entonces
     Escribir “Es perfecto”
  Sino
     Escribir “No es perfecto”
  FinSi
Fin
*/

function sumarDivisoresPerfectos() {
    let n = parseInt(prompt("ingresar el numero deseado"));
    let divisores= "";
    let suma= 0;

    for (let i = 1; i <= n - 1; i++) {
        if (n % i == 0) {
            suma += i;
            if (divisores !== "") {
                divisores += ", ";
            }
            divisores += i;
    }
}
    console.log(`Divisores: ${divisores}`);
    console.log(`Suma de divisores: ${suma}`);
    if (suma == n) {
        console.log(`${n} es un numero perfecto`);
    } else {
        console.log(`${n} no es un numero perfecto`);
    }
}
sumarDivisoresPerfectos();

/*
5. Verificar si un número es primo 
Seudocódigo:
Inicio
  Leer n
  contador ← 0
  Para i ← 1 hasta n hacer
     Si n mod i = 0 Entonces
        contador ← contador + 1
     FinSi
  FinPara
  Si contador = 2 Entonces
     Escribir “Primo”
  Sino
     Escribir “No primo”
  FinSi
Fin
*/

function verificarPrimo() {
    let n = parseInt(prompt("ingresar el numero deseado"));
    let divisores= "";
    let contador= 0;

    for (let i = 1; i <= n; i++) {
        if (n % i == 0) {
            divisores += i;
            contador++;
            if (i !== n) {
                divisores += ", ";
            }
        }
    }
    console.log(`Divisores: ${divisores}`);
    if (contador == 2) {
        console.log (`${n} es un numero primo`);
    } else {
        console.log (`${n} no es un numero primo`);
    }
}
verificarPrimo();

/*
6. Invertir los dígitos de un número 
Seudocódigo:
Inicio
  Leer n
  invertido ← 0
  Mientras n > 0 hacer
     ultimo ← n mod 10
     invertido ← invertido * 10 + ultimo
     n ← trunc(n / 10)
  FinMientras
  Escribir invertido
Fin
*/

function invertirDigitos() {
    let n= parseInt(prompt("ingresar el numero deseado"));
    let invertido= 0;

    while (n > 0) {
        let ultimo = n % 10;
        invertido = invertido * 10 + ultimo;
        n = Math.floor(n/10);
    }
    console.log(`Numero invertido: ${invertido}`);
}
invertirDigitos();

/*
7. Contar dígitos de un número 
Seudocódigo:
Inicio
  Leer n
  contador ← 0
  Mientras n > 0 hacer
     n ← trunc(n / 10)
     contador ← contador + 1
  FinMientras
  Escribir contador
Fin
*/

function contarDigitosDeNumero() {
    let n = parseInt(prompt("ingresar el numero"));
    let contador= 0;

    while (n > 0) {
        n = Math.floor(n / 10);
        contador++;
    }
    console.log(`Cantidad de digitos: ${contador}`);
}
contarDigitosDeNumero();

/*
8. Factorial de un número 
Seudocódigo:
Inicio
  Leer n
  fact ← 1
  Para i ← 1 hasta n hacer
     fact ← fact * i
  FinPara
  Escribir fact
Fin
*/

function factorialDeNumero() {
    let n = parseInt(prompt("ingresar el numero factorial"));
    let factorial= 1;

    for (let i = 1; i <= n; i++) {
        factorial = factorial * i; 
    }
    console.log(`${n}! = ${factorial}`);
}
factorialDeNumero();

/*
9. Sumas sucesivas 
Seudocódigo:
Inicio
  Leer numero, veces
  resultado ← 0
  Para i ← 1 hasta veces hacer
     resultado ← resultado + numero
  FinPara
  Escribir resultado
Fin
*/

function sumasSucesivas() {
    let numero = parseInt(prompt("Ingresar el número a sumar"));
    let veces = parseInt(prompt("Ingresar cuántas veces se va a sumar"));
    let resultado = 0;

    for (let i = 1; i <= veces; i++) {
        resultado = resultado + numero;
    }

    console.log(`Resultado: ${resultado}`);
}
sumasSucesivas();

/*
10. Restas sucesivas 
Seudocódigo:
Inicio
  Leer numero, valor
  contador ← 0
  Mientras numero > 0 hacer
     numero ← numero - valor
     contador ← contador + 1
  FinMientras
  Escribir numero, contador
Fin
*/

function restasSucesivas() {
    let numero = parseInt(prompt("Ingresar el número a restar"));
    let valor = parseInt(prompt("Ingresar el valor a restar"));
    let contador = 0;

    while (numero > 0) {
        numero = numero - valor;
    contador++
    }

    console.log(`Resultado: ${numero}`);
    console.log(`Se realizaron ${contador} restas`);
}
restasSucesivas();






