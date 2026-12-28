//Inkluderar hjälpmetod för att kontrollera id
const { isValidObjectId } = require("mongoose");

//Inkluderar modellen Game
const Game = require("../models/game.model");

//Hämtar alla spel
exports.getAllGames = async (request, reply) => {
    try {
        return await Game.find();
    } catch (error) {
        return reply.code(500).send({ message: "Could not get games", error: error.message });
    }
}

//Hämtar spel efter id
exports.getGameById = async (request, reply) => {
    try {
        //Hämtar id
        const id = request.params.id;

        //Kontrollera att det är ett giltigt id
        if (!isValidObjectId(id)) {
            return reply.code(400).send({ message: "Invalid ID!" });
        }

        //Hämtar spel
        const game = await Game.findById(id);

        if (!game) {
            return reply.code(404).send({ message: "Game not found." });
        }

        return game;

    } catch (error) {
        return reply.code(500).send({ message: "Could not get game", error: error.message });
    }
}

//Lägg till nytt spel
exports.addGame = async (request, reply) => {
    try {

        //Lägger till spel från inmatad data
        const newGame = await Game.create(request.body);
        return reply.code(201).send({ message: "Game added!", game: newGame });

    } catch (error) {
        //Om spel redan finns tillagt
        if (error.code === 11000) {
            return reply.code(409).send({ message: "Game already exists!" })
        }
        return reply.code(500).send({ message: "Could not add game", error: error.message });

    }
}

//Uppdatera ett spel
exports.updateGame = async (request, reply) => {
    try {
        //Hämtar id
        const id = request.params.id;

        //Kontrollera att det är ett giltigt id
        if (!isValidObjectId(id)) {
            return reply.code(400).send({ message: "Invalid ID!" });
        }

        //Uppdatera spel efter id
        const editGame = await Game.findByIdAndUpdate(id, request.body, { new: true, runValidators: true });

        //Om id inte hittas. 
        if (!editGame) {
            return reply.code(404).send({ message: "Could not find game to update" })
        }

        return reply.code(200).send({ message: "Game updated!", game: editGame });

    } catch (error) {
        //Om speltitel redan finns sparat till en annat spel.
        if (error.code === 11000) {
            return reply.code(409).send({ message: "Game already exists!" })
        }
        return reply.code(500).send({ message: "Could not update game", error: error.message });

    }

}

//Radera ett spel
exports.deleteGame = async (request, reply) => {
    try {
        //Hämtar id
        const id = request.params.id;

        //Kontrollera att det är ett giltigt id
        if (!isValidObjectId(id)) {
            return reply.code(400).send({ message: "Invalid ID!" });
        }

        //Tar bort spel efter id
        const removeGame = await Game.findByIdAndDelete(id);

        //Om id inte hittas. 
        if (!removeGame) {
            return reply.code(404).send({ message: "Could not find game to delete" })
        }

        return reply.code(200).send({ message: "Game deleted!" });
    } catch (error) {

        return reply.code(500).send({ message: "Could not delete game", error: error.message });

    }

}

