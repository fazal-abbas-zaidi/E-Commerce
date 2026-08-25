// Wishlist Toggle

const wishlistButtons = document.querySelectorAll(".wishlist");

wishlistButtons.forEach(button => {

    button.addEventListener("click", (e) => {

        e.preventDefault();
        e.stopPropagation();

        button.classList.toggle("active");

        const icon = button.querySelector("i");

        if(button.classList.contains("active")){
            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");
        }else{
            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");
        }

    });

});


// Live Product Search

const searchInput = document.getElementById("searchInput");
const products = document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    products.forEach(product => {

        const name = product.querySelector("h3").textContent.toLowerCase();
        const category = product.querySelector(".category").textContent.toLowerCase();

        if(name.includes(value) || category.includes(value)){
            product.style.display = "block";
        }else{
            product.style.display = "none";
        }

    });

});