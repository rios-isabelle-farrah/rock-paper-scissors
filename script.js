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


// COMMIT 3: SCORE VARIABLES

let humanScore = 0;
let computerScore = 0;

// let: Declares a variable that can be reassigned.

// We use let instead of const because the scores
// will change throughout the game.

// Number: A data type representing numerical values.

// Initialization: Assigning an initial value to a variable.

// Both score variables are initialized to zero.

// Global scope: These variables are declared outside
// our functions, allowing our functions to access them.

// PURPOSE: Store and maintain each player's score
// throughout the game.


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

// ACTUAL RESULT: The computer selection appeared
// successfully on the webpage during integrated testing.
// The independent console test was not performed.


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


// COMMIT 3: GAME LOGIC

function playRound(humanChoice, computerChoice) {

    let result;

    if (humanChoice === computerChoice) {

        result = "It's a tie!";

    } else if (
        (humanChoice === "Rock" && computerChoice === "Scissors") ||
        (humanChoice === "Paper" && computerChoice === "Rock") ||
        (humanChoice === "Scissors" && computerChoice === "Paper")
    ) {

        humanScore++;
        result = "Human wins the round!";

    } else {

        computerScore++;
        result = "Computer wins the round!";
    }

    document.getElementById("roundResult").textContent = result;

    // console.log("Human score:", humanScore);
    // console.log("Computer score:", computerScore);
}

// playRound(): Our custom function that determines
// the winner of an individual round.

// let result: Declares a variable without assigning
// an initial value. Its initial value is undefined.

// Local scope: The result variable is declared inside
// the function and is only accessible within that function.

// Conditional statement: A statement that determines
// which block of code executes based on a condition.

// if: Executes a block of code when its condition is true.

// else if: Evaluates another condition when the
// preceding condition is false.

// else: Executes when all preceding conditions are false.

// Boolean: A data type representing true or false.

// === : Strict equality comparison operator.
// Compares both the value and the data type.

// && : Logical AND operator.
// Both conditions must be true.

// || : Logical OR operator.
// At least one condition must be true.

// ++ : Increment operator.
// Increases a numerical variable by one.

// humanScore++ is equivalent to:
// humanScore = humanScore + 1;

// computerScore++ is equivalent to:
// computerScore = computerScore + 1;


// GAME RULES:

// If both players choose the same option, it is a tie.
// Neither player receives a point.

// Rock beats Scissors.
// Paper beats Rock.
// Scissors beats Paper.

// If any of the three human winning conditions are true,
// the human receives one point.

// If the round is not a tie and the human did not win,
// the computer must have won because both choices are valid.

// The result variable stores the appropriate announcement.

// JavaScript displays the announcement inside the
// HTML paragraph with the ID "roundResult".

// PURPOSE: Determine the winner of each round,
// increment the winning player's score,
// and announce the round's outcome.


// DEBUGGING: We originally used two console.log()
// statements to monitor the score variables before
// implementing the live scoreboard.

// EXPECTED RESULT:
// Human wins: humanScore increases by one.
// Computer wins: computerScore increases by one.
// Tie: Neither score changes.

// ACTUAL RESULT: Game logic and score variables
// worked as intended during testing.

// We commented out the console.log() statements
// after successfully verifying the score variables.

// We are now displaying the scores directly on the
// webpage using our updateScoreboard() function.


// COMMIT 4: LIVE SCOREBOARD

function updateScoreboard() {
    document.getElementById("humanScore").textContent = humanScore;

    document.getElementById("computerScore").textContent = computerScore;
}

// updateScoreboard: The name of our custom function.

// This function does not require parameters because
// humanScore and computerScore are globally scoped
// variables that the function can already access.

// getElementById("humanScore"): Selects the HTML span
// element responsible for displaying the human score.

// getElementById("computerScore"): Selects the HTML span
// element responsible for displaying the computer score.

// textContent: Updates the text inside each HTML element.

// JavaScript automatically converts the numerical
// score values into text when assigning them to textContent.

// DOM manipulation: Using JavaScript to access and
// modify elements within an HTML document.

// State: Information that represents the current
// condition of an application.

// Our score variables represent part of the game's state.

// The scoreboard is the visual representation
// of that state.

// Updating a JavaScript variable does not automatically
// update its corresponding HTML element.

// We must explicitly update the DOM whenever
// the score variables change.

// Separation of concerns: Organizing code so that
// different functions have distinct responsibilities.

// playRound() handles game logic and score calculation.

// updateScoreboard() handles displaying the scores.

// Keeping these responsibilities separate makes our
// code easier to understand, maintain, and reuse.

// We will also reuse updateScoreboard() when we
// implement the reset button in Commit 6.

// PURPOSE: Synchronize the visible scoreboard with
// the current values of our score variables.


// TESTING THE LIVE SCOREBOARD:

// EXPECTED RESULT:
// Human wins: Visible human score increases by one.
// Computer wins: Visible computer score increases by one.
// Tie: Both visible scores remain unchanged.

// ACTUAL RESULT: The live scoreboard worked as intended
// during testing.


// COMMIT 5: TWO POINTS TO WIN

function twoPointsWin() {

    if (humanScore >= 2 || computerScore >= 2) {

        if (humanScore >= 2) {

            document.getElementById("gameResult").textContent =
                "You win the game!";

        } else {

            document.getElementById("gameResult").textContent =
                "Computer wins the game!";
        }

        buttons.forEach((button) => {
            button.disabled = true;
        });

        // console.log("Game over!");
        // console.log("Final human score:", humanScore);
        // console.log("Final computer score:", computerScore);
    }
}

// twoPointsWin: The name of our custom function.

// >= : Greater than or equal to comparison operator.

// humanScore >= 2: Checks whether the human player's
// score has reached or exceeded two points.

// computerScore >= 2: Checks whether the computer
// player's score has reached or exceeded two points.

// || : Logical OR operator.

// The outer if statement checks whether either player
// has reached the winning score of two points.

// Nested conditional: A conditional statement located
// inside another conditional statement.

// The inner if statement determines which player won
// after the outer condition confirms the game is over.

// We use >= instead of === as a defensive programming
// practice so that the condition would still work if
// a score somehow exceeded two points.

// Defensive programming: Writing code that anticipates
// unexpected conditions and handles them appropriately.

// getElementById("gameResult"): Selects the HTML heading
// responsible for displaying the overall game status.

// textContent: Replaces the initial "Let's rumble!"
// message with the appropriate winner announcement.

// buttons.forEach(): Iterates through all three
// Rock, Paper, and Scissors buttons.

// disabled: A Boolean property of an HTML button
// that controls whether the button can be interacted with.

// true: A Boolean value representing a true condition.

// false: A Boolean value representing a false condition.

// button.disabled = true:
// Disables the individual button.

// button.disabled = false:
// Enables the individual button.

// We will use false when implementing the reset
// functionality in Commit 6.

// Our buttons NodeList only contains elements with
// the class "choice".

// The reset button does not have that class,
// so it remains enabled.

// The final scores and selections remain visible
// because this function does not clear or reset them.

// PURPOSE: Determine the overall winner, announce
// the result, and prevent additional rounds after
// either player reaches two points.


// TESTING THE WINNING CONDITION:

// DEBUGGING: The three commented console.log()
// statements can be uncommented to verify that
// the game ends with the correct final scores.

// EXPECTED RESULT:
// Human reaches two points: Human wins the game.
// Computer reaches two points: Computer wins the game.
// All three choice buttons become disabled.
// The final scores remain visible.
// The final selections remain visible.
// The reset button remains enabled.

// ACTUAL RESULT: Pending testing.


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

        // ACTUAL RESULT: Computer selections successfully
        // appeared on the webpage during integrated testing.

        outputText(humanChoice, computerChoice);

        playRound(humanChoice, computerChoice);

        updateScoreboard();

        twoPointsWin();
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

// playRound(humanChoice, computerChoice): Calls our
// game logic function and passes both selections
// so it can determine the winner.

// updateScoreboard(): Calls our scoreboard function
// after the score variables have been updated.

// twoPointsWin(): Checks whether either player has
// reached the winning score after the round is complete.

// The order of our function calls is important.

// We call playRound() before updateScoreboard()
// so the scoreboard displays the newly calculated scores.

// We call twoPointsWin() after updateScoreboard()
// so the final score is displayed when the game ends.


// ORDER OF EXECUTION:

// 1. Detect the human player's click.
// 2. Capture the human player's selection.
// 3. Generate the computer player's selection.
// 4. Display both selections on the webpage.
// 5. Determine the winner of the round.
// 6. Increment the appropriate score variable.
// 7. Display the round result.
// 8. Update the visible scoreboard.
// 9. Check whether either player has reached two points.
// 10. If a player has won, announce the overall winner
//     and disable the three choice buttons.

// PURPOSE: Execute one complete round of the game,
// update the scoreboard, and determine whether
// the game should end.