function convertNumber() {

    let input = document.getElementById("number").value.trim();

    let base = Number(document.getElementById("system").value);

    let error = document.getElementById("error");

    if (input === "") {
        error.innerText = "Please enter a number!";
        return;
    }

    let decimal = parseInt(input, base);

    if (!Number.isSafeInteger(decimal) || decimal < 0 ||
        decimal.toString(base).toLowerCase() !== input.toLowerCase()) {

        error.innerText = "Invalid number for selected system!";
        return;
    }

    error.innerText = "";

    document.getElementById("binary").innerText =
        decimal.toString(2);

    document.getElementById("decimal").innerText =
        decimal.toString(10);

    document.getElementById("octal").innerText =
        decimal.toString(8);

    document.getElementById("hexadecimal").innerText =
        decimal.toString(16).toUpperCase();
}

function clearData() {

    document.getElementById("number").value = "";

    document.getElementById("binary").innerText = "-";
    document.getElementById("decimal").innerText = "-";
    document.getElementById("octal").innerText = "-";
    document.getElementById("hexadecimal").innerText = "-";

    document.getElementById("error").innerText = "";
}