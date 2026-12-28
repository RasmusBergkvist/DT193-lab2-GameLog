const mongoose = require("mongoose");

//Skapa schema med properties och värde
const gameSchema = new mongoose.Schema({
    title: {
        type: String,
        unique: true,
        required: true,
        trim: true
    },

    platform: {
        type: String,
        required: true,
        trim: true
    },
    releaseYear: {
        type: Number,
        required: true,
    },
    hasPlayed: {
        type: Boolean,
        required: true,
    }
},
    {
        timestamps: true
    });

//Inkluderar schema till modellen Game
const Game = mongoose.model("Game", gameSchema);

//Exportera modellen
module.exports = Game;