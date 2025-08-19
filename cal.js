function calculate(operator) {
    // Get values from inputs
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let result;

    // Check if inputs are valid numbers
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("result").textContent = "Please enter valid numbers";
        document.getElementById("result").style.color = "red";
        return;
    }

    // Perform calculation
    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                document.getElementById("result").textContent = "Cannot divide by zero";
                document.getElementById("result").style.color = "red";
                return;
            }
            result = num1 / num2;
            break;
        default:
            result = "Unknown operation";
    }

    // Display result in blue
    let resultElement = document.getElementById("result");
    resultElement.style.color = "blue";
    resultElement.textContent = result;
}
