/**
 * @author Nicholas Sun
 * @version 1.0.0
 * @date 2025-12-16
 * @fileoverview This program is a budgeeting application.
 */

// This function asks the user for specifically numeric input and repeats until the input is numeric.
function numericInput(message: string): number {
  // for (;;) creates an infinite loop while satisfying the linter. Syntax from https://eslint.org/docs/latest/rules/no-constant-condition#rule-details
  for (;;) {
    // https://www.w3tutorials.net/blog/in-typescript-how-to-check-if-a-string-is-numeric/
    const NUMERIC_REGEX: RegExp = /^[-+]?(\d+\.\d+|\d+|\.\d+)([eE][-+]?\d+)?$/;
    let input: string = prompt(message) || "";
    // https://www.geeksforgeeks.org/typescript/typescript-string-trim-method/
    input = input.trim();
    // This algorithm tests if a string is numeric.
    if (NUMERIC_REGEX.test(input) && input.length != 0) {
      const numericInput: number = parseFloat(input);
      // Negative check
      if (numericInput >= 0) {
        // Success
        return numericInput;
      } else {
        // Fail
        console.log("Input is negative. Please try again.");
      }
    } else {
      // Fail
      if (input.length == 0) {
        console.log("Input is empty. Please try again.");
      } else {
        console.log("Input is non-numeric. Please try again.");
      }
    }
  }
}

function categoricalInput(message: string, presetCategories: string[], customCategories: string[]): string {
  // Maximum length for custom categories.
  const MAX_INPUT_LENGTH: number = 20;
  // Loop
  for (;;) {
    let input: string = prompt(message) || "";
    input = input.trim();
    if (input.length == 0) {
      // Empty string
      console.log("Input is empty. Please try again.");
    } else if (input.length > MAX_INPUT_LENGTH) {
      // Over the length limit
      console.log("Input is too long. Please try again.");
    } else {
      let isValid: boolean = true;
      // These for loops prevent duplicate category names.
      for (let counter: number = 0; counter < presetCategories.length; counter++) {
        if (input == presetCategories[counter]) {
          console.log(
            `Input name is the same as ${presetCategories[counter]}. Please try again.`
          );
          isValid = false;
        }
      }
      for (let counter: number = 0; counter < customCategories.length; counter++) {
        if (input == customCategories[counter]) {
          console.log(
            `Input name is the same as ${customCategories[counter]}. Please try again.`
          );
          isValid = false;
        }
      }
      if (isValid) {
        // Only return and exit the function if the input is valid.
        return input;
      }
    }
  }
}

function sumOfArray(array: number[]): number {
  // Helper function used to produce the sum of an array.
  let runningTotal: number = 0;
  for (let counter: number = 0; counter < array.length; counter++) {
    runningTotal += array[counter];
  }
  return runningTotal;
}

const income: number = numericInput("Enter your monthly income: $");
const presetCategories: string[] = ["Groceries", "Rent/Mortgage", "Utilities"];
const presetExpenses: number[] = new Array(3);
for (let counter: number = 0; counter < presetCategories.length; counter++) {
  presetExpenses[counter] = numericInput(
    `Enter your monthly expense in ${presetCategories[counter]}: $`
  );
}
const customCategories: string[] = new Array(0);
const customExpenses: number[] = new Array(0);
let customCategory: string = "";
do {
  customCategory = categoricalInput("Enter a custom category (enter 'STOP' to stop):", presetCategories, customCategories);
  if (customCategory.toLowerCase() != "stop") {
    // Add the category and ask for the expense. https://www.geeksforgeeks.org/typescript/typescript-array-push-method/
    customCategories.push(customCategory);
    customExpenses.push(numericInput(
      `Enter your monthly expense in ${customCategory}: $`
    ));
  }
} while (customCategory.toLowerCase() != "stop")

const presetExpenseSum: number = sumOfArray(presetExpenses);
const customExpenseSum: number = sumOfArray(customExpenses);

// Final output
console.log("=============================\nINCOME");
console.log(
  `Income               $${income.toFixed(2)}`
);

console.log("=============================\nBASIC EXPENSES");
for (let counter: number = 0; counter < presetCategories.length; counter++) {
  console.log(
    `${presetCategories[counter].padEnd(21)}$${presetExpenses[counter].toFixed(2)}`
  );
}

console.log("=============================\nCUSTOM EXPENSES");
for (let counter: number = 0; counter < customCategories.length; counter++) {
  console.log(
    `${customCategories[counter].padEnd(21)}$${customExpenses[counter].toFixed(2)}`
  );
}

console.log("=============================\nBALANCE");
console.log(
  `Total Expenses       $${(presetExpenseSum + customExpenseSum).toFixed(2)}`
);
console.log(
  `Net Income           $${(income - presetExpenseSum - customExpenseSum).toFixed(2)}`
);

console.log("\nDone.");
