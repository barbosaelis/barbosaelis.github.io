document.addEventListener("DOMContentLoaded", () => {
    const productGrid = document.getElementById("product-grid");
    const categoryFilter = document.getElementById("category-filter");
    let iso; // Isotope instance
    let allProducts = []; // To store product data

    // Modal elements
    const modal = document.getElementById("productModal");
    const modalImage = document.getElementById("modalImage");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const modalPrice = document.getElementById("modalPrice");
    const modalLink = document.getElementById("modalLink");
    const closeButton = document.querySelector(".close-button");

    fetch("values/products.json")
        .then((response) => response.json())
        .then((data) => {
            allProducts = data.tipos.flatMap((tipo) =>
                tipo.produtos.map((p, index) => ({
                    ...p,
                    categoria: tipo.categoria,
                    id: `${tipo.categoria}-${index}`,
                }))
            );

            // Populate the grid with products
            productGrid.innerHTML = allProducts
                .map(
                    (product) => `
                        <div class="col grid-item ${
                            product.categoria
                        }" data-id="${product.id}">
                            <div class="card h-100 border-0 product-card-clickable">
                                <img src="${
                                    product.imagem
                                }" class="card-img-top" alt="${product.nome}">
                                <div class="card-body text-center">
                                    <h5 class="card-title">${product.nome}</h5>
                                    <p class="card-price">${toReal(
                                        product.preco
                                    )}</p>
                                    <p class="card-text">${
                                        product.descricao
                                    }</p>
                                </div>
                            </div>
                        </div>
                    `
                )
                .join("");

            // Initialize Isotope after images have loaded
            imagesLoaded(productGrid, () => {
                iso = new Isotope(productGrid, {
                    itemSelector: ".grid-item",
                    layoutMode: "fitRows",
                });
            });

            // Create category filter options in dropdown
            const categories = [
                ...new Set(allProducts.map((p) => p.categoria)),
            ];
            categories.forEach((category) => {
                const option = document.createElement("option");
                option.value = `.${category}`;
                option.textContent = category;
                categoryFilter.appendChild(option);
            });

            // Initialize Choices.js on the dropdown
            const choices = new Choices(categoryFilter, {
                searchEnabled: false,
                itemSelectText: null,
            });

            // Add event listener to filter dropdown
            categoryFilter.addEventListener("change", (e) => {
                const filterValue = e.target.value;
                iso.arrange({ filter: filterValue });
            });
        })
        .catch((error) => console.error("Error loading products:", error));

    // Modal event listeners
    function openModal(product) {
        modalImage.src = product.imagem;
        modalTitle.textContent = product.nome;
        modalDescription.textContent = product.descricao;
        modalPrice.textContent = toReal(product.preco);
        let message = `Olá! Tenho interesse no produto: ${product.nome}.`;
        let encodedMessage = encodeURIComponent(message);
        modalLink.href = `https://wa.me/5514998882554?text=${encodedMessage}`;
        modal.style.display = "flex";
    }

    function closeModal() {
        modal.style.display = "none";
    }

    productGrid.addEventListener("click", (e) => {
        const card = e.target.closest(".grid-item");
        if (card) {
            const productId = card.dataset.id;
            const product = allProducts.find((p) => p.id === productId);
            if (product) {
                openModal(product);
            }
        }
    });

    closeButton.addEventListener("click", closeModal);

    window.addEventListener("click", (e) => {
        if (e.target == modal) {
            closeModal();
        }
    });
});

// Helper script to ensure Isotope initializes after all images are loaded
document.addEventListener("DOMContentLoaded", function () {
    var productGrid = document.querySelector("#product-grid");
    if (productGrid) {
        var imgLoad = imagesLoaded(productGrid);
        imgLoad.on("always", function () {
            // Isotope is initialized in the main script after this runs
        });
    }
});
