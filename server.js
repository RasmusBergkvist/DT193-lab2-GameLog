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



//Startar applikationen
const start = async () => {
  try {
    await fastify.listen({ port: 5000 })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()