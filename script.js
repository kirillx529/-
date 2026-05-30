function helloUser() {
    let name = prompt("Введите ваше имя:");

    if (name) {
        document.getElementById("result").innerText =
            "Здравствуйте, " + name + "! Добро пожаловать на сайт о War Thunder.";
    } else {
        document.getElementById("result").innerText =
            "Имя не было введено.";
    }
}

function showMessage() {
    alert("Это страница мини-сайта о War Thunder. Переходы между страницами работают через HTML-ссылки.");
}