const {
  EmbedBuilder,
  Events,
  AuditLogEvent,
  MessageType,
  Message,
} = require(`discord.js`);

module.exports = {
  name: "messageDelete",
  /**
   *
   * @param {Message} message
   */
  execute(message, interaction, client) {
    message.guild
      .fetchAuditLogs({
        type: AuditLogEvent.MessageDelete,
      })
      .then(async (audit) => {
        const autor = message.author;

        let msg = message.content;

        if (!msg) return;

        if (msg.lenght > 4096)
          msg = "Este mensaje es demasiado largo para ser mostrado.";

        const channelID = `1066720878538264678`;

        const Channel = await message.guild.channels.cache.get(channelID);

        if (!Channel) return;

        const embed = new EmbedBuilder()
          .setTitle(`Mensaje eliminado:`)
          .setColor("Red")
          .setDescription(msg)
          .addFields({
            name: `Canal del mensaje`,
            value: `${message.channel}`,
          })
          .addFields({
            name: `Autor del mensaje`,
            value: `${autor} (${autor.username})`,
          })
          .setTimestamp();

        Channel.send({ embeds: [embed] });
      });
  },
};
