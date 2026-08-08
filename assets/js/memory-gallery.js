const albumMeta = {
  "Comicon": {
    "title": "Comic Con",
    "intro": "Cosplay, characters, and convention frames."
  },
  "Cooking": {
    "title": "Cooking",
    "intro": "Home cooking experiments — comfort food, curries, and weekend trials."
  },
  "MyBike": {
    "title": "My Bike",
    "intro": "Getting my Suzuki Access — delivery day and the first blessings."
  },
  "IITB": {
    "title": "IIT Bombay",
    "intro": "Campus life — hostel, fests, labs, and convocation."
  },
  "Rieco": {
    "title": "Rieco",
    "intro": "Team moments beyond the desk — outbound and award day."
  },
  "Trips": {
    "title": "Trips",
    "intro": "Weekends and getaways — beaches, forts, treks, and road trips."
  }
};

const memoryAlbums = {
  "Comicon": {
    "type": "flat",
    "images": [
      {
        "src": "../img/memories/Comicon/Comicon-10.jpg",
        "caption": "Me"
      },
      {
        "src": "../img/memories/Comicon/Comicon-2.jpg",
        "caption": "Marvel"
      },
      {
        "src": "../img/memories/Comicon/Comicon-3.jpg",
        "caption": "Spider-Man"
      },
      {
        "src": "../img/memories/Comicon/Comicon-4.jpg",
        "caption": "Jujutsu Kaisen + Spider-Man"
      },
      {
        "src": "../img/memories/Comicon/Comicon-5.jpg",
        "caption": "Jujutsu Kaisen"
      },
      {
        "src": "../img/memories/Comicon/Comicon-6.jpg",
        "caption": "Akatsuki"
      },
      {
        "src": "../img/memories/Comicon/Comicon-7.jpg",
        "caption": "Demon Slayer"
      },
      {
        "src": "../img/memories/Comicon/Comicon-8.jpg",
        "caption": "Demon Slayer"
      },
      {
        "src": "../img/memories/Comicon/Comicon-9.jpg",
        "caption": "Pokémon"
      }
    ]
  },
  "Cooking": {
    "type": "flat",
    "images": [
      {
        "src": "../img/memories/Cooking/Cooking-1.jpeg",
        "caption": "French Toast"
      },
      {
        "src": "../img/memories/Cooking/Cooking-10.jpeg",
        "caption": "Mango Dal"
      },
      {
        "src": "../img/memories/Cooking/Cooking-11.jpeg",
        "caption": "Dal + Boiled Egg Curry"
      },
      {
        "src": "../img/memories/Cooking/Cooking-12.jpeg",
        "caption": "Onion Pakoda"
      },
      {
        "src": "../img/memories/Cooking/Cooking-13.jpeg",
        "caption": "Paneer Masala"
      },
      {
        "src": "../img/memories/Cooking/Cooking-14.jpeg",
        "caption": "Fish Curry"
      },
      {
        "src": "../img/memories/Cooking/Cooking-15.jpeg",
        "caption": "Chicken Biryani"
      },
      {
        "src": "../img/memories/Cooking/Cooking-2.jpeg",
        "caption": "Sambar"
      },
      {
        "src": "../img/memories/Cooking/Cooking-3.jpeg",
        "caption": "Chicken"
      },
      {
        "src": "../img/memories/Cooking/Cooking-4.jpeg",
        "caption": "Dosa + Chicken"
      },
      {
        "src": "../img/memories/Cooking/Cooking-5.jpeg",
        "caption": "Lemon Rice + Chicken"
      },
      {
        "src": "../img/memories/Cooking/Cooking-6.jpeg",
        "caption": "Paratha + Chicken"
      },
      {
        "src": "../img/memories/Cooking/Cooking-7.jpeg",
        "caption": "Veg Biryani"
      },
      {
        "src": "../img/memories/Cooking/Cooking-8.jpeg",
        "caption": "Veg Noodles"
      },
      {
        "src": "../img/memories/Cooking/Cooking-9.jpeg",
        "caption": "Lady's Finger"
      }
    ]
  },
  "MyBike": {
    "type": "flat",
    "images": [
      {
        "src": "../img/memories/My Bike/IMG-20250517-WA0002.jpeg",
        "caption": "Blessed and ready"
      },
      {
        "src": "../img/memories/My Bike/IMG-20250517-WA0006.jpg",
        "caption": "Key handover — Shiv Suzuki"
      },
      {
        "src": "../img/memories/My Bike/IMG-20250517-WA0014.jpg",
        "caption": "First ride pose"
      }
    ]
  },
  "IITB": {
    "type": "nested",
    "albums": {
      "Convocation": [
        {
          "src": "../img/memories/IITB/Convocation/839b1c9c6644e081526234446a8ecc96.jpg",
          "caption": "Convocation"
        },
        {
          "src": "../img/memories/IITB/Convocation/IMG-20240503-WA0150.jpg",
          "caption": "Convocation"
        },
        {
          "src": "../img/memories/IITB/Convocation/IMG-20240503-WA0407.jpg",
          "caption": "Convocation"
        },
        {
          "src": "../img/memories/IITB/Convocation/IMG-20240824-WA0018.jpg",
          "caption": "Convocation"
        },
        {
          "src": "../img/memories/IITB/Convocation/IMG-20240824-WA0019.jpg",
          "caption": "Convocation"
        },
        {
          "src": "../img/memories/IITB/Convocation/IMG-20240824-WA0071.jpg",
          "caption": "Convocation"
        },
        {
          "src": "../img/memories/IITB/Convocation/IMG-20240825-WA0134.jpg",
          "caption": "Convocation"
        },
        {
          "src": "../img/memories/IITB/Convocation/IMG_20240824_143523.jpg",
          "caption": "Convocation"
        }
      ],
      "Hostel Room": [
        {
          "src": "../img/memories/IITB/Hostel Room/IMG_20230526_191851.jpg",
          "caption": "Hostel Room"
        }
      ],
      "Institute Valfi": [
        {
          "src": "../img/memories/IITB/Institute Valfi/IMG-20230427-WA0177.jpg",
          "caption": "Institute Valfi"
        },
        {
          "src": "../img/memories/IITB/Institute Valfi/IMG-20240502-WA0013.jpg",
          "caption": "Institute Valfi"
        },
        {
          "src": "../img/memories/IITB/Institute Valfi/IMG-20240502-WA0014.jpg",
          "caption": "Institute Valfi"
        },
        {
          "src": "../img/memories/IITB/Institute Valfi/IMG-20240506-WA0046.jpg",
          "caption": "Institute Valfi"
        },
        {
          "src": "../img/memories/IITB/Institute Valfi/IMG-20240514-WA0014.jpg",
          "caption": "Institute Valfi"
        },
        {
          "src": "../img/memories/IITB/Institute Valfi/IMG_20230426_235515.jpg",
          "caption": "Institute Valfi"
        },
        {
          "src": "../img/memories/IITB/Institute Valfi/IMG_20240506_193603.jpg",
          "caption": "Institute Valfi"
        },
        {
          "src": "../img/memories/IITB/Institute Valfi/IMG_20240506_193837.jpg",
          "caption": "Institute Valfi"
        }
      ],
      "Lab": [
        {
          "src": "../img/memories/IITB/Lab/Workshop First year.jpg",
          "caption": "Lab"
        }
      ],
      "Mood indigo": [
        {
          "src": "../img/memories/IITB/Mood indigo/IMG_20190821_203645.jpg",
          "caption": "Mood indigo"
        },
        {
          "src": "../img/memories/IITB/Mood indigo/IMG_20220522_222251.jpg",
          "caption": "Mood indigo"
        },
        {
          "src": "../img/memories/IITB/Mood indigo/IMG_20221227_111230.jpg",
          "caption": "Mood indigo"
        },
        {
          "src": "../img/memories/IITB/Mood indigo/IMG_20221227_112643.jpg",
          "caption": "Mood indigo"
        },
        {
          "src": "../img/memories/IITB/Mood indigo/IMG_20221227_124951.jpg",
          "caption": "Mood indigo"
        },
        {
          "src": "../img/memories/IITB/Mood indigo/IMG_20221229_020024.jpg",
          "caption": "Mood indigo"
        }
      ],
      "Road Painting": [
        {
          "src": "../img/memories/IITB/Road Painting/IMG_20240311_202020.jpg",
          "caption": "Road Painting"
        },
        {
          "src": "../img/memories/IITB/Road Painting/IMG_20240311_212337.jpg",
          "caption": "Road Painting"
        },
        {
          "src": "../img/memories/IITB/Road Painting/IMG_20240311_220133.jpg",
          "caption": "Road Painting"
        }
      ]
    },
    "albumMeta": {
      "Convocation": {
        "title": "Convocation",
        "intro": "IIT Bombay · Convocation",
        "cover": "../img/memories/IITB/Convocation/839b1c9c6644e081526234446a8ecc96.jpg"
      },
      "Hostel Room": {
        "title": "Hostel Room",
        "intro": "IIT Bombay · Hostel Room",
        "cover": "../img/memories/IITB/Hostel Room/IMG_20230526_191851.jpg"
      },
      "Institute Valfi": {
        "title": "Institute Valfi",
        "intro": "IIT Bombay · Institute Valfi",
        "cover": "../img/memories/IITB/Institute Valfi/IMG-20230427-WA0177.jpg"
      },
      "Lab": {
        "title": "Lab",
        "intro": "IIT Bombay · Lab",
        "cover": "../img/memories/IITB/Lab/Workshop First year.jpg"
      },
      "Mood indigo": {
        "title": "Mood indigo",
        "intro": "IIT Bombay · Mood indigo",
        "cover": "../img/memories/IITB/Mood indigo/IMG_20190821_203645.jpg"
      },
      "Road Painting": {
        "title": "Road Painting",
        "intro": "IIT Bombay · Road Painting",
        "cover": "../img/memories/IITB/Road Painting/IMG_20240311_202020.jpg"
      }
    }
  },
  "Rieco": {
    "type": "nested",
    "albums": {
      "Outbound 2026": [
        {
          "src": "../img/memories/Rieco/Outbound 2026/AI & Automation Champion Award receiving_.jpg",
          "caption": "AI & Automation Champion"
        },
        {
          "src": "../img/memories/Rieco/Outbound 2026/Outbound Event.jpg",
          "caption": "Outbound event"
        }
      ]
    },
    "albumMeta": {
      "Outbound 2026": {
        "title": "Outbound",
        "intro": "Rieco · Outbound",
        "cover": "../img/memories/Rieco/Outbound 2026/AI & Automation Champion Award receiving_.jpg"
      }
    }
  },
  "Trips": {
    "type": "nested",
    "albums": {
      "Alibaug 2024": [
        {
          "src": "../img/memories/Trips/Alibaug 2024/IMG-20240309-WA0024.jpg",
          "caption": "Alibaug"
        },
        {
          "src": "../img/memories/Trips/Alibaug 2024/IMG-20240309-WA0039.jpg",
          "caption": "Alibaug"
        },
        {
          "src": "../img/memories/Trips/Alibaug 2024/IMG-20240310-WA0073.jpg",
          "caption": "Alibaug"
        },
        {
          "src": "../img/memories/Trips/Alibaug 2024/IMG_20240309_100800.jpg",
          "caption": "Alibaug"
        },
        {
          "src": "../img/memories/Trips/Alibaug 2024/IMG_20240309_184131.jpg",
          "caption": "Alibaug"
        }
      ],
      "Bandhardhara": [
        {
          "src": "../img/memories/Trips/Bandhardhara/IMG_20230107_182248.jpg",
          "caption": "Bandhardhara"
        },
        {
          "src": "../img/memories/Trips/Bandhardhara/IMG_20230108_114235.jpg",
          "caption": "Bandhardhara"
        }
      ],
      "Delhi": [
        {
          "src": "../img/memories/Trips/Delhi/IMG-20220529-WA0009.jpg",
          "caption": "Delhi"
        },
        {
          "src": "../img/memories/Trips/Delhi/IMG-20220612-WA0019.jpg",
          "caption": "Delhi"
        },
        {
          "src": "../img/memories/Trips/Delhi/IMG-20220612-WA0033.jpg",
          "caption": "Delhi"
        },
        {
          "src": "../img/memories/Trips/Delhi/IMG-20220626-WA0080.jpg",
          "caption": "Delhi"
        },
        {
          "src": "../img/memories/Trips/Delhi/IMG_20220612_142739.jpg",
          "caption": "Delhi"
        },
        {
          "src": "../img/memories/Trips/Delhi/IMG_4956.jpg",
          "caption": "Delhi"
        }
      ],
      "Goa 2024": [
        {
          "src": "../img/memories/Trips/Goa 2024/IMG-20241101-WA0025.jpg",
          "caption": "Goa"
        },
        {
          "src": "../img/memories/Trips/Goa 2024/IMG_20241031_145213.jpg",
          "caption": "Goa"
        },
        {
          "src": "../img/memories/Trips/Goa 2024/IMG_20241101_132021.jpg",
          "caption": "Goa"
        },
        {
          "src": "../img/memories/Trips/Goa 2024/IMG_20241101_182928.jpg",
          "caption": "Goa"
        },
        {
          "src": "../img/memories/Trips/Goa 2024/IMG_20241101_183312.jpg",
          "caption": "Goa"
        },
        {
          "src": "../img/memories/Trips/Goa 2024/IMG_20241102_154630.jpg",
          "caption": "Goa"
        }
      ],
      "Imagica": [
        {
          "src": "../img/memories/Trips/Imagica/IMG_1679.jpg",
          "caption": "Imagica"
        },
        {
          "src": "../img/memories/Trips/Imagica/IMG_20220226_153333_463.jpg",
          "caption": "Imagica"
        },
        {
          "src": "../img/memories/Trips/Imagica/IMG_20220226_153333_505.jpg",
          "caption": "Imagica"
        }
      ],
      "Juhu Beach": [
        {
          "src": "../img/memories/Trips/Juhu Beach/IMG_20220924_080433.jpg",
          "caption": "Juhu Beach"
        },
        {
          "src": "../img/memories/Trips/Juhu Beach/IMG_6807 2.JPG",
          "caption": "Juhu Beach"
        },
        {
          "src": "../img/memories/Trips/Juhu Beach/IMG_6835 2.jpg",
          "caption": "Juhu Beach"
        }
      ],
      "Lonavala": [
        {
          "src": "../img/memories/Trips/Lonavala/20230507_133740835_iOS.jpg",
          "caption": "Lonavala"
        },
        {
          "src": "../img/memories/Trips/Lonavala/20230508_091316364_iOS.jpg",
          "caption": "Lonavala"
        },
        {
          "src": "../img/memories/Trips/Lonavala/IMG20230129114853.jpg",
          "caption": "Lonavala"
        },
        {
          "src": "../img/memories/Trips/Lonavala/IMG_20230128_104512.jpg",
          "caption": "Lonavala"
        },
        {
          "src": "../img/memories/Trips/Lonavala/IMG_20230128_104554.jpg",
          "caption": "Lonavala"
        },
        {
          "src": "../img/memories/Trips/Lonavala/IMG_20230128_120728.jpg",
          "caption": "Lonavala"
        },
        {
          "src": "../img/memories/Trips/Lonavala/IMG_20230508_160302.jpg",
          "caption": "Lonavala"
        }
      ],
      "Mahabaleshwar": [
        {
          "src": "../img/memories/Trips/Mahabaleshwar/IMG_20240629_133707.jpg",
          "caption": "Mahabaleshwar"
        }
      ],
      "Pawna Lake 2026": [
        {
          "src": "../img/memories/Trips/Pawna Lake 2026/Pawna-1.jpeg",
          "caption": "Pawna Lake"
        },
        {
          "src": "../img/memories/Trips/Pawna Lake 2026/Pawna-2.jpeg",
          "caption": "Pawna Lake"
        },
        {
          "src": "../img/memories/Trips/Pawna Lake 2026/Pawna-3.jpg",
          "caption": "Pawna Lake"
        }
      ],
      "Ratnagiri 2025": [
        {
          "src": "../img/memories/Trips/Ratnagiri 2025/IMG_20250414_130454.jpg",
          "caption": "Ratnagiri"
        },
        {
          "src": "../img/memories/Trips/Ratnagiri 2025/IMG_20250414_164730.jpg",
          "caption": "Ratnagiri"
        },
        {
          "src": "../img/memories/Trips/Ratnagiri 2025/IMG_8007.jpg",
          "caption": "Ratnagiri"
        }
      ],
      "Sanjay Gandhi National Park 2024": [
        {
          "src": "../img/memories/Trips/Sanjay Gandhi National Park 2024/IMG_20240602_103023.jpg",
          "caption": "Sanjay Gandhi National Park"
        },
        {
          "src": "../img/memories/Trips/Sanjay Gandhi National Park 2024/IMG_20240602_103339.jpg",
          "caption": "Sanjay Gandhi National Park"
        }
      ],
      "Sinhgad Fort 2024": [
        {
          "src": "../img/memories/Trips/Sinhgad Fort 2024/IMG-20250105-WA0028.jpg",
          "caption": "Sinhgad Fort"
        },
        {
          "src": "../img/memories/Trips/Sinhgad Fort 2024/IMG_20250104_063729.jpg",
          "caption": "Sinhgad Fort"
        },
        {
          "src": "../img/memories/Trips/Sinhgad Fort 2024/IMG_20250104_090706.jpg",
          "caption": "Sinhgad Fort"
        },
        {
          "src": "../img/memories/Trips/Sinhgad Fort 2024/IMG_20250104_091910_Burst01.jpg",
          "caption": "Sinhgad Fort"
        }
      ],
      "Visapur Trek": [
        {
          "src": "../img/memories/Trips/Visapur Trek/IMG_20260808_145535.jpg",
          "caption": "Visapur Trek"
        },
        {
          "src": "../img/memories/Trips/Visapur Trek/IMG_20260808_145557.jpg",
          "caption": "Visapur Trek"
        },
        {
          "src": "../img/memories/Trips/Visapur Trek/IMG_20260808_145610.jpg",
          "caption": "Visapur Trek"
        }
      ]
    },
    "albumMeta": {
      "Alibaug 2024": {
        "title": "Alibaug",
        "intro": "Trips · Alibaug",
        "cover": "../img/memories/Trips/Alibaug 2024/IMG-20240309-WA0024.jpg"
      },
      "Bandhardhara": {
        "title": "Bandhardhara",
        "intro": "Trips · Bandhardhara",
        "cover": "../img/memories/Trips/Bandhardhara/IMG_20230107_182248.jpg"
      },
      "Delhi": {
        "title": "Delhi",
        "intro": "Trips · Delhi",
        "cover": "../img/memories/Trips/Delhi/IMG-20220529-WA0009.jpg"
      },
      "Goa 2024": {
        "title": "Goa",
        "intro": "Trips · Goa",
        "cover": "../img/memories/Trips/Goa 2024/IMG-20241101-WA0025.jpg"
      },
      "Imagica": {
        "title": "Imagica",
        "intro": "Trips · Imagica",
        "cover": "../img/memories/Trips/Imagica/IMG_1679.jpg"
      },
      "Juhu Beach": {
        "title": "Juhu Beach",
        "intro": "Trips · Juhu Beach",
        "cover": "../img/memories/Trips/Juhu Beach/IMG_20220924_080433.jpg"
      },
      "Lonavala": {
        "title": "Lonavala",
        "intro": "Trips · Lonavala",
        "cover": "../img/memories/Trips/Lonavala/20230507_133740835_iOS.jpg"
      },
      "Mahabaleshwar": {
        "title": "Mahabaleshwar",
        "intro": "Trips · Mahabaleshwar",
        "cover": "../img/memories/Trips/Mahabaleshwar/IMG_20240629_133707.jpg"
      },
      "Pawna Lake 2026": {
        "title": "Pawna Lake",
        "intro": "Trips · Pawna Lake",
        "cover": "../img/memories/Trips/Pawna Lake 2026/Pawna-1.jpeg"
      },
      "Ratnagiri 2025": {
        "title": "Ratnagiri",
        "intro": "Trips · Ratnagiri",
        "cover": "../img/memories/Trips/Ratnagiri 2025/IMG_20250414_130454.jpg"
      },
      "Sanjay Gandhi National Park 2024": {
        "title": "Sanjay Gandhi National Park",
        "intro": "Trips · Sanjay Gandhi National Park",
        "cover": "../img/memories/Trips/Sanjay Gandhi National Park 2024/IMG_20240602_103023.jpg"
      },
      "Sinhgad Fort 2024": {
        "title": "Sinhgad Fort",
        "intro": "Trips · Sinhgad Fort",
        "cover": "../img/memories/Trips/Sinhgad Fort 2024/IMG-20250105-WA0028.jpg"
      },
      "Visapur Trek": {
        "title": "Visapur Trek",
        "intro": "Trips · Visapur Trek",
        "cover": "../img/memories/Trips/Visapur Trek/IMG_20260808_145535.jpg"
      }
    }
  }
};

const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get("category");
const album = urlParams.get("album");

const titleEl = document.getElementById("gallery-title");
const introEl = document.getElementById("gallery-intro");
const galleryGrid = document.getElementById("gallery-grid");
const backLink = document.querySelector(".gallery-back");

const collection = memoryAlbums[category];
const meta = albumMeta[category];

let images = [];
let currentIndex = 0;
const lightbox = document.getElementById("photo-lightbox");
const lightboxImg = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("figcaption");

function openPhoto(index) {
    if (!images.length) return;
    currentIndex = index;
    const item = images[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || "Photo";
    lightboxCaption.textContent = `${currentIndex + 1} / ${images.length}`;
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

function renderPhotoGrid(list, showLabels = false) {
    images = list;
    galleryGrid.innerHTML = "";
    galleryGrid.className = "gallery-grid";
    list.forEach((item, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = showLabels ? "gallery-card" : "gallery-card gallery-card--nolabel";
        const alt = item.caption || "Photo";
        button.innerHTML = showLabels
            ? `<img src="${item.src}" alt="${alt}"><span>${alt}</span>`
            : `<img src="${item.src}" alt="${alt}">`;
        button.addEventListener("click", () => openPhoto(index));
        galleryGrid.appendChild(button);
    });
}

function renderNestedAlbums(data) {
    galleryGrid.className = "memory-grid";
    galleryGrid.innerHTML = "";
    Object.keys(data.albums).forEach((name) => {
        const cover = data.albumMeta[name].cover;
        const count = data.albums[name].length;
        const label = data.albumMeta[name].title || name;
        const a = document.createElement("a");
        a.className = "memory-item";
        a.href = `gallery.html?category=${encodeURIComponent(category)}&album=${encodeURIComponent(name)}`;
        a.innerHTML = `
            <img src="${cover}" alt="${label} album cover">
            <div class="memory-item__meta">
                <h2>${label}</h2>
                <p>${count} photo${count === 1 ? "" : "s"}</p>
            </div>
        `;
        galleryGrid.appendChild(a);
    });
}

if (!collection || !meta) {
    titleEl.textContent = "Album not found";
    introEl.textContent = "That album doesn’t exist yet. Pick one from Memories.";
} else if (collection.type === "nested" && !album) {
    titleEl.textContent = meta.title;
    introEl.textContent = meta.intro;
    document.title = `${meta.title} | Memories | Prathyush Thunguri`;
    if (backLink) {
        backLink.href = "index.html";
        backLink.innerHTML = '<i class="fas fa-arrow-left"></i> Back to Memories';
    }
    renderNestedAlbums(collection);
} else if (collection.type === "nested" && album) {
    const list = collection.albums[album] || [];
    const sub = collection.albumMeta[album];
    titleEl.textContent = sub ? sub.title : album;
    introEl.textContent = sub ? sub.intro : meta.intro;
    document.title = `${titleEl.textContent} | Memories | Prathyush Thunguri`;
    if (backLink) {
        backLink.href = `gallery.html?category=${encodeURIComponent(category)}`;
        backLink.innerHTML = `<i class="fas fa-arrow-left"></i> Back to ${meta.title}`;
    }
    if (list.length) {
        renderPhotoGrid(list);
    } else {
        galleryGrid.innerHTML = `<p class="gallery-empty">No photos in this album yet.</p>`;
    }
} else {
    titleEl.textContent = meta.title;
    introEl.textContent = meta.intro;
    document.title = `${meta.title} | Memories | Prathyush Thunguri`;
    if (backLink) {
        backLink.href = "index.html";
        backLink.innerHTML = '<i class="fas fa-arrow-left"></i> Back to Memories';
    }
    renderPhotoGrid(collection.images || [], true);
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

function setSidebarOpen(open) {
    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;
    sidebar.classList.toggle("show", open);
    document.body.classList.toggle("nav-open", open);

    let backdrop = document.querySelector(".nav-backdrop");
    if (open) {
        if (!backdrop) {
            backdrop = document.createElement("button");
            backdrop.type = "button";
            backdrop.className = "nav-backdrop";
            backdrop.setAttribute("aria-label", "Close menu");
            backdrop.addEventListener("click", () => setSidebarOpen(false));
            document.body.appendChild(backdrop);
        }
    } else if (backdrop) {
        backdrop.remove();
    }
}

function toggleSidebar() {
    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;
    setSidebarOpen(!sidebar.classList.contains("show"));
}

(function initMobileNav() {
    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;

    sidebar.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => setSidebarOpen(false));
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
            setSidebarOpen(false);
        }
    });
})();
