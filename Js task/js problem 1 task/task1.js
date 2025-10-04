// °F = (°C × 9/5) + 32

function celsiusToFahrenheit(celsius){
    const fahrenheit = (celsius * 9 / 5) + 32;
    return fahrenheit;
}

const fahrenheit = celsiusToFahrenheit(37);
console.log("Fahrenheit is : ",fahrenheit);