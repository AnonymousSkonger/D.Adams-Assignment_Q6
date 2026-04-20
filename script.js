
function calculate() {

    // Get user input
    let num = Number(document.getElementById("num").value);

    let output = document.getElementById("output");

    // Input validation (Accessibility + usability)
    if (isNaN(num)) {
        output.innerHTML = "⚠️ Please enter a valid number.";
        return;
    }

    // Prevent division by zero
    if (num === 0) {
        output.innerHTML = "⚠️ Please fill in the field.";
        return;
    }

    // Calculations and output
    if (num % 2 == 0) {
        output.innerHTML = num + " is even.";
    }
        else {
        output.innerHTML = num + " is odd.";
    }
}