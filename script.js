const buttons = document.querySelectorAll(".choice");

// const: Declares a variable that cannot be reassigned.

// buttons: The variable that stores our selected buttons.

// document: Represents the HTML document.

// querySelectorAll(): A DOM method that selects all HTML
// elements matching a specified CSS selector.

// ".choice": A CSS class selector that targets every HTML
// element with the class name "choice".

// NodeList: An array-like collection of DOM elements.

// DOM: Document Object Model. A representation of the HTML
// document that JavaScript can access and manipulate.

// PURPOSE: Select all three game buttons.


// console.log(buttons);

// DEBUGGING: We initially used console.log() to verify that
// JavaScript successfully selected all three buttons.

// console: An object that provides access to the browser's
// developer console.

// log(): A method that displays information in the console.

// EXPECTED RESULT: NodeList(3)

// ACTUAL RESULT: NodeList(3)

// This confirmed that JavaScript could access all three
// buttons before we attempted to make them interactive.

// We commented out this statement after successful testing.


function outputText(choice) {
    document.getElementById("humanChoice").textContent = choice;
}

// function: A keyword that declares a reusable block of code.

// outputText: The name of our function.

// choice: A parameter that receives a value when the
// function is called.

// getElementById(): A DOM method that selects an HTML
// element by its unique ID.

// "humanChoice": The ID of our paragraph in index.html.

// textContent: A property used to retrieve or modify
// the text inside an HTML element.

// = : An assignment operator that assigns the value
// on the right to the property on the left.

// PURPOSE: Display the human player's choice on the webpage.


buttons.forEach((button) => {
    button.addEventListener("click", () => {

        // console.log(button.textContent);

        // DEBUGGING: We initially used console.log() to verify
        // that each button responded to a click and returned
        // the correct text.

        // EXPECTED RESULT: Rock, Paper, or Scissors,
        // depending on which button was clicked.

        // ACTUAL RESULT: All three buttons returned
        // their corresponding text successfully.

        // This confirmed that our event listeners worked
        // before we attempted to display the choice
        // on the webpage.

        // We commented out console.log() after successful
        // testing and replaced its functionality with
        // a call to our outputText() function.

        outputText(button.textContent);
    });
});

// forEach(): A method that iterates through each item
// in our NodeList.

// button: A parameter representing the individual button
// during each iteration.

// => : Arrow function syntax.

// addEventListener(): A method that attaches an event
// listener to an HTML element.

// "click": The type of event we are listening for.

// Callback function: A function passed to another function
// or method to be executed at the appropriate time.

// button.textContent: Retrieves the text inside the
// button that was clicked.

// outputText(button.textContent): Calls our outputText
// function and passes the button's text as an argument.

// Parameter: A named variable in a function definition.

// Argument: The actual value passed into a function
// when it is called.

// PURPOSE: Detect which button the human player clicks
// and display their selection on the webpage.