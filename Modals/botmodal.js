const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  PermissionFlagsBits,
  PermissionsBitField,
  ModalSubmitInteraction,
  Client,
} = require("discord.js");

module.exports = {
  data: {
    name: `botmodal`,
  },
  /**
   *
   * @param {ModalSubmitInteraction} interaction
   * @param {Client} client
   */
  async execute(interaction, client, args) {
    const split = args[0];
    try {
      const user = await client.users.fetch(split);

      await user.send({
        embeds: [
          new EmbedBuilder()
            .setTitle(
              `Rechazo de solicitud de tu bot en nuestro servidor de Discord POLLOGAN OFICIAL`
            )
            .setDescription(interaction.fields.getTextInputValue("razonbot")),
        ],
      });

      await interaction.reply({
        content: `Respuesta enviada al usuario correctamente.`,
        ephemeral: true,
      });

      await interaction.message.delete();
    } catch (error) {
      console.log(error);
      await interaction.reply({
        content: `Algo salio mal al intentar enviar el mensaje al usuario, probablemente tiene los dm deshabilitados.`,
        ephemeral: true,
      });
    }
  },
};
