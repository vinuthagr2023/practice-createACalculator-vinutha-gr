const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

//Absolute Value Calculation: Given any number, return its absolute
function absCalc(number)
{
    return Math.abs(number);
}
// Power Calculation: Calculate and return the value of a base raised to a specific power.
function powerCalc(x,y)
{
    return Math.pow(x,y);
}
//  Square Root Finder: Calculate the square root of a number.
function sqrtCalc(number)
{
    return Math.sqrt(number);
}

 /*Maximum and Minimum Finder: From a given set of numbers,
determine the largest and smallest values. */

function maxMinCalc(array)
{
   // let maxValue,minValue;
  return {
maxValue : Math.max(...array),
minValue : Math.min(...array)
   };
}

//Random Number Generator: Generate a random integer within a specified range.
function randomCalc(max,min)
{
     return Math.floor(Math.random() * (max - min + 1)) + min;
}

//● Custom Rounding: Round a number to a specified number of decimal places.
function roundNumber(number,decimals)
{
    let factor = Math.pow(10, decimals);
    return Math.round(number * factor) / factor;
}
console.log(absCalc(-35.8));
console.log(powerCalc(2,3));
console.log(sqrtCalc(16));
const result = maxMinCalc([2,7,8,1,2]);
console.log(result);
console.log(randomCalc(10,2));
console.log(roundNumber(12.67,2));

// ---------- CALCULATOR MENU ----------
function calculator() {
    rl.question(
        "\nChoose operation:\n" +
        "1. Absolute Value\n" +
        "2. Power\n" +
        "3. Square Root\n" +
        "4. Max & Min\n" +
        "5. Random Number\n" +
        "6. Round Number\n" +
        "Enter choice: ",
        
        function(choice) {

            if (choice === "1") {
                rl.question("Enter number: ", (num) => {
                    console.log(absCalc(Number(num)));
                    rl.close();
                });
            }

            else if (choice === "2") {
                rl.question("Enter base: ", (base) => {
                    rl.question("Enter power: ", (exp) => {
                        console.log(powerCalc(Number(base), Number(exp)));
                        rl.close();
                    });
                });
            }

            else if (choice === "3") {
                rl.question("Enter number: ", (num) => {
                    console.log(sqrtCalc(Number(num)));
                    rl.close();
                });
            }

            else if (choice === "4") {
                rl.question("Enter numbers (comma separated): ", (input) => {
                    let arr = input.split(",").map(Number);
                    console.log(maxMinCalc(arr));
                    rl.close();
                });
            }

            else if (choice === "5") {
                rl.question("Enter min: ", (min) => {
                    rl.question("Enter max: ", (max) => {
                        console.log(randomCalc(Number(min), Number(max)));
                        rl.close();
                    });
                });
            }

            else if (choice === "6") {
                rl.question("Enter number: ", (num) => {
                    rl.question("Enter decimals: ", (decimals) => {
                        console.log(roundNumber(Number(num),Number(decimals)));
                    rl.close();
                   });
                });
            }

            else {
                console.log("Invalid choice");
                rl.close();
            }
        }
    );
}

calculator();