const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  PermissionFlagsBits,
  PermissionsBitField,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
} = require("discord.js");

module.exports = {
  data: {
    name: `rechazarhelper`,
  },
  async execute(interaction, client, args) {
    const userid = args[0];

    const hperm = interaction.member.roles.cache.has(`982804885860941924`);

    if (!hperm)
      return interaction.reply({
        content: `No puedes utilizar este boton`,
        ephemeral: true,
      });

    const modal = new ModalBuilder()
      .setCustomId(`rechazarhelper_${userid}`)
      .setTitle(`Razon del rechazo`);

    const textinput = new TextInputBuilder()
      .setCustomId(`razonrechazo`)
      .setLabel(`¿Porque decidiste rechazar a este usuario?`)
      .setRequired(true)
      .setStyle(TextInputStyle.Paragraph)
      .setMaxLength(4000);

    modal.addComponents(new ActionRowBuilder().addComponents(textinput));

    await interaction.showModal(modal);
  },
};
