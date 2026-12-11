
const display = document.getElementById("display");
const expression = document.getElementById("expression");

const buttons = document.querySelectorAll("button");

let firstNumber = "";
let operator = "";
let shouldReset = false;


// Add click event to all buttons
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText;


        // AC - Clear everything
        if (value === "AC") {

            display.value = "0";
            expression.innerText = "";

            firstNumber = "";
            operator = "";
            shouldReset = false;

        }


        // DEL - Delete last digit
        else if (value === "DEL") {

            if (!shouldReset) {

                display.value =
                    display.value.length > 1
                    ? display.value.slice(0, -1)
                    : "0";

            }

        }


        // Operators
        else if (["+", "-", "×", "÷"].includes(value)) {

            if (display.value === "Error") return;

            // Continue previous calculation if needed
            if (operator !== "" && !shouldReset) {
                calculate();
            }

            firstNumber = display.value;
            operator = value;

            expression.innerText =
                firstNumber + " " + operator;

            shouldReset = true;

        }


        // Equal button
        else if (value === "=") {

            if (operator === "" || shouldReset) {
                return;
            }

            const secondNumber = display.value;

            expression.innerText =
                firstNumber + " " + operator + " " + secondNumber;

            calculate();

        }


        // Number and decimal buttons
        else {

            if (display.value === "Error") {
                display.value = "0";
                expression.innerText = "";
            }

            // Prevent multiple decimal points
            if (value === "." &&
                !shouldReset &&
                display.value.includes(".")) {

                return;

            }

            // Start entering a new number
            if (shouldReset) {

                display.value =
                    value === "." ? "0." : value;

                shouldReset = false;

            }

            // Replace initial zero
            else if (display.value === "0") {

                display.value =
                    value === "." ? "0." : value;

            }

            // Add next digit
            else {

                display.value += value;

            }

        }

    });

});


// Calculation function
function calculate() {

    const num1 = Number(firstNumber);
    const num2 = Number(display.value);

    let result;


    if (operator === "+") {

        result = num1 + num2;

    }

    else if (operator === "-") {

        result = num1 - num2;

    }

    else if (operator === "×") {

        result = num1 * num2;

    }

    else if (operator === "÷") {

        result = num2 === 0 ? "Error" : num1 / num2;

    }


    // Display answer
    display.value = String(result);

    firstNumber = "";
    operator = "";

    shouldReset = true;

}
