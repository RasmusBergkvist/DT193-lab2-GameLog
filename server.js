require("dotenv").config();

//Inkluderar fastify och skapar en ny instans
const fastify = require('fastify')({
  logger: true,
  ajv: {
    customOptions: {
      allErrors: true
    }
  }
});

//Registerar connectDB som plugin
fastify.register(require("./config/db"));

//Routes 
fastify.get('/', async (request, reply) => {
  return { message: 'API is running' }
});

fastify.register(require("./routes/game.route"), { prefix: "/games" });


//Port
const port = process.env.PORT || 5000;

//Startar applikationen
const start = async () => {
  try {
    //Lyssnar på vilken port som servern startar på, host: "0.0.0.0." krävs av render. 
    await fastify.listen({ port: port, host: "0.0.0.0"})
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()