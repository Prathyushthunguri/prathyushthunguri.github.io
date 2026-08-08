const albumMeta = {
    Cooking: {
        title: "Cooking",
        intro: "Home cooking experiments — comfort food, curries, and weekend trials."
    },
    Comicon: {
        title: "Comic Con",
        intro: "Convention cosplay, characters, and a few favorite frames."
    }
};

const memoryImages = {
    Cooking: [
        { src: "../img/memories/Cooking/Cooking-1.jpeg", caption: "French Toast" },
        { src: "../img/memories/Cooking/Cooking-2.jpeg", caption: "Sambar" },
        { src: "../img/memories/Cooking/Cooking-3.jpeg", caption: "Chicken" },
        { src: "../img/memories/Cooking/Cooking-4.jpeg", caption: "Dosa + Chicken" },
        { src: "../img/memories/Cooking/Cooking-5.jpeg", caption: "Lemon Rice + Chicken" },
        { src: "../img/memories/Cooking/Cooking-6.jpeg", caption: "Paratha + Chicken" },
        { src: "../img/memories/Cooking/Cooking-7.jpeg", caption: "Veg Biryani" },
        { src: "../img/memories/Cooking/Cooking-8.jpeg", caption: "Veg Noodles" },
        { src: "../img/memories/Cooking/Cooking-9.jpeg", caption: "Lady's Finger" },
        { src: "../img/memories/Cooking/Cooking-10.jpeg", caption: "Mango Dal" },
        { src: "../img/memories/Cooking/Cooking-11.jpeg", caption: "Dal + Boiled Egg Curry" },
        { src: "../img/memories/Cooking/Cooking-12.jpeg", caption: "Onion Pakoda" },
        { src: "../img/memories/Cooking/Cooking-13.jpeg", caption: "Paneer Masala" },
        { src: "../img/memories/Cooking/Cooking-14.jpeg", caption: "Fish Curry" },
        { src: "../img/memories/Cooking/Cooking-15.jpeg", caption: "Chicken Biryani" }
    ],
    Comicon: [
        { src: "../img/memories/Comicon/Comicon-2.jpg", caption: "Marvel" },
        { src: "../img/memories/Comicon/Comicon-3.jpg", caption: "Spider-Man" },
        { src: "../img/memories/Comicon/Comicon-4.jpg", caption: "Jujutsu Kaisen + Spider-Man" },
        { src: "../img/memories/Comicon/Comicon-5.jpg", caption: "Jujutsu Kaisen" },
        { src: "../img/memories/Comicon/Comicon-6.jpg", caption: "Akatsuki" },
        { src: "../img/memories/Comicon/Comicon-7.jpg", caption: "Demon Slayer" },
        { src: "../img/memories/Comicon/Comicon-8.jpg", caption: "Demon Slayer" },
        { src: "../img/memories/Comicon/Comicon-9.jpg", caption: "Pokémon" },
        { src: "../img/memories/Comicon/Comicon-10.jpg", caption: "Me" }
    ]
};

const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get("category");
const images = memoryImages[category] || [];
const meta = albumMeta[category];

const titleEl = document.getElementById("gallery-title");
const introEl = document.getElementById("gallery-intro");
const galleryGrid = document.getElementById("gallery-grid");

if (meta) {
    titleEl.textContent = meta.title;
    introEl.textContent = meta.intro;
    document.title = `${meta.title} | Memories | Prathyush Thunguri`;
} else {
    titleEl.textContent = "Album not found";
    introEl.textContent = "That album doesn’t exist yet. Pick one from Memories.";
}

let currentIndex = 0;
const lightbox = document.getElementById("photo-lightbox");
const lightboxImg = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("figcaption");

function openPhoto(index) {
    if (!images.length) return;
    currentIndex = index;
    const item = images[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = `${item.caption} · ${currentIndex + 1} / ${images.length}`;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
}

function closePhoto() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.classList.remove("lightbox-open");
}

function showNext(delta) {
    if (!images.length) return;
    currentIndex = (currentIndex + delta + images.length) % images.length;
    openPhoto(currentIndex);
}

if (images.length) {
    images.forEach((item, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-card";
        button.innerHTML = `
            <img src="${item.src}" alt="${item.caption}">
            <span>${item.caption}</span>
        `;
        button.addEventListener("click", () => openPhoto(index));
        galleryGrid.appendChild(button);
    });
} else if (category) {
    galleryGrid.innerHTML = `<p class="gallery-empty">No images found for “${category}”.</p>`;
}

lightbox.querySelector(".photo-lightbox__close").addEventListener("click", closePhoto);
lightbox.querySelector(".photo-lightbox__prev").addEventListener("click", () => showNext(-1));
lightbox.querySelector(".photo-lightbox__next").addEventListener("click", () => showNext(1));
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closePhoto();
});

document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closePhoto();
    if (e.key === "ArrowLeft") showNext(-1);
    if (e.key === "ArrowRight") showNext(1);
});

function toggleSidebar() {
    document.querySelector(".sidebar").classList.toggle("show");
}
