const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve static frontend files
app.use(express.static("public"));

// Serve albums folder
app.use("/albums", express.static(path.join(__dirname, "albums")));

// API to get album structure
app.get("/api/albums", (req, res) => {
    const albumsDir = path.join(__dirname, "albums");

    const albums = fs.readdirSync(albumsDir, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory())
        .map(dirent => {
            const albumName = dirent.name;
            const albumPath = path.join(albumsDir, albumName);

            const files = fs.readdirSync(albumPath);

            const favouritesPath = path.join(albumPath, "favourites");
            let favourites = [];

            if (fs.existsSync(favouritesPath)) {
                favourites = fs.readdirSync(favouritesPath)
                    .filter(file => /\.(jpg|jpeg|png|webp)$/i.test(file));
            }

            const images = files
                .filter(file => /\.(jpg|jpeg|png|webp)$/i.test(file));

            return {
                name: albumName,
                favourites,
                images
            };
        });

    res.json(albums);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
