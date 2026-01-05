const {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  ModalBuilder,
  ActionRowBuilder,
  TextInputBuilder,
  TextInputStyle,
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("codigo")
    .setDescription("Envia un codigo al canal sin que se borre!!"),
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   */
  async execute(interaction, client) {
    const modal = new ModalBuilder()
      .setCustomId(`codigo`)
      .setTitle(`Envia un codigo al canal`);

    const textInput = new TextInputBuilder()
      .setCustomId(`codigoembed`)
      .setLabel(`Pega tu codigo aqui!!`)
      .setRequired(true)
      .setStyle(TextInputStyle.Paragraph)
      .setMinLength(1)
      .setMaxLength(4000);

    modal.addComponents(new ActionRowBuilder().addComponents(textInput));

    await interaction.showModal(modal);
  },
};
