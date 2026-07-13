document.addEventListener("DOMContentLoaded", () => {
    const themeToggleBtn = document.getElementById("theme-toggle");
    const themeIcon = themeToggleBtn.querySelector(".icon");

    // Verifica se o usuário já tinha escolhido o tema claro antes
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.documentElement.classList.add("light");
        if (themeIcon) themeIcon.textContent = "☀️";
    }

    // Evento de clique para alternar o tema
    themeToggleBtn.addEventListener("click", () => {
        // Alterna a classe .light na tag <html>
        document.documentElement.classList.toggle("light");

        // Verifica se mudou para o modo claro ou escuro e atualiza o ícone/localStorage
        if (document.documentElement.classList.contains("light")) {
            if (themeIcon) themeIcon.textContent = "☀️";
            localStorage.setItem("theme", "light"); // Salva a preferência
        } else {
            if (themeIcon) themeIcon.textContent = "🌙";
            localStorage.setItem("theme", "dark");  // Salva a preferência
        }
    });

    const perfis = document.querySelectorAll(".profile-link");
    perfis.forEach(perfil => {
        perfil.addEventListener("click", () => {
            const nomeElemento = perfil.querySelector(".profile-name");
            const imgElemento = perfil.querySelector("img");

            if (nomeElemento) {
                const nome = nomeElemento.textContent;
                localStorage.setItem("perfilNome", nome);

                if (imgElemento) {
                    const foto = imgElemento.getAttribute("src");
                    localStorage.setItem("perfilFoto", foto);
                }
            }
        });
    });
});