document.addEventListener("DOMContentLoaded", () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute("href")).scrollIntoView({
                behavior: "smooth",
            });
        });
    });

    const swiperWrapper = document.getElementById("featured-swiper-wrapper");

    // Fetch featured products from JSON file
    if (swiperWrapper) {
        fetch("values/destaque.json")
            .then((response) => response.json())
            .then((data) => {
                // Step 1: Populate the slides first
                swiperWrapper.innerHTML = ""; // Clear existing slides
                data.destaques.forEach((product) => {
                    console.log(toReal);
                    const slide = `
                        <div class="swiper-slide">
                            <div class="card h-100 border-0">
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
                    `;
                    swiperWrapper.insertAdjacentHTML("beforeend", slide);
                });

                // Step 2: THEN initialize Swiper, now that the slides exist
                const swiper = new Swiper(".product-swiper", {
                    loop: true,
                    spaceBetween: 30,
                    slidesPerView: 1,
                    breakpoints: {
                        768: {
                            slidesPerView: 2,
                        },
                        992: {
                            slidesPerView: 3,
                        },
                    },
                    pagination: {
                        el: ".swiper-pagination",
                        clickable: true,
                    },
                });
            })
            .catch((error) =>
                console.error("Error loading featured products:", error)
            );
    }
});
