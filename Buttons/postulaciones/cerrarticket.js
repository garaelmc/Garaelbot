const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  PermissionFlagsBits,
  PermissionsBitField,
} = require("discord.js");

module.exports = {
  data: {
    name: `cerrarticket`,
  },
  async execute(interaction, client) {
    const hperm = interaction.member.roles.cache.has(`982804885860941924`);

    if (!hperm)
      return interaction.reply({
        content: `No puedes utilizar este boton`,
        ephemeral: true,
      });

    await interaction.channel.delete();
  },
};
