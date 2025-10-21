//1: Saludo personalizado. Crea función llamada saludar que acepte un nombre como argumento y devuelva un mensaje de saludo como: "¡Hola, [nombre]!".

function saludar(nombre) {    
    return Hola,  + nombre;   
}

console.log(saludar(pepe))

//2: Suma de dos números. Crea una función llamada suma que acepte dos números y devuelva la suma de estos.

function suma(num1, num2) {
    return num1 + num2;
}

console.log(suma(3,2));

//3: Números pares Escribe una función llamada esPar que reciba un número y devuelva true si el número es par o false si es impar.

function esPar(numero) {   

    if (numero / 2) {

    } 

}

// 4: Mayor de tres números Escribe una función llamada mayorDeTres que reciba tres números como argumentos y devuelva el número mayor.


function mayorDeTres(a, b, c) {
    if (a > b && a > c) {
        return a;
    } else if ( b > a && b > c) {
        return b;
    } else {
        return c;
    }

}
console.log(mayorDeTres (1,4,5));


// 5: Conversión de grados Celsius a Fahrenheit. Crea una función llamada celsiusAFahrenheit que convierta una temperatura de grados Celsius a Fahrenheit usando la fórmula: F = (C * 9/5) + 32.