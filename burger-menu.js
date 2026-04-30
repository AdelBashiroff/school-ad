let burgerMenu = document.querySelector(".header-container__menu");

if (burgerMenu !== null) {
    burgerMenu.addEventListener("click", function () {
    let oldOverlay = document.querySelector(".mobile-menu-overlay");
    if (oldOverlay !== null) {
      return; 
    }

    let overlay = document.createElement("div");
    overlay.className = "mobile-menu-overlay";
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.right = "0";
    overlay.style.bottom = "0";
    overlay.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
    overlay.style.display = "flex";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "flex-start";
    overlay.style.zIndex = "1000";

    let panel = document.createElement("div");
    panel.style.backgroundColor = "#FFFFFF";
    panel.style.width = "280px";
    panel.style.marginTop = "20px";
    panel.style.borderRadius = "25px";
    panel.style.padding = "25px";
    panel.style.boxSizing = "border-box";
    panel.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)";
    panel.style.minHeight = "50vh"; 

    let closeBtn = document.createElement("div");
    closeBtn.textContent = "×";
    closeBtn.style.fontSize = "24px";
    closeBtn.style.lineHeight = "24px";
    closeBtn.style.cursor = "pointer";
    closeBtn.style.textAlign = "right";

    closeBtn.addEventListener("click", function () {
      if (overlay.parentNode) {
        overlay.parentNode.removeChild(overlay);
      }
    });

    panel.appendChild(closeBtn);

    function addMenuItem(text) {
      let item = document.createElement("a");
      item.textContent = text;
      item.setAttribute("href", "#");
      item.style.display = "block";
      item.style.marginTop = "24px";
      item.style.fontSize = "18px";
      item.style.color = "#222222";
      item.style.textDecoration = "none";

      panel.appendChild(item);
    }

    addMenuItem("Чему вы научитесь");
    addMenuItem("Процесс обучения");
    addMenuItem("Стоимость");
    addMenuItem("Контакты");
    addMenuItem("Регистрация");

    let loginButton = document.createElement("button");
    loginButton.textContent = "Войти";
    loginButton.style.marginTop = "200px";
    loginButton.style.width = "100%";
    loginButton.style.height = "48px";
    loginButton.style.borderRadius = "40px";
    loginButton.style.border = "none";
    loginButton.style.outline = "none";
    loginButton.style.backgroundColor = "#38BFF2";
    loginButton.style.color = "#FFFFFF";
    loginButton.style.fontSize = "16px";
    loginButton.style.cursor = "pointer";

    panel.appendChild(loginButton);

    overlay.appendChild(panel);
    document.body.appendChild(overlay);
  });
}
