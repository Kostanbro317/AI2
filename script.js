// кнопка закриття помилки
let closeBtn = document.getElementById("closeError");
let errorBlock = document.getElementById("errorMessage");
let errorText = document.getElementById("errorText");

if (closeBtn) {
    closeBtn.addEventListener("click", function () {
        errorBlock.classList.remove("show");
    });
}

function login() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    errorBlock.classList.remove("show");

    function showError(message) {
        errorText.textContent = message;
        errorBlock.classList.add("show");

        setTimeout(function () {
            errorBlock.classList.remove("show");
        }, 10000);
    }

    if (username === "" || password === "") {
        showError("Будь ласка, заповніть всі поля!");
        return;
    }

    if (username.length < 5 || password.length < 5) {
        showError("Логін та пароль повинні містити мінімум 5 символів!");
        return;
    }

    let users = ["andriy", "maria", "serhii"];

    if (users.includes(username.toLowerCase())) {
        window.location.href = "success.html?user=" + encodeURIComponent(username);
    } else {
        showError("Невірний логін або пароль");
    }
}


// ----- success.html -----

let message = document.getElementById("message");

if (message) {

    let params = new URLSearchParams(window.location.search);
    let userInput = params.get("user");

    if (!userInput) userInput = "";

    userInput = userInput.toLowerCase().trim();

    const users = {
        "andriy": {
            text: "Привіт, Андрію!",
            background: "linear-gradient(135deg, #660000, #330000)"
        },
        "maria": {
            text: "Вітаємо, Маріє!",
            background: "linear-gradient(135deg, #f2e200, #807700)"
        },
        "serhii": {
            text: "Доброго дня, Сергію!",
            background: "linear-gradient(135deg, #004d26, #001a0d)"
        }
    };

    let found = false;

    for (let key in users) {

        let names = key.split(",").map(n => n.trim().toLowerCase());

        if (names.includes(userInput)) {
            message.textContent = users[key].text;
            document.body.style.background = users[key].background;
            found = true;
            break;
        }
    }

    if (!found) {
        message.textContent = "Помилка входу";
        document.body.style.background = "white";
    }
}