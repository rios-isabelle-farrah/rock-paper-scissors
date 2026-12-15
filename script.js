// // COMMIT 1: HUMAN PLAYER SELECTION

// const buttons = document.querySelectorAll(".choice");

// // const: Declares a variable that cannot be reassigned.

// // buttons: Stores our selected buttons.

// // document: Represents the HTML document.

// // querySelectorAll(): A DOM method that selects all HTML
// // elements matching a specified CSS selector.

// // ".choice": Targets elements with the class name "choice".

// // NodeList: An array-like collection of DOM elements.

// // DOM: Document Object Model. A representation of the HTML
// // document that JavaScript can access and manipulate.

// // PURPOSE: Select all three game buttons.


// // console.log(buttons);

// // DEBUGGING: Verify that JavaScript selected all three buttons.

// // console: Provides access to the browser's developer console.

// // log(): Displays information in the console.

// // EXPECTED RESULT: NodeList(3)
// // ACTUAL RESULT: NodeList(3)

// // This confirmed that JavaScript could access all three
// // buttons before we made them interactive.


// // COMMIT 2: COMPUTER SELECTION

// const choices = ["Rock", "Paper", "Scissors"];

// // choices: Stores all possible game choices.

// // Array: A data structure that stores an ordered
// // collection of values.

// // []: Square brackets used to create an array.

// // String: A data type representing text.

// // Index: The numerical position of an element in an array.

// // JavaScript uses zero-based indexing.

// // choices[0] is "Rock"
// // choices[1] is "Paper"
// // choices[2] is "Scissors"

// // PURPOSE: Store the possible computer selections.


// // COMMIT 3: SCORE VARIABLES

// let humanScore = 0;
// let computerScore = 0;

// // let: Declares a variable that can be reassigned.

// // We use let instead of const because the scores
// // will change throughout the game.

// // Number: A data type representing numerical values.

// // Initialization: Assigning an initial value to a variable.

// // Both score variables are initialized to zero.

// // Global scope: These variables are declared outside
// // our functions, allowing our functions to access them.

// // PURPOSE: Store and maintain each player's score
// // throughout the game.


// function random() {
//     const randomIndex = Math.floor(Math.random() * choices.length);

//     return choices[randomIndex];
// }

// // function: Declares a reusable block of code.

// // random: The name of our custom function.

// // Math: A built-in JavaScript object containing
// // mathematical properties and methods.

// // Math.random(): Generates a random decimal number
// // greater than or equal to 0 and less than 1.

// // choices.length: Returns the number of elements
// // in our array, which is 3.

// // * : The multiplication operator.

// // Multiplying Math.random() by choices.length gives
// // us a random decimal between 0 and less than 3.

// // Math.floor(): Rounds a number down to the nearest integer.

// // EXAMPLES:
// // Math.floor(0.72) returns 0.
// // Math.floor(1.85) returns 1.
// // Math.floor(2.96) returns 2.

// // randomIndex: Stores the randomly generated integer.

// // choices[randomIndex]: Retrieves the array element
// // at the randomly generated index.

// // return: Ends the function and sends a value back
// // to wherever the function was called.

// // PURPOSE: Randomly select and return one of the
// // three possible computer choices.


// // console.log(random());

// // DEBUGGING: This statement can be uncommented to
// // independently test our random() function.

// // EXPECTED RESULT: Rock, Paper, or Scissors.

// // ACTUAL RESULT: The computer selection appeared
// // successfully on the webpage during integrated testing.
// // The independent console test was not performed.


// function outputText(humanChoice, computerChoice) {
//     document.getElementById("humanChoice").textContent =
//         "You chose: " + humanChoice;

//     document.getElementById("computerChoice").textContent =
//         "Computer chose: " + computerChoice;
// }

// // outputText: The name of our function.

// // humanChoice and computerChoice: Parameters that receive
// // values when the function is called.

// // getElementById(): A DOM method that selects an HTML
// // element using its unique ID.

// // textContent: A property used to retrieve or modify
// // the text inside an HTML element.

// // = : An assignment operator that assigns the value
// // on the right to the property on the left.

// // + : When used with strings, joins strings together.

// // String concatenation: Combining two or more strings.

// // EXAMPLE:
// // "You chose: " + "Rock" produces "You chose: Rock"

// // PREVIOUS FUNCTIONALITY: This function originally
// // displayed only the human player's choice.

// // UPDATED FUNCTIONALITY: This function now accepts
// // two parameters and displays both players' choices.

// // PURPOSE: Display both selections on the webpage.


// // COMMIT 3: GAME LOGIC

// function playRound(humanChoice, computerChoice) {

//     let result;

//     if (humanChoice === computerChoice) {

//         result = "It's a tie!";

//     } else if (
//         (humanChoice === "Rock" && computerChoice === "Scissors") ||
//         (humanChoice === "Paper" && computerChoice === "Rock") ||
//         (humanChoice === "Scissors" && computerChoice === "Paper")
//     ) {

//         humanScore++;
//         result = "Human wins the round!";

//     } else {

//         computerScore++;
//         result = "Computer wins the round!";
//     }

//     document.getElementById("roundResult").textContent = result;

//     // console.log("Human score:", humanScore);
//     // console.log("Computer score:", computerScore);
// }

// // playRound(): Our custom function that determines
// // the winner of an individual round.

// // let result: Declares a variable without assigning
// // an initial value. Its initial value is undefined.

// // Local scope: The result variable is declared inside
// // the function and is only accessible within that function.

// // Conditional statement: A statement that determines
// // which block of code executes based on a condition.

// // if: Executes a block of code when its condition is true.

// // else if: Evaluates another condition when the
// // preceding condition is false.

// // else: Executes when all preceding conditions are false.

// // Boolean: A data type representing true or false.

// // === : Strict equality comparison operator.
// // Compares both the value and the data type.

// // && : Logical AND operator.
// // Both conditions must be true.

// // || : Logical OR operator.
// // At least one condition must be true.

// // ++ : Increment operator.
// // Increases a numerical variable by one.

// // humanScore++ is equivalent to:
// // humanScore = humanScore + 1;

// // computerScore++ is equivalent to:
// // computerScore = computerScore + 1;


// // GAME RULES:

// // If both players choose the same option, it is a tie.
// // Neither player receives a point.

// // Rock beats Scissors.
// // Paper beats Rock.
// // Scissors beats Paper.

// // If any of the three human winning conditions are true,
// // the human receives one point.

// // If the round is not a tie and the human did not win,
// // the computer must have won because both choices are valid.

// // The result variable stores the appropriate announcement.

// // JavaScript displays the announcement inside the
// // HTML paragraph with the ID "roundResult".

// // PURPOSE: Determine the winner of each round,
// // increment the winning player's score,
// // and announce the round's outcome.


// // DEBUGGING: We originally used two console.log()
// // statements to monitor the score variables before
// // implementing the live scoreboard.

// // EXPECTED RESULT:
// // Human wins: humanScore increases by one.
// // Computer wins: computerScore increases by one.
// // Tie: Neither score changes.

// // ACTUAL RESULT: Game logic and score variables
// // worked as intended during testing.

// // We commented out the console.log() statements
// // after successfully verifying the score variables.

// // We are now displaying the scores directly on the
// // webpage using our updateScoreboard() function.


// // COMMIT 4: LIVE SCOREBOARD

// function updateScoreboard() {
//     document.getElementById("humanScore").textContent = humanScore;

//     document.getElementById("computerScore").textContent = computerScore;
// }

// // updateScoreboard: The name of our custom function.

// // This function does not require parameters because
// // humanScore and computerScore are globally scoped
// // variables that the function can already access.

// // getElementById("humanScore"): Selects the HTML span
// // element responsible for displaying the human score.

// // getElementById("computerScore"): Selects the HTML span
// // element responsible for displaying the computer score.

// // textContent: Updates the text inside each HTML element.

// // JavaScript automatically converts the numerical
// // score values into text when assigning them to textContent.

// // DOM manipulation: Using JavaScript to access and
// // modify elements within an HTML document.

// // State: Information that represents the current
// // condition of an application.

// // Our score variables represent part of the game's state.

// // The scoreboard is the visual representation
// // of that state.

// // Updating a JavaScript variable does not automatically
// // update its corresponding HTML element.

// // We must explicitly update the DOM whenever
// // the score variables change.

// // Separation of concerns: Organizing code so that
// // different functions have distinct responsibilities.

// // playRound() handles game logic and score calculation.

// // updateScoreboard() handles displaying the scores.

// // Keeping these responsibilities separate makes our
// // code easier to understand, maintain, and reuse.

// // We now also reuse updateScoreboard() inside
// // our resetGame() function in Commit 6.

// // PURPOSE: Synchronize the visible scoreboard with
// // the current values of our score variables.


// // TESTING THE LIVE SCOREBOARD:

// // EXPECTED RESULT:
// // Human wins: Visible human score increases by one.
// // Computer wins: Visible computer score increases by one.
// // Tie: Both visible scores remain unchanged.

// // ACTUAL RESULT: The live scoreboard worked as intended
// // during testing.


// // COMMIT 5: TWO POINTS TO WIN

// function twoPointsWin() {

//     if (humanScore >= 2 || computerScore >= 2) {

//         if (humanScore >= 2) {

//             document.getElementById("gameResult").textContent =
//                 "You win the game!";

//         } else {

//             document.getElementById("gameResult").textContent =
//                 "Computer wins the game!";
//         }

//         buttons.forEach((button) => {
//             button.disabled = true;
//         });

//         // console.log("Game over!");
//         // console.log("Final human score:", humanScore);
//         // console.log("Final computer score:", computerScore);
//     }
// }

// // twoPointsWin: The name of our custom function.

// // >= : Greater than or equal to comparison operator.

// // humanScore >= 2: Checks whether the human player's
// // score has reached or exceeded two points.

// // computerScore >= 2: Checks whether the computer
// // player's score has reached or exceeded two points.

// // || : Logical OR operator.

// // The outer if statement checks whether either player
// // has reached the winning score of two points.

// // Nested conditional: A conditional statement located
// // inside another conditional statement.

// // The inner if statement determines which player won
// // after the outer condition confirms the game is over.

// // We use >= instead of === as a defensive programming
// // practice so that the condition would still work if
// // a score somehow exceeded two points.

// // Defensive programming: Writing code that anticipates
// // unexpected conditions and handles them appropriately.

// // getElementById("gameResult"): Selects the HTML heading
// // responsible for displaying the overall game status.

// // textContent: Replaces the initial "Let's rumble!"
// // message with the appropriate winner announcement.

// // buttons.forEach(): Iterates through all three
// // Rock, Paper, and Scissors buttons.

// // disabled: A Boolean property of an HTML button
// // that controls whether the button can be interacted with.

// // true: A Boolean value representing a true condition.

// // false: A Boolean value representing a false condition.

// // button.disabled = true:
// // Disables the individual button.

// // button.disabled = false:
// // Enables the individual button.

// // We now use false inside our resetGame() function
// // to restore the player's ability to play.

// // Our buttons NodeList only contains elements with
// // the class "choice".

// // The reset button does not have that class,
// // so it remains enabled.

// // The final scores and selections remain visible
// // because this function does not clear or reset them.

// // PURPOSE: Determine the overall winner, announce
// // the result, and prevent additional rounds after
// // either player reaches two points.


// // TESTING THE WINNING CONDITION:

// // DEBUGGING: The three commented console.log()
// // statements can be uncommented to verify that
// // the game ends with the correct final scores.

// // EXPECTED RESULT:
// // Human reaches two points: Human wins the game.
// // Computer reaches two points: Computer wins the game.
// // All three choice buttons become disabled.
// // The final scores remain visible.
// // The final selections remain visible.
// // The reset button remains enabled.

// // ACTUAL RESULT: The human winning condition was
// // successfully tested. The human won at two points.

// // The computer winning condition and remaining
// // behaviors will be verified during final testing.

// // The reset button was not yet functional during
// // Commit 5 because its event listener had not
// // been implemented.


// // COMMIT 6: RESET GAME

// function resetGame() {

//     humanScore = 0;
//     computerScore = 0;

//     updateScoreboard();

//     document.getElementById("humanChoice").textContent = "";

//     document.getElementById("computerChoice").textContent = "";

//     document.getElementById("roundResult").textContent = "";

//     document.getElementById("gameResult").textContent =
//         "Let's rumble!";

//     buttons.forEach((button) => {
//         button.disabled = false;
//     });

//     // console.log("Game reset!");
//     // console.log("Human score:", humanScore);
//     // console.log("Computer score:", computerScore);
// }

// // resetGame: The name of our custom function.

// // This function restores the game to its initial state.

// // humanScore = 0:
// // Reassigns the human score variable to zero.

// // computerScore = 0:
// // Reassigns the computer score variable to zero.

// // Reassignment: Changing the value stored in
// // an existing variable.

// // We can reassign these variables because they
// // were originally declared using let.

// // We do not declare them again because the variables
// // already exist in the global scope.

// // updateScoreboard(): Calls our existing function
// // to display the newly reset score values.

// // Function reusability: The ability to call an existing
// // function whenever its functionality is needed.

// // We originally created updateScoreboard() to display
// // the scores after each round.

// // We can now reuse that same function to display
// // the scores after resetting the game.

// // DRY: Don't Repeat Yourself.

// // DRY is a programming principle that encourages
// // developers to avoid unnecessary duplication of code.

// // Reusing updateScoreboard() allows us to update
// // the scoreboard without duplicating its code.

// // If we ever change how our scoreboard works,
// // we only need to modify updateScoreboard().


// // CLEARING THE PREVIOUS ROUND:

// // "" : An empty string.

// // An empty string is a string containing zero characters.

// // Assigning an empty string to textContent removes
// // the visible text inside an HTML element.

// // We clear the humanChoice, computerChoice,
// // and roundResult elements individually.

// // We are clearing their text content without
// // removing the HTML elements themselves.

// // This allows those elements to be reused
// // when the next game begins.

// // We do not reuse outputText() for this operation
// // because outputText() adds descriptive prefixes
// // to the selections.

// // For example, outputText("", "") would display:

// // You chose:
// // Computer chose:

// // We want those elements to be completely empty
// // when the game is reset.


// // RESTORING THE GAME ANNOUNCEMENT:

// // We assign "Let's rumble!" to the textContent
// // of the gameResult element.

// // This restores the original announcement that
// // appears when the webpage first loads.


// // RE-ENABLING THE CHOICE BUTTONS:

// // buttons.forEach(): Iterates through all three
// // choice buttons in our NodeList.

// // button.disabled = false:
// // Restores the player's ability to click each button.

// // This reverses the disabled state established
// // by our twoPointsWin() function.

// // The existing event listeners remain attached
// // to the buttons when they are disabled.

// // Therefore, we do not need to create new event
// // listeners when the buttons are re-enabled.

// // PURPOSE: Restore the game's initial state
// // without requiring the webpage to be refreshed.


// // TESTING THE RESET FUNCTION:

// // DEBUGGING: The three commented console.log()
// // statements can be uncommented to verify that
// // resetGame() executes and resets both score variables.

// // EXPECTED RESULT:
// // Human score returns to zero.
// // Computer score returns to zero.
// // Both visible scores return to zero.
// // Both previous selections disappear.
// // The previous round result disappears.
// // "Let's rumble!" is displayed.
// // All three choice buttons are enabled.
// // A new game can begin immediately.
// // The reset button works during an active game.
// // The reset button works after a game has ended.

// // ACTUAL RESULT: Pending testing.


// // CHOICE BUTTON EVENT LISTENERS

// buttons.forEach((button) => {
//     button.addEventListener("click", () => {

//         // console.log(button.textContent);

//         // DEBUGGING: We initially used console.log()
//         // to verify that each button responded to a click.

//         // EXPECTED RESULT: Rock, Paper, or Scissors.
//         // ACTUAL RESULT: All three buttons worked.

//         // This confirmed that our event listeners
//         // successfully captured the human player's choice.

//         const humanChoice = button.textContent;
//         const computerChoice = random();

//         // console.log(humanChoice, computerChoice);

//         // DEBUGGING: This statement can be uncommented
//         // to verify that both choices are being captured.

//         // EXPECTED RESULT: Two valid game choices.

//         // ACTUAL RESULT: Computer selections successfully
//         // appeared on the webpage during integrated testing.

//         outputText(humanChoice, computerChoice);

//         playRound(humanChoice, computerChoice);

//         updateScoreboard();

//         twoPointsWin();
//     });
// });

// // forEach(): Iterates through each item in our NodeList.

// // button: A parameter representing the individual button
// // during each iteration.

// // => : Arrow function syntax.

// // addEventListener(): Attaches an event listener
// // to an HTML element.

// // "click": The type of event we are listening for.

// // Callback function: A function passed to another function
// // or method to be executed at the appropriate time.

// // button.textContent: Retrieves the text inside
// // the clicked button.

// // humanChoice: Stores the human player's selection.

// // computerChoice: Stores the value returned by random().

// // Function call: Executes a function by writing its
// // name followed by parentheses.

// // Parameter: A named variable in a function definition.

// // Argument: The actual value passed into a function
// // when it is called.

// // outputText(humanChoice, computerChoice): Calls our
// // function and passes both selections as arguments.

// // playRound(humanChoice, computerChoice): Calls our
// // game logic function and passes both selections
// // so it can determine the winner.

// // updateScoreboard(): Calls our scoreboard function
// // after the score variables have been updated.

// // twoPointsWin(): Checks whether either player has
// // reached the winning score after the round is complete.

// // The order of our function calls is important.

// // We call playRound() before updateScoreboard()
// // so the scoreboard displays the newly calculated scores.

// // We call twoPointsWin() after updateScoreboard()
// // so the final score is displayed when the game ends.


// // ORDER OF EXECUTION FOR A ROUND:

// // 1. Detect the human player's click.
// // 2. Capture the human player's selection.
// // 3. Generate the computer player's selection.
// // 4. Display both selections on the webpage.
// // 5. Determine the winner of the round.
// // 6. Increment the appropriate score variable.
// // 7. Display the round result.
// // 8. Update the visible scoreboard.
// // 9. Check whether either player has reached two points.
// // 10. If a player has won, announce the overall winner
// //     and disable the three choice buttons.

// // PURPOSE: Execute one complete round of the game,
// // update the scoreboard, and determine whether
// // the game should end.


// // COMMIT 6: RESET BUTTON EVENT LISTENER

// const resetButton = document.getElementById("resetButton");

// // resetButton: Stores a reference to the HTML
// // button responsible for resetting the game.

// // getElementById("resetButton"): Selects the HTML
// // element with the unique ID "resetButton".

// // We use const because the reference to this
// // HTML element does not need to be reassigned.


// // console.log(resetButton);

// // DEBUGGING: This statement can be uncommented
// // to verify that JavaScript selected the reset button.

// // EXPECTED RESULT: The reset button HTML element.

// // ACTUAL RESULT: Independent console test not yet performed.


// resetButton.addEventListener("click", resetGame);

// // addEventListener(): Attaches an event listener
// // to our reset button.

// // "click": Specifies the event that triggers
// // the reset functionality.

// // resetGame: A reference to our resetGame function.

// // Function reference: Passing a function itself
// // so that it can be executed later.

// // Function invocation: Executing a function
// // by including parentheses after its name.

// // resetGame is a function reference.

// // resetGame() is a function invocation.

// // We pass resetGame without parentheses because
// // we want the browser to execute the function
// // when the reset button is clicked.

// // If we passed resetGame() instead, JavaScript
// // would execute the function immediately while
// // setting up the event listener.

// // Our reset button has its own independent
// // event listener.

// // It is not included in the NodeList containing
// // the three choice buttons.

// // Therefore, disabling the choice buttons
// // does not disable the reset button.

// // This allows the human player to reset the
// // game at any point during gameplay or after
// // either player has won.


// // ORDER OF EXECUTION FOR RESETTING THE GAME:

// // 1. Detect a click on the reset button.
// // 2. Execute the resetGame() function.
// // 3. Reset both score variables to zero.
// // 4. Update the visible scoreboard.
// // 5. Clear both players' previous selections.
// // 6. Clear the previous round result.
// // 7. Restore the "Let's rumble!" announcement.
// // 8. Re-enable all three choice buttons.
// // 9. Wait for the human player's next selection.

// // PURPOSE: Allow the player to start a new game
// // without refreshing the webpage.


// // FINAL APPLICATION STRUCTURE:

// // random():
// // Generates the computer player's selection.

// // outputText():
// // Displays both players' selections.

// // playRound():
// // Determines the round winner and updates the scores.

// // updateScoreboard():
// // Synchronizes the visible scoreboard with game state.

// // twoPointsWin():
// // Determines the overall winner and ends the game.

// // resetGame():
// // Restores the game to its initial state.

// // Choice button event listeners:
// // Initiate individual rounds of gameplay.

// // Reset button event listener:
// // Initiates the reset functionality.


// // PROGRAMMING PARADIGM:

// // Event-driven programming: A programming paradigm
// // in which the execution of code is driven by events,
// // such as mouse clicks or keyboard input.

// // Our application is event-driven because its
// // functionality is triggered by the user's interactions
// // with the buttons.

// // The browser waits for an event to occur and
// // executes the appropriate callback function.

// // Our application uses vanilla JavaScript,
// // meaning that we have implemented its functionality
// // without relying on external JavaScript libraries
// // or frameworks.


// ========================================
// STAGE 1: HUMAN CHOICE
// ========================================

// const declares a variable that cannot be reassigned.

// document represents the HTML document through
// the Document Object Model (DOM).

// querySelectorAll() selects all HTML elements
// that match a specified CSS selector.

// The period before choice indicates a class selector.

// The returned collection is called a NodeList.

const buttons = document.querySelectorAll(".choice");

// Original debugging test:
// Expected result: NodeList containing three buttons.
// Actual result: Three buttons were successfully selected.

// console.log(buttons);


// ========================================
// STAGE 2: COMPUTER CHOICE
// ========================================

// An array is a data structure that stores
// multiple values in a single variable.

// Each value in this array is a string.

// Array indexes begin at zero.

// Rock = index 0
// Paper = index 1
// Scissors = index 2

const choices = ["Rock", "Paper", "Scissors"];


// ========================================
// STAGE 3: SCORE INITIALIZATION
// ========================================

// let declares a variable that can be reassigned.

// Both scores are initialized to zero.

// These variables have global scope within
// this script, allowing multiple functions
// to access and update them.

let humanScore = 0;
let computerScore = 0;


// ========================================
// RANDOM COMPUTER SELECTION
// ========================================

// A function is a reusable block of code
// designed to perform a specific task.

function random() {

    // Math.random() generates a decimal number
    // greater than or equal to 0 and less than 1.

    // choices.length returns the number of
    // elements in our array, which is 3.

    // Multiplying the random decimal by 3
    // produces a number between 0 and less than 3.

    // Math.floor() rounds that number down
    // to the nearest integer.

    // The possible results are 0, 1 and 2.

    const randomIndex = Math.floor(
        Math.random() * choices.length
    );

    // return sends a value back to the location
    // where the function was called.

    // The random index retrieves the corresponding
    // string from the choices array.

    return choices[randomIndex];
}

// Optional independent debugging test:
// Expected result: Rock, Paper or Scissors.
// Random selection worked during previous gameplay.
// This independent console test was not performed.

// console.log(random());


// ========================================
// DISPLAY PLAYER SELECTIONS
// ========================================

// Parameters are variables listed in a
// function's definition.

// Arguments are the actual values supplied
// when the function is called.

function outputText(humanChoice, computerChoice) {

    // getElementById() selects an HTML element
    // using its unique ID.

    // textContent allows JavaScript to read
    // or modify the text inside an element.

    // The + operator joins strings together.
    // This is called string concatenation.

    document.getElementById("humanChoice").textContent =
        "You chose: " + humanChoice;

    document.getElementById("computerChoice").textContent =
        "Machine chose: " + computerChoice;
}


// ========================================
// DETERMINE THE ROUND WINNER
// ========================================

function playRound(humanChoice, computerChoice) {

    // This variable has local scope because
    // it is declared inside the function.

    // Its value is initially undefined.

    let result;

    // An if statement executes a block of code
    // when its condition evaluates to true.

    // === is the strict equality operator.
    // It compares both value and data type.

    if (humanChoice === computerChoice) {

        result = "Great minds think alike.";

    // else if evaluates another condition
    // when the preceding condition is false.

    // && is the logical AND operator.
    // Both conditions must be true.

    // || is the logical OR operator.
    // At least one condition must be true.

    } else if (

        (humanChoice === "Rock" &&
         computerChoice === "Scissors") ||

        (humanChoice === "Paper" &&
         computerChoice === "Rock") ||

        (humanChoice === "Scissors" &&
         computerChoice === "Paper")

    ) {

        // ++ is the increment operator.
        // It increases a numerical value by one.

        humanScore++;

        result = "Point to you!";

    } else {

        // If the round is not a tie and the
        // human did not win, the computer wins.

        computerScore++;

        result = "Point to the machine!";
    }

    // Update the round announcement in the DOM.

    document.getElementById("roundResult").textContent =
        result;

    // Original debugging tests:
    // Expected result: The winning player's score
    // increases by one. Neither score changes on a tie.
    // Actual result: Score tracking worked during
    // previous gameplay testing.

    // console.log("Human score:", humanScore);
    // console.log("Computer score:", computerScore);
}


// ========================================
// STAGE 4: UPDATE THE SCOREBOARD
// ========================================

// This function synchronizes our JavaScript
// score variables with the HTML scoreboard.

// Keeping this functionality in its own function
// demonstrates separation of concerns.

function updateScoreboard() {

    // String() converts a number into a string.

    // padStart() adds characters to the beginning
    // of a string until it reaches a specified length.

    // The first argument specifies the target length.
    // The second argument specifies the padding character.

    // Examples:
    // String(0).padStart(2, "0") produces "00".
    // String(1).padStart(2, "0") produces "01".
    // String(2).padStart(2, "0") produces "02".

    // Our score variables remain numbers.
    // Only their displayed values become strings.

    document.getElementById("humanScore").textContent =
        String(humanScore).padStart(2, "0");

    document.getElementById("computerScore").textContent =
        String(computerScore).padStart(2, "0");
}

// Previous scoreboard testing was successful.
// The new two-digit formatting still requires testing.


// ========================================
// STAGE 5: FIRST TO TWO POINTS WINS
// ========================================

function twoPointsWin() {

    // >= means greater than or equal to.

    // Using >= instead of === is an example
    // of defensive programming because it also
    // handles an unexpected score above two.

    if (humanScore >= 2 || computerScore >= 2) {

        // This is a nested conditional statement.
        // It determines which player won the game.

        if (humanScore >= 2) {

            document.getElementById("gameResult").textContent =
                "Victory is yours!";

        } else {

            document.getElementById("gameResult").textContent =
                "The machine wins!";
        }

        // forEach() executes a function once
        // for each element in a collection.

        // The arrow function receives each button
        // as its parameter.

        buttons.forEach((button) => {

            // disabled is a Boolean property.

            // true prevents the button from
            // accepting normal user interaction.

            button.disabled = true;
        });

        // The reset button is not included in
        // our NodeList because it does not have
        // the choice class.

        // This allows the reset button to remain active.

        // Original debugging statements:

        // console.log("Game over!");
        // console.log("Final human score:", humanScore);
        // console.log("Final computer score:", computerScore);
    }
}

// Previous gameplay testing confirmed that the
// game ended and the final scores were preserved.


// ========================================
// STAGE 6: RESET GAME
// ========================================

function resetGame() {

    // Reassign both score variables to zero.

    humanScore = 0;
    computerScore = 0;

    // Reuse our existing scoreboard function.

    // This demonstrates the DRY principle:
    // Don't Repeat Yourself.

    updateScoreboard();

    // An empty string contains no characters.

    // Assigning an empty string to textContent
    // removes the previous displayed selections.

    document.getElementById("humanChoice").textContent = "";

    document.getElementById("computerChoice").textContent = "";

    document.getElementById("roundResult").textContent = "";

    // Restore the original game announcement.

    document.getElementById("gameResult").textContent =
        "Make your move.";

    // Re-enable all three choice buttons.

    buttons.forEach((button) => {

        button.disabled = false;
    });

    // The original event listeners remain attached.
    // We do not need to recreate them when resetting.

    // Original debugging statements:

    // console.log("Game reset!");
    // console.log("Human score:", humanScore);
    // console.log("Computer score:", computerScore);
}

// Previous gameplay testing confirmed that
// the reset functionality worked successfully.


// ========================================
// PLAYER CHOICE EVENT LISTENERS
// ========================================

// Event-driven programming allows our application
// to respond to user actions, such as button clicks.

// addEventListener() accepts an event type
// and a function to execute when that event occurs.

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        // Our original buttons contained only text.

        // We previously retrieved the player's
        // selection using button.textContent.

        // Original debugging statement:

        // console.log(button.textContent);

        // Our redesigned buttons now contain
        // photographs, labels and HTML whitespace.

        // We introduced a custom HTML data attribute
        // called data-choice to store each selection.

        // The dataset property provides access
        // to an element's custom data attributes.

        // HTML: data-choice="Rock"
        // JavaScript: button.dataset.choice

        // This retrieves the exact string "Rock"
        // regardless of the button's visual content.

        const humanChoice = button.dataset.choice;

        // Generate the computer's random selection.

        const computerChoice = random();

        // New debugging statement:
        // Expected result: Two valid choice strings.
        // Actual result: Pending redesigned game testing.

        // console.log(humanChoice, computerChoice);


        // STEP 1: Display both selections.

        outputText(humanChoice, computerChoice);


        // STEP 2: Determine the round winner
        // and update the appropriate score variable.

        playRound(humanChoice, computerChoice);


        // STEP 3: Display the updated scores.

        updateScoreboard();


        // STEP 4: Check whether either player
        // has reached two points.

        twoPointsWin();
    });
});


// ========================================
// RESET BUTTON EVENT LISTENER
// ========================================

// Select the reset button using its unique ID.

const resetButton = document.getElementById("resetButton");

// Optional debugging statement:
// Expected result: The reset button HTML element.

// console.log(resetButton);


// Passing resetGame without parentheses provides
// a reference to the function.

// Using resetGame() would execute the function
// immediately instead of waiting for a click.

resetButton.addEventListener("click", resetGame);


// ========================================
// INITIALIZE THE SCOREBOARD
// ========================================

// Calling this function when the script loads
// ensures the displayed scores match our initial
// JavaScript score variables.

// Both scores should display as "00".

updateScoreboard();


// ========================================
// PROJECT SUMMARY
// ========================================

// This application uses vanilla JavaScript.

// No external JavaScript libraries or frameworks
// are required for the game to function.

// HTML provides the structure.
// CSS provides the visual presentation.
// JavaScript provides the interactive behavior.

// Core programming concepts demonstrated:

// Variables and data types
// Arrays and array indexing
// Functions and return values
// Parameters and arguments
// Random number generation
// Conditional statements
// Logical operators
// Boolean properties
// Increment operators
// String concatenation
// String conversion and formatting
// Global and local scope
// DOM manipulation
// Custom HTML data attributes
// Event-driven programming
// State management
// Separation of concerns
// Defensive programming
// DRY programming principles
