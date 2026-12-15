// 

const buttons = document.querySelectorAll(".choice");

// const: Declares a variable that cannot be reassigned.

// buttons: Stores our selected buttons.

// document: Represents the HTML document.

// querySelectorAll(): A DOM method that selects all HTML
// elements matching a specified CSS selector.

// ".choice": Targets elements with the class name "choice".

// NodeList: An array-like collection of DOM elements.

// DOM: Document Object Model. A representation of the HTML
// document that JavaScript can access and manipulate.

// PURPOSE: Select all three game buttons.


// console.log(buttons);

// DEBUGGING: Verify that JavaScript selected all three buttons.

// console: Provides access to the browser's developer console.

// log(): Displays information in the console.

// EXPECTED RESULT: NodeList(3)
// ACTUAL RESULT: NodeList(3)

// This confirmed that JavaScript could access all three
// buttons before we made them interactive.


// COMMIT 2: COMPUTER SELECTION

const choices = ["Rock", "Paper", "Scissors"];

// choices: Stores all possible game choices.

// Array: A data structure that stores an ordered
// collection of values.

// []: Square brackets used to create an array.

// String: A data type representing text.

// Index: The numerical position of an element in an array.

// JavaScript uses zero-based indexing.

// choices[0] is "Rock"
// choices[1] is "Paper"
// choices[2] is "Scissors"

// PURPOSE: Store the possible computer selections.


function random() {
    const randomIndex = Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
}

// function: Declares a reusable block of code.

// random: The name of our custom function.

// Math: A built-in JavaScript object containing
// mathematical properties and methods.

// Math.random(): Generates a random decimal number
// greater than or equal to 0 and less than 1.

// choices.length: Returns the number of elements
// in our array, which is 3.

// * : The multiplication operator.

// Multiplying Math.random() by choices.length gives
// us a random decimal between 0 and less than 3.

// Math.floor(): Rounds a number down to the nearest integer.

// EXAMPLES:
// Math.floor(0.72) returns 0.
// Math.floor(1.85) returns 1.
// Math.floor(2.96) returns 2.

// randomIndex: Stores the randomly generated integer.

// choices[randomIndex]: Retrieves the array element
// at the randomly generated index.

// return: Ends the function and sends a value back
// to wherever the function was called.

// PURPOSE: Randomly select and return one of the
// three possible computer choices.


// console.log(random());

// DEBUGGING: This statement can be uncommented to
// independently test our random() function.

// EXPECTED RESULT: Rock, Paper, or Scissors.
// ACTUAL RESULT: Pending testing.


function outputText(humanChoice, computerChoice) {
    document.getElementById("humanChoice").textContent =
        "You chose: " + humanChoice;

    document.getElementById("computerChoice").textContent =
        "Computer chose: " + computerChoice;
}

// outputText: The name of our function.

// humanChoice and computerChoice: Parameters that receive
// values when the function is called.

// getElementById(): A DOM method that selects an HTML
// element using its unique ID.

// textContent: A property used to retrieve or modify
// the text inside an HTML element.

// = : An assignment operator that assigns the value
// on the right to the property on the left.

// + : When used with strings, joins strings together.

// String concatenation: Combining two or more strings.

// EXAMPLE:
// "You chose: " + "Rock" produces "You chose: Rock"

// PREVIOUS FUNCTIONALITY: This function originally
// displayed only the human player's choice.

// UPDATED FUNCTIONALITY: This function now accepts
// two parameters and displays both players' choices.

// PURPOSE: Display both selections on the webpage.


buttons.forEach((button) => {
    button.addEventListener("click", () => {

        // console.log(button.textContent);

        // DEBUGGING: We initially used console.log()
        // to verify that each button responded to a click.

        // EXPECTED RESULT: Rock, Paper, or Scissors.
        // ACTUAL RESULT: All three buttons worked.

        // This confirmed that our event listeners
        // successfully captured the human player's choice.

        const humanChoice = button.textContent;
        const computerChoice = random();

        // console.log(humanChoice, computerChoice);

        // DEBUGGING: This statement can be uncommented
        // to verify that both choices are being captured.

        // EXPECTED RESULT: Two valid game choices.
        // ACTUAL RESULT: Pending testing.

        outputText(humanChoice, computerChoice);
    });
});

// forEach(): Iterates through each item in our NodeList.

// button: A parameter representing the individual button
// during each iteration.

// => : Arrow function syntax.

// addEventListener(): Attaches an event listener
// to an HTML element.

// "click": The type of event we are listening for.

// Callback function: A function passed to another function
// or method to be executed at the appropriate time.

// button.textContent: Retrieves the text inside
// the clicked button.

// humanChoice: Stores the human player's selection.

// computerChoice: Stores the value returned by random().

// Function call: Executes a function by writing its
// name followed by parentheses.

// Parameter: A named variable in a function definition.

// Argument: The actual value passed into a function
// when it is called.

// outputText(humanChoice, computerChoice): Calls our
// function and passes both selections as arguments.

// PURPOSE: Capture the human player's choice, generate
// a random computer choice, and display both selections.