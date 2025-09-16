/*
Scrivi un programma che stampi i numeri da 1 a 100,
ma per i multipli di 3 stampi “Fizz” al posto del numero e per i multipli di 5 stampi Buzz.
Per i numeri che sono sia multipli di 3 che di 5 stampi FizzBuzz.

*/


// ciclo for, che parte da 1 e arriva a 100 incluso
for(i=1; i<=100; i++) {
    
    // inizializzo una variabile vuota per i messaggi
    let message = "";

    // se il numero è divisibile sia per 3 che per 5, allora è Fizzbuzz
    if (i % 3 === 0 && i % 5 === 0){
       message = "FizzBuzz";
    }
    // se il numero è divisibile per 3, allora è Fizz
    else if (i % 3 === 0){
        message = "Fizz";

    // se il numero è divisibile per 5, allora è Buzz
    } else if (i % 5 === 0){
       message =  "Buzz";
    }
    // quando non è divisibile per 5 o per 3, risulta solo il numero
    else {
        message = i;
    }

    // stampa del numero con il risultato quando presente 
    console.log(message)

}