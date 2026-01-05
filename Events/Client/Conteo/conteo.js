const { EmbedBuilder, Message } = require("discord.js");
const conteoSchema = require("../../../Schemas/conteoSchema")

module.exports = {
  name: "messageCreate",
  /**
   *
   * @param {Message} message
   */
  async execute(message) {
    if (message.author.bot) return;

    const data = await conteoSchema.findOne({ Guild: message.guild.id });

    if (!data || message.channel.id !== data.Channel) return;

    const number = parseInt(message.content);

    if (!isNaN(number)) {
      if (!data.permitirMulticonteo) {
        if (data.lastUser === message.author.id) {
          const embedError = new EmbedBuilder()
            .setTitle(`${message.author.username} ha arruinado el conteo`)
            .setDescription(
              `Un usuario no puede contar mas de una vez seguida`
            );

          message.channel.send({ embeds: [embedError] });
          message.react("❌");
          data.lastUser = null;
          data.Count = 0;
          await data.save();
          return;
        }
      }

      if (number === data.Count + 1) {
        data.Count = number;
        data.lastUser = message.author.id;
        await data.save();
        message.react("✅");
      } else {
        const embedError = new EmbedBuilder()
          .setTitle(`${message.author.username} ha arruinado el conteo`)
          .setDescription(`El numero no es el correcto bro`);

        message.channel.send({ embeds: [embedError] });
        message.react(`❌`);
        data.lastUser = null;
        data.Count = 0;
        await data.save();
      }
    }
  },
};
