/*
© Codigo creado por la PolloGang discord.gg/pollogang
Queda Totalmente Prohibida la Distribucion de este codigo.
*/
const {
  ButtonInteraction,
  ActionRowBuilder,
  TextInputBuilder,
  TextInputStyle,
  ModalBuilder,
  EmbedBuilder,
} = require("discord.js");

module.exports = {
  data: {
    name: "rechazarbot",
  },
  /**
   *
   * @param {ButtonInteraction} interaction
   */
  async execute(interaction, client, args) {
    const split = args[0];

    const modal = new ModalBuilder()
      .setCustomId(`botmodal_${split}`)
      .setTitle(`Escribe una razon`);

    const textinput = new TextInputBuilder()
      .setCustomId(`razonbot`)
      .setLabel(`Razon por aca!`)
      .setRequired(true)
      .setStyle(TextInputStyle.Paragraph)
      .setMaxLength(1024);

    modal.addComponents(new ActionRowBuilder().addComponents(textinput));

    await interaction.showModal(modal);
  },
};
