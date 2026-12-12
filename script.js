
// Search Items Feature

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const searchMessage = document.getElementById("searchMessage");

function searchItems() {

    const searchText = searchInput.value.toLowerCase().trim();

    const cards = document.querySelectorAll(".item-card");

    let totalFound = 0;

    cards.forEach(card => {

        const details = card.querySelector("details");
        const items = card.querySelectorAll("li");

        let cardFound = 0;

        items.forEach(item => {

            const itemName = item.textContent.toLowerCase();

            if (itemName.includes(searchText)) {

                item.style.display = "";
                cardFound++;

            } else {

                item.style.display = "none";

            }

        });

        if (searchText === "") {

            card.style.display = "";
            if (details) details.open = false;

        } else if (cardFound > 0) {

            card.style.display = "";
            if (details) details.open = true;
            totalFound += cardFound;

        } else {

            card.style.display = "none";

        }

    });

    if (searchText === "") {

        searchMessage.textContent = "";

    } else if (totalFound > 0) {

        searchMessage.textContent =
            totalFound + " item(s) found!";

    } else {

        searchMessage.textContent =
            "Sorry! No matching item found.";

    }

}

// Search Button
searchBtn.addEventListener("click", searchItems);

// Enter Key
searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchItems();
    }

});

// Clear Button
clearBtn.addEventListener("click", function() {

    searchInput.value = "";

    searchItems();

});
// Mobile Menu Feature

const menuToggle = document.getElementById("menuToggle");
const navigation = document.querySelector("nav");

menuToggle.addEventListener("click", function() {

    navigation.classList.toggle("active");

});
// Category Filter Feature

function filterCategory(category) {

    const cards = document.querySelectorAll(".item-card");

    cards.forEach(card => {

        if (category === "all") {

            card.style.display = "";

        } else {

            const cardText = card.textContent.toLowerCase();

            if (category === "grocery" && cardText.includes("grocery")) {
                card.style.display = "";
            }
            else if (category === "snacks" && cardText.includes("snacks")) {
                card.style.display = "";
            }
            else if (category === "household" && cardText.includes("household")) {
                card.style.display = "";
            }
            else if (category === "personal" && cardText.includes("personal care")) {
                card.style.display = "";
            }
            else {
                card.style.display = "none";
            }

        }

    });

}// Image Preview Feature

const galleryImages = document.querySelectorAll(".gallery img");

const imagePreview = document.getElementById("imagePreview");
const previewImage = document.getElementById("previewImage");
const closePreview = document.getElementById("closePreview");

// Open Image
galleryImages.forEach(image => {

    image.addEventListener("click", function() {

        imagePreview.style.display = "flex";
        previewImage.src = this.src;

    });

});

// Close Image
closePreview.addEventListener("click", function() {

    imagePreview.style.display = "none";

});

// Close by clicking outside image
imagePreview.addEventListener("click", function(event) {

    if (event.target === imagePreview) {
        imagePreview.style.display = "none";
    }

});
// Back to Top Feature

const backToTop = document.getElementById("backToTop");

// Show Button when scrolling
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

// Scroll to Top on Click
backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});