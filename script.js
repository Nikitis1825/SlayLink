// ==========================
// Заполняем страницу
// ==========================

document.getElementById("title").textContent = config.title;

document.getElementById("subtitle").textContent = config.subtitle;

document.getElementById("logo").src = config.logo;


// ==========================
// Фон
// ==========================

document.querySelector(".background").style.backgroundImage =
    `url('${config.background}')`;


// ==========================
// Кнопки
// ==========================

const buttons = document.getElementById("buttons");

config.buttons.forEach(item => {

    // Если это разделитель
    if(item.type === "divider"){

        const divider = document.createElement("div");

        divider.className = "divider";

        divider.innerHTML = `
            <span></span>
            <i class="fa-solid fa-chevron-down"></i>
            <span></span>
        `;

        buttons.appendChild(divider);

        return;
    }

    // Обычная кнопка
    const a = document.createElement("a");

    a.href = item.url;

    a.target = "_blank";

    a.className = "button " + item.class;

    a.innerHTML = item.text;

    buttons.appendChild(a);

});


// ==========================
// Footer
// ==========================

const footer = document.createElement("div");

footer.className = "footer";

footer.innerHTML = config.footer;

document.querySelector(".container").appendChild(footer);