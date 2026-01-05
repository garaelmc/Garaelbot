const { Activity, ActivityType } = require("discord.js");
const { loadCommands } = require("../Handlers/commandHandler");

const config = require(`${process.cwd()}/config.json`);

const mongoose = require("mongoose");

module.exports = {
  name: "clientReady",
  once: true,
  async execute(client) {
    console.log("Estoy listo bro");

    if (!process.env.MONGO_URL) return console.log("Falta la URL de MongoDB en el .env");

    mongoose.connect(process.env.MONGO_URL);

    if (mongoose.connect) {
      console.log(`Conectado a la base de datos con exito bro :)`);
    }

    client.user.setPresence({
      activities: [
        {
          name: `GaraelMC`,
          type: ActivityType.Watching,
        },
      ],
    });

    loadCommands(client);
  },
};
