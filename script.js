const form = document.getElementById("converterForm");
const input = document.getElementById("numberInput");
const system = document.getElementById("numberSystem");
const clearBtn = document.getElementById("clearBtn");
const errorMessage = document.getElementById("errorMessage");
const statusMessage = document.getElementById("statusMessage");
const themeToggle = document.getElementById("themeToggle");

const resultElements = {
    binary: document.getElementById("binary"),
    decimal: document.getElementById("decimal"),
    octal: document.getElementById("octal"),
    hexadecimal: document.getElementById("hexadecimal")
};

// Convert input into decimal
function convertToDecimal(value, base) {
    value = value.trim().toUpperCase();

    let sign = 1n;

    if (value.startsWith("-")) {
        sign = -1n;
        value = value.slice(1);
    } else if (value.startsWith("+")) {
        value = value.slice(1);
    }

    if (!value) {
        throw new Error("Please enter a number.");
    }

    let result = 0n;

    for (const char of value) {
        const digit = parseInt(char, 16);

        if (
            Number.isNaN(digit) ||
            digit < 0 ||
            digit >= base
        ) {
            throw new Error(
                `Invalid digit "${char}" for base ${base}.`
            );
        }

        result = result * BigInt(base) + BigInt(digit);
    }

    return result * sign;
}

// Convert number
form.addEventListener("submit", function(event) {
    event.preventDefault();

    errorMessage.textContent = "";
    statusMessage.textContent = "";

    try {
        const value = input.value;
        const base = Number(system.value);

        const decimalNumber = convertToDecimal(value, base);

        resultElements.binary.textContent =
            decimalNumber.toString(2);

        resultElements.decimal.textContent =
            decimalNumber.toString(10);

        resultElements.octal.textContent =
            decimalNumber.toString(8);

        resultElements.hexadecimal.textContent =
            decimalNumber.toString(16).toUpperCase();

        statusMessage.textContent =
            "✓ Conversion completed successfully!";

    } catch (error) {
        errorMessage.textContent = error.message;

        Object.values(resultElements).forEach(element => {
            element.textContent = "—";
        });
    }
});

// Clear button
clearBtn.addEventListener("click", function() {
    input.value = "";

    Object.values(resultElements).forEach(element => {
        element.textContent = "—";
    });

    errorMessage.textContent = "";
    statusMessage.textContent = "";

    input.focus();
});

// Copy results
document.querySelectorAll(".copy-btn").forEach(button => {
    button.addEventListener("click", async function() {
        const key = this.dataset.copy;
        const value = resultElements[key].textContent;

        if (value === "—") {
            statusMessage.textContent =
                "Convert a number first.";
            return;
        }

        try {
            await navigator.clipboard.writeText(value);

            statusMessage.textContent =
                key.charAt(0).toUpperCase() +
                key.slice(1) +
                " copied successfully!";

        } catch {
            statusMessage.textContent =
                "Copy failed. Please copy manually.";
        }
    });
});

// Dark and Light theme
function setTheme(isDark) {
    document.body.classList.toggle("light", !isDark);

    themeToggle.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

let savedTheme = "dark";

try {
    savedTheme =
        localStorage.getItem("numberProTheme") || "dark";
} catch (error) {
    savedTheme = "dark";
}

setTheme(savedTheme === "dark");

themeToggle.addEventListener("click", function() {
    const isDark =
        document.body.classList.contains("light");

    setTheme(isDark);

    try {
        localStorage.setItem(
            "numberProTheme",
            isDark ? "dark" : "light"
        );
    } catch (error) {
        // Theme still works without local storage
    }
});
