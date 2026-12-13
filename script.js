
// 1. AGE CALCULATOR

document.getElementById("ageButton").addEventListener("click", function() {

    let birthYear = Number(document.getElementById("birthYear").value);
    let currentYear = new Date().getFullYear();

    let result = document.getElementById("ageResult");

    if (!Number.isInteger(birthYear) || birthYear < 1900 || birthYear > currentYear) {
        result.textContent = "Error: Enter a valid year of birth.";
    } else {
        let age = currentYear - birthYear;
        result.textContent = "Your age is " + age + " years old.";
    }

});


// 2. USERNAME AND PASSWORD CHECK

document.getElementById("checkButton").addEventListener("click", function() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let result = document.getElementById("validationResult");

    if (username.trim() === "" || password === "") {
        result.textContent = "Error: Please fill in all fields.";
    }
    else if (!username.includes("@")) {
        result.textContent = "Error: Username must contain @.";
    }
    else if (password.length > 5) {
        result.textContent = "Error: Password must not exceed 5 characters.";
    }
    else {
        result.textContent = "Success! Your details are valid.";
    }

});


// 3. MULTIPLICATION TABLE

document.getElementById("tableButton").addEventListener("click", function() {

    let numberInput = document.getElementById("number").value;
    let result = document.getElementById("tableResult");

    if (numberInput.trim() === "") {
        result.textContent = "Please enter a number.";
        return;
    }

    let number = Number(numberInput);

    if (!Number.isFinite(number)) {
        result.textContent = "Please enter a valid number.";
        return;
    }

    let table = "<h3>Multiplication Table of " + number + "</h3>";

    for (let i = 1; i <= 12; i++) {
        table += "<p>" + number + " × " + i + " = " + (number * i) + "</p>";
    }

    result.innerHTML = table;

});
