const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let favorites = [];

app.get("/", (req, res) => {
    res.send("Movie Backend Running");
});

app.get("/favorites", (req, res) => {
    res.json(favorites);
});

app.post("/favorites", (req, res) => {
    favorites.push(req.body);

    res.json({
        message: "Movie Added",
        favorites,
    });
});

app.delete("/favorites/:id", (req, res) => {
    favorites = favorites.filter(
        (movie) => movie.imdbID !== req.params.id
    );

    res.json({
        message: "Movie Deleted",
        favorites,
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});