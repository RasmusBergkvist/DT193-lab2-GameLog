const mongoose = require("mongoose");

//Konfigurerar lokal DNS till 8.8.8.8 och 1.1.1.1 för MongoDB Atlas
const dns = require('dns')
dns.setServers(['8.8.8.8', '1.1.1.1']);

//Skapar anslutning
const connectDB = async(fastify)=> {
    await mongoose.connect(process.env.MONGO_URI);
    fastify.log.info("Connect to Mongo DB!")

    //Stänger anslutning om servern stoppas
    fastify.addHook("onClose", async ()=> {
        await mongoose.connection.close();
    })
}

//Exportera anslutning
module.exports = connectDB;