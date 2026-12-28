//Hämtar controller 
const gameController = require("../controllers/game.controller");

//Nuvarande år till validering
const currentYear = new Date().getFullYear();


//Valideringsshema
const validationSchema = {
    schema: {
        body: {
            type: "object",
            required: ["title", "platform", "releaseYear", "hasPlayed"],
            properties: {
                title: { type: "string", minLength: 1 },
                platform: { type: "string", minLength: 2 },
                releaseYear: { type: "integer", minimum: 1970, maximum: currentYear },
                hasPlayed: { type: "boolean" }
            }
        }
    }
}


//Routes
async function gameRoutes(fastify, options) {

    //Hämtar alla spel
    fastify.get("/", gameController.getAllGames);

    //Hämtar enskilt spel efter id
    fastify.get("/:id", gameController.getGameById);

    //Lägg till spel
    fastify.post("/", validationSchema, gameController.addGame);

    //Uppdatera spel
    fastify.put("/:id", validationSchema, gameController.updateGame);

    //Radera spel
    fastify.delete("/:id", gameController.deleteGame);

}

//Exportera gameRoutes
module.exports = gameRoutes;