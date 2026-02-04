const albumGrid = document.getElementById("albumGrid");
const overlay = document.getElementById("albumOverlay");
const closeOverlay = document.getElementById("closeOverlay");
const albumHero = document.getElementById("albumHero");
const albumImages = document.getElementById("albumImages");
const enterBtn = document.getElementById("enterBtn");
const heroBg = document.getElementById("heroBg");
const collageBg = document.getElementById("collageBg");

let albumsData = [];

/* Scroll */
enterBtn.addEventListener("click", () => {
    window.scrollTo({
        top: document.querySelector(".album-section").offsetTop,
        behavior: "smooth"
    });
});

/* Close overlay */
closeOverlay.addEventListener("click", () => {
    overlay.classList.remove("active");
});

/* Fetch albums */
fetch("/api/albums")
    .then(res => res.json())
    .then(data => {
        albumsData = data;
        data.forEach(album => createAlbumCard(album));
        startHeroSlideshow();
    });

/* Create Album Card */
function createAlbumCard(album) {
    const card = document.createElement("div");
    card.classList.add("album-card");

    if (album.favourites.length > 0) {
        card.style.backgroundImage =
            `url('/albums/${album.name}/favourites/${album.favourites[0]}')`;
    }

    const title = document.createElement("div");
    title.classList.add("album-title");
    title.textContent = album.name;

    card.appendChild(title);

    /* 3D Tilt */
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y / rect.height) - 0.5) * 10;
        const rotateY = ((x / rect.width) - 0.5) * -10;
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.08)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    });

    /* INSANE COLLAGE */
    card.addEventListener("mouseenter", () => {
        generateCollage(album);
    });

    card.addEventListener("click", () => openAlbum(album));

    albumGrid.appendChild(card);
}

/* Collage Generator */
function generateCollage(album) {
    collageBg.innerHTML = "";

    const images = album.favourites.slice(0, 5);

    images.forEach((imgName, index) => {
        const img = document.createElement("img");
        img.src = `/albums/${album.name}/favourites/${imgName}`;

        img.style.top = Math.random() * 80 + "%";
        img.style.left = Math.random() * 80 + "%";
        img.style.transform += ` rotate(${Math.random() * 10 - 5}deg)`;

        collageBg.appendChild(img);
    });
}

/* Open Album */
function openAlbum(album) {
    overlay.classList.add("active");
    albumImages.innerHTML = "";

    if (album.favourites.length > 0) {
        albumHero.style.backgroundImage =
            `url('/albums/${album.name}/favourites/${album.favourites[0]}')`;
    }

    album.images.forEach(image => {
        const img = document.createElement("img");
        img.src = `/albums/${album.name}/${image}`;
        albumImages.appendChild(img);
    });
}

/* Hero Slideshow */
function startHeroSlideshow() {
    if (albumsData.length === 0) return;

    let index = 0;

    function changeBackground() {
        const album = albumsData[index];

        if (album.favourites.length > 0) {
            heroBg.style.backgroundImage =
                `url('/albums/${album.name}/favourites/${album.favourites[0]}')`;
        }

        index = (index + 1) % albumsData.length;
    }

    changeBackground();
    setInterval(changeBackground, 5000);
}
