const { EmbedBuilder, Client, ModalSubmitInteraction } = require("discord.js");

module.exports = {
  data: {
    name: `apelacion`,
  },
  /**
   *
   * @param {ModalSubmitInteraction} interaction
   * @param {Client} client
   */
  async execute(interaction, client, args) {
    const userId = args[0];

    const user = client.users.cache.get(userId);

    const logChannel =
      interaction.guild.channels.cache.get(`1128781190455889951`);

    const embed = new EmbedBuilder().setTitle(
      `Hola ${user.username} se ha rechazado tu apelación en PolloGang`
    ).setDescription(`**Razon:** 
          \`\`\`${interaction.fields.getTextInputValue("apelaciontext")}\`\`\`
           `);

    try {
      await user.send({ embeds: [embed] });
    } catch (error) {}

    await interaction.reply({
      content: `Apelacion Rechazada`,
      ephemeral: true,
    });

    await interaction.channel.delete();

    await logChannel.send({
      content: `Se ha rechazado la apelacion de <@${user.id}> (${user.username})`,
    });
  },
};
