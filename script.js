// --------------------
// GALLERY IMAGES
// --------------------

const galleryImages = document.querySelectorAll(".image img");

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");

const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

// --------------------
// OPEN LIGHTBOX
// --------------------

galleryImages.forEach((img, index) => {

    img.addEventListener("click", () => {

        currentIndex = index;

        showImage();

        lightbox.style.display = "flex";

    });

});

function showImage() {

    lightboxImg.src = galleryImages[currentIndex].src;

}

// --------------------
// NEXT IMAGE
// --------------------

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= galleryImages.length) {
        currentIndex = 0;
    }

    showImage();

});

// --------------------
// PREVIOUS IMAGE
// --------------------

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = galleryImages.length - 1;
    }

    showImage();

});

// --------------------
// CLOSE LIGHTBOX
// --------------------

closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});

// --------------------
// FILTER IMAGES
// --------------------

function filterImages(category) {

    const images = document.querySelectorAll(".image");

    images.forEach(img => {

        if (
            category === "all" ||
            img.classList.contains(category)
        ) {

            img.style.display = "block";

        } else {

            img.style.display = "none";

        }

    });

}

// --------------------
// TRASH BIN
// --------------------

const trashGallery =
document.getElementById("trash-gallery");

const trashSection =
document.getElementById("trashSection");

const trashBtn =
document.getElementById("trashBtn");

// Toggle Trash Section

trashBtn.addEventListener("click", () => {

    if (
        trashSection.style.display === "none" ||
        trashSection.style.display === ""
    ) {

        trashSection.style.display = "block";

    } else {

        trashSection.style.display = "none";

    }

});

// Add Trash Button Automatically

document.querySelectorAll(".image").forEach(imageCard => {

    const deleteBtn =
    document.createElement("button");

    deleteBtn.innerHTML = "🗑️";

    deleteBtn.classList.add("delete-btn");

    imageCard.appendChild(deleteBtn);

    deleteBtn.addEventListener("click", (e) => {

        e.stopPropagation();

        trashGallery.appendChild(imageCard);

        trashSection.style.display = "block";

    });

});