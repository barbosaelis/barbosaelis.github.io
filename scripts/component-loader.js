document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll("[data-include]");

    elements.forEach((e) => {
        const file = e.getAttribute("data-include");

        fetch(file)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Não foi possível carregar componente.");
                }

                return response.text();
            })
            .then((html) => {
                e.innerHTML = html;
            })
            .catch((error) => {
                console.error(error);
                e.innerHTML("<p>Erro ao tentar carregar</p>");
            });
    });
});
