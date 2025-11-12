/*
1. Serie de Fibonacci para varios términos 
Entrada: 
n_valores = [5, 8, 10] 
Proceso: 
• Para cada n, generar la serie. 
• Usar un ciclo que sume los dos anteriores. 
Salida: 
Fibonacci(5): 0, 1, 1, 2, 3   
Fibonacci(8): 0, 1, 1, 2, 3, 5, 8, 13   
Fibonacci(10): 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
Seudocódigo:
Inicio
  Leer cantidadSeries
  Para s ← 1 hasta cantidadSeries hacer
     Leer n
     a ← 0
     b ← 1
     serie ← vacío
     Para i ← 1 hasta n hacer
        Agregar a a serie
        nuevo ← a + b
        a ← b
        b ← nuevo
     FinPara
     Mostrar serie
  FinPara
Fin
*/

function variasSeriesFibonacci() {
    let cantidadSeries = parseInt(prompt("¿Cuántas series de Fibonacci desea generar?"));
    let todasLasSeries = []; 
    for (let s = 1; s <= cantidadSeries; s++) {
        let n = parseInt(prompt(`Ingrese la cantidad de términos para la serie ${s}`));
        let a = 0;
        let b = 1;
        let serie = [];

        for (let i = 0; i < n; i++) {
            serie.push(a);
            let nuevo = a + b;
            a = b;
            b = nuevo;
        }

        todasLasSeries.push(serie); 
        console.log(`Serie ${s}: ${serie.join(", ")}`);
    }
}
variasSeriesFibonacci();

/*
2. Divisores de varios números 
Entrada: 
numeros = [6, 10, 15] 
Proceso: 
• Recorrer cada número y calcular sus divisores. 
Salida: 
6 → 1, 2, 3, 6   
10 → 1, 2, 5, 10   
15 → 1, 3, 5, 15
Seudocódigo:
Inicio
  Leer cantidad
  Para i ← 1 hasta cantidad hacer
     Leer número
     Para j ← 1 hasta número hacer
        Si número mod j = 0 Entonces
           Mostrar j
        FinSi
     FinPara
  FinPara
Fin
*/

function divisoresDeVariosNumeros() {
    let cantidad = parseInt(prompt("¿Cuántos números deseas ingresar?"));
    let numeros = [];

    for (let i = 0; i < cantidad; i++) {
        let num = parseInt(prompt(`Ingresa el número ${i + 1}:`));
        numeros.push(num);
    }

    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let divisores = [];

        for (let j = 1; j <= n; j++) {
            if (n % j === 0) {
                divisores.push(j);
            }
        }

        console.log(`${n} → ${divisores.join(", ")}`);
    }
}

divisoresDeVariosNumeros();

/*
3. Suma de divisores de varios números 
Entrada: 
numeros = [6, 12, 28] 
Proceso: 
• Calcular los divisores y sumarlos para cada número. 
Salida: 
6 → 12   
12 → 28   
28 → 56 
Seudocódigo:
Inicio
  Leer cantidad
  Para i ← 1 hasta cantidad hacer
     Leer número
     suma ← 0
     Para j ← 1 hasta número hacer
        Si número mod j = 0 Entonces
           suma ← suma + j
        FinSi
     FinPara
     Mostrar número = suma
  FinPara
Fin
*/

function sumaDeDivisoresVariosNumeros() {
    let cantidad = parseInt(prompt("Cuántos números deseas ingresar"));
    let numeros = [];

    for (let i = 0; i < cantidad; i++) {
        let num = parseInt(prompt(`Ingresa el número ${i + 1}`));
        numeros.push(num);
    }

    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let suma = 0;

        for (let j = 1; j <= n; j++) {
            if (n % j === 0) {
                suma += j;
            }
        }

        console.log(`${n} = ${suma}`);
    }
}

sumaDeDivisoresVariosNumeros();

/*
4. Números perfectos en una lista 
Entrada: 
numeros = [6, 10, 28, 30] 
Proceso: 
• Comparar cada número con la suma de sus divisores. 
Salida: 
Números perfectos: 6, 28
Seudocódigo:
Inicio
  Leer cantidad
  Para cada número en lista hacer
     suma ← 0
     Para j ← 1 hasta número - 1 hacer
        Si número mod j = 0 Entonces
           suma ← suma + j
        FinSi
     FinPara
     Si suma = número Entonces
        Agregar número a listaPerfectos
     FinSi
  FinPara
  Mostrar listaPerfectos
Fin
*/

function numerosPerfectosEnLista() {
    let cantidad = parseInt(prompt("Cuántos números deseas ingresar"));
    let numeros = [];
    let perfectos = [];

    for (let i = 0; i < cantidad; i++) {
        let num = parseInt(prompt(`Ingresa el número ${i + 1}`));
        numeros.push(num);
    }

    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let suma = 0;

        for (let j = 1; j < n; j++) {
            if (n % j === 0) {
                suma += j;
            }
        }

        if (suma === n) {
            perfectos.push(n);
        }
    }

    console.log(`Números perfectos: ${perfectos.join(", ")}`);
}

numerosPerfectosEnLista();

/*
5. Números primos en una lista 
Entrada: 
numeros = [5, 6, 7, 8, 11] 
Proceso: 
• Verificar si cada número solo tiene dos divisores. 
Salida: 
Primos: 5, 7, 11
Seudocódigo:
Inicio
  Leer cantidad
  Para cada número en lista hacer
     divisores ← 0
     Para j ← 1 hasta número hacer
        Si número mod j = 0 Entonces
           divisores ← divisores + 1
        FinSi
     FinPara
     Si divisores = 2 Entonces
        Agregar número a listaPrimos
     FinSi
  FinPara
  Mostrar listaPrimos
Fin
*/

function numerosPrimosEnLista() {
    let cantidad = parseInt(prompt("Cuántos números deseas ingresar"));
    let numeros = [];
    let primos = [];

    for (let i = 0; i < cantidad; i++) {
        let num = parseInt(prompt(`Ingresa el número ${i + 1}`));
        numeros.push(num);
    }

    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let divisores = 0;

        for (let j = 1; j <= n; j++) {
            if (n % j === 0) {
                divisores++;
            }
        }

        if (divisores === 2) {
            primos.push(n);
        }
    }

    console.log(`Primos: ${primos.join(", ")}`);
}

numerosPrimosEnLista();

/*
6. Invertir varios números 
Entrada: 
numeros = [123, 456, 780] 
Proceso: 
• Extraer los dígitos en orden inverso usando ciclos. 
Salida: 
123 → 321   
456 → 654   
780 → 87 
Seudocódigo:
Inicio
  Leer cantidad
  Para cada número hacer
     invertido ← 0
     Mientras n > 0 hacer
        ultimo ← n mod 10
        invertido ← invertido * 10 + ultimo
        n ← trunc(n / 10)
     FinMientras
     Mostrar número = invertido
  FinPara
Fin
*/

function invertirVariosNumeros() {
    let cantidad = parseInt(prompt("Cuántos números deseas ingresar"));
    let numeros = [];

    for (let i = 0; i < cantidad; i++) {
        let num = parseInt(prompt(`Ingresa el número ${i + 1}`));
        numeros.push(num);
    }

    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let invertido = 0;

        for (; n > 0; ) {
            let ultimo = n % 10;
            invertido = invertido * 10 + ultimo;
            n = (n - ultimo) / 10;
        }

        console.log(`${numeros[i]} = ${invertido}`);
    }
}

invertirVariosNumeros();

/*
7. Contar dígitos de varios números 
Entrada: 
numeros = [45, 678, 12345] 
Proceso: 
• Dividir cada número entre 10 y contar iteraciones. 
Salida: 
45 → 2 dígitos   
678 → 3 dígitos   
12345 → 5 dígitos 
Seudocódigo:
Inicio
  Leer cantidad
  Para cada número hacer
     contador ← 0
     Mientras n > 0 hacer
        n ← trunc(n / 10)
        contador ← contador + 1
     FinMientras
     Mostrar número = contador dígitos
  FinPara
Fin
*/

function contarDigitosVariosNumeros() {
    let cantidad = parseInt(prompt("Cuántos números deseas ingresar"));
    let numeros = [];

    for (let i = 0; i < cantidad; i++) {
        let num = parseInt(prompt(`Ingresa el número ${i + 1}`));
        numeros.push(num);
    }

    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let contador = 0;

        for (; n > 0; ) {
            n = (n - (n % 10)) / 10;
            contador++;
        }

        console.log(`${numeros[i]} = ${contador} dígitos`);
    }
}

contarDigitosVariosNumeros();

/*
8. Factorial de varios números 
Entrada: 
numeros = [3, 4, 5] 
Proceso: 
• Multiplicar valores consecutivos hasta n. 
Ejemplo: 
5! = 5 × 4 × 3 × 2 × 1 = 120 
Salida: 
3! = 6   
4! = 24   
5! = 120
Seudocódigo:
Inicio
  Leer cantidad
  Para cada número hacer
     factorial ← 1
     Para j ← 1 hasta número hacer
        factorial ← factorial * j
     FinPara
     Mostrar número! = factorial
  FinPara
Fin
*/

function factorialVariosNumeros() {
    let cantidad = parseInt(prompt("Cuántos números deseas ingresar"));
    let numeros = [];

    for (let i = 0; i < cantidad; i++) {
        let num = parseInt(prompt(`Ingresa el número ${i + 1}`));
        numeros.push(num);
    }

    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let factorial = 1;

        for (let j = 1; j <= n; j++) {
            factorial = factorial * j;
        }

        console.log(`${n}! = ${factorial}`);
    }
}

factorialVariosNumeros();

/*
9. Sumas sucesivas en una lista 
Entrada: 
numeros = [2, 3, 4] 
veces = 4 
Proceso: 
• Repetir la suma de cada número veces veces. 
Salida: 
2 × 4 = 8   
3 × 4 = 12   
4 × 4 = 16
Seudocódigo:
Inicio
  Leer cantidad, veces
  Para cada número hacer
     suma ← 0
     Para j ← 1 hasta veces hacer
        suma ← suma + número
     FinPara
     Mostrar número × veces = suma
  FinPara
Fin
*/

function sumasSucesivasLista() {
    let cantidad = parseInt(prompt("Cuántos números deseas ingresar"));
    let numeros = [];
    let veces = parseInt(prompt("Cuántas veces deseas sumar cada número"));

    for (let i = 0; i < cantidad; i++) {
        let num = parseInt(prompt(`Ingresa el número ${i + 1}`));
        numeros.push(num);
    }

    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let suma = 0;

        for (let j = 0; j < veces; j++) {
            suma = suma + n;
        }

        console.log(`${n} x ${veces} = ${suma}`);
    }
}

sumasSucesivasLista();

/*
10. Restas sucesivas en una lista 
Entrada: 
numeros = [15, 22, 30] 
valor_resta = 4 
Proceso: 
• Restar repetidamente hasta que el resultado sea menor que el valor restado. 
Salida: 
15 → 3   
22 → 2   
30 → 2
Seudocódigo:
Inicio
  Leer cantidad, valorResta
  Para cada número hacer
     contador ← 0
     Mientras número ≥ valorResta hacer
        número ← número - valorResta
        contador ← contador + 1
     FinMientras
     Mostrar númeroOriginal = contador
  FinPara
Fin
*/

function restasSucesivasLista() {
    let cantidad = parseInt(prompt("Cuántos números deseas ingresar"));
    let numeros = [];
    let valorResta = parseInt(prompt("Cuál es el valor a restar"));

    for (let i = 0; i < cantidad; i++) {
        let num = parseInt(prompt(`Ingresa el número ${i + 1}`));
        numeros.push(num);
    }

    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let contador = 0;

        for (; n >= valorResta; ) {
            n = n - valorResta;
            contador++;
        }

        console.log(`${numeros[i]} = ${contador}`);
    }
}

restasSucesivasLista();
