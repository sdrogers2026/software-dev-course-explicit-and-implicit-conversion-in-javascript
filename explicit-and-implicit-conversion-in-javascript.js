/*

Part 1: Debugging Challenge
The JavaScript code below contains intentional bugs related to type conversion.
Please do the following:
  - Run the script to observe unexpected outputs.
  - Debug and fix the errors using explicit type conversion methods like  Number() ,  String() , or    Boolean()  where necessary.
  - Annotate the code with comments explaining why the fix works.

Part 2: Write Your Own Examples
Write their own code that demonstrates:
  - One example of implicit type conversion.
  - One example of explicit type conversion.

  *We encourage you to:
Include at least one edge case, like NaN, undefined, or null .
Use console.log() to clearly show the before-and-after type conversions.

*/


let result = "5" - 2;
console.log("The result is: " + result);

let isValid = "false" === "true";

if (isValid) {
    console.log("This is valid!");
} else {
    console.log("This is invalid!");
}


let age = "25";
let totalAge = Number(age) + 5;
console.log("Total Age: " + totalAge);


// Implicit conversion: JavaScript automatically converts the number to a string.
let numberValue = 5;
let stringValue = "10";

console.log("Before implicit conversion:", numberValue, typeof numberValue);
console.log("Before implicit conversion:", stringValue, typeof stringValue);

let implicitResult = numberValue + stringValue;

console.log("After implicit conversion:", implicitResult, typeof implicitResult);


// Explicit conversion: Number() intentionally converts the string into a number.
let numberText = "42";

console.log("Before explicit conversion:", numberText, typeof numberText);

let explicitResult = Number(numberText);

console.log("After explicit conversion:", explicitResult, typeof explicitResult);


// Edge case: A string that cannot be converted into a number becomes NaN.
let invalidNumber = "hello";

console.log("Before edge-case conversion:", invalidNumber, typeof invalidNumber);

let nanResult = Number(invalidNumber);

console.log("After edge-case conversion:", nanResult, typeof nanResult);
