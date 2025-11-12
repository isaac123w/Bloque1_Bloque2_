/*
1. Serie de Fibonacci 
Descripción: 
Generar los primeros n términos de la serie de Fibonacci, donde cada término se obtiene 
sumando los dos anteriores. 
Proceso: 
1. Comenzar con 0 y 1. 
2. Cada nuevo valor se calcula: nuevo = anterior + actual. 
3. Repetir hasta obtener n términos. 
Ejemplo paso a paso: 
0, 1 → 1   
1, 1 → 2   
1, 2 → 3   
2, 3 → 5   
3, 5 → 8   
Entrada: 
n = 8 
Salida: 
Serie: 0, 1, 1, 2, 3, 5, 8, 13 
Pseudocódigo:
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
Descripción: 
Mostrar todos los números que dividen exactamente al número ingresado. 
Proceso: 
1. Recorrer de 1 a n. 
2. Si n % i == 0, i es divisor. 
Ejemplo: 
n = 12   
Divisores: 1, 2, 3, 4, 6, 12 
Salida: 
Divisores: 1, 2, 3, 4, 6, 12 
Pseudocódigo:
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
Descripción: 
Calcular la suma total de los divisores positivos de un número. 
Proceso: 
1. Encontrar los divisores (como en el ejercicio anterior). 
2. Acumularlos en una variable suma. 
Ejemplo: 
Divisores de 12 = 1 + 2 + 3 + 4 + 6 + 12 = 28 
Salida: 
Suma de divisores: 28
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
Descripción: 
Un número es perfecto si la suma de sus divisores (sin incluir él mismo) es igual al número. 
Proceso: 
1. Calcular los divisores hasta n - 1. 
2. Sumar esos valores. 
3. Comparar con n. 
Ejemplo: 
n = 6   
Divisores (sin incluir 6): 1 + 2 + 3 = 6   
→ 6 es un número perfecto. 
Salida: 
6 es un número perfecto.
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
Descripción: 
Un número primo solo tiene dos divisores: 1 y él mismo. 
Proceso: 
1. Recorrer del 2 hasta n-1. 
2. Si n % i == 0, no es primo. 
Ejemplo: 
n = 11   
Divisores: 1 y 11 → primo   
n = 12   
Divisores: 1, 2, 3, 4, 6, 12 → no primo 
Salida: 
11 es un número primo. 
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
Descripción: 
Mostrar el número al revés. 
Proceso: 
1. Tomar el último dígito con % 10. 
2. Agregarlo al nuevo número multiplicando por 10 cada vez. 
3. Dividir el número original entre 10 hasta llegar a 0. 
Ejemplo: 
n = 1234   
Paso 1: tomar 4 → 4   
Paso 2: tomar 3 → 43   
Paso 3: tomar 2 → 432   
Paso 4: tomar 1 → 4321 
Salida: 
Número invertido: 4321 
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
Descripción: 
Determinar cuántos dígitos tiene un número entero. 
Proceso: 
1. Mientras n > 0, dividir entre 10 y aumentar un contador. 
Ejemplo: 
n = 9876   
Iteraciones: 9876 → 987 → 98 → 9 → 0   
→ Cantidad de dígitos: 4 
Salida: 
Cantidad de dígitos: 4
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
Descripción: 
Calcular el producto de todos los enteros desde 1 hasta n. 
Proceso: 
1. Iniciar fact = 1. 
2. Multiplicar en cada paso fact = fact × i. 
3. Repetir hasta i = n. 
Ejemplo paso a paso: 
5! = 5 × 4 × 3 × 2 × 1 = 120 
Salida: 
5! = 120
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
Descripción: 
Realizar sumas sucesivas de un número. 
Proceso: 
1. Repetir una suma tantas veces como indique el usuario. 
2. Acumular el resultado. 
Ejemplo: 
Número = 3, Veces = 4   
3 + 3 + 3 + 3 = 12 
Salida: 
Resultado = 12 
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
Descripción: 
Restar un número de manera repetitiva hasta llegar a 0 o menor. 
Proceso: 
1. Restar el valor dado en cada ciclo. 
2. Contar el número de restas necesarias. 
Ejemplo: 
Número = 15, Valor = 4   
15 − 4 − 4 − 4 = 3 
Salida: 
Resultado final: 3 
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






