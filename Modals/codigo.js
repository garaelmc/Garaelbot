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
    name: `codigo`,
  },
  async execute(interaction, client) {
    await interaction.reply({
      content: `Tu codigo se enviara en unos instantes`,
      ephemeral: true,
    });

    let webhook;

    try {
      webhook = await interaction.channel.createWebhook({
        name: `${interaction.user.username}`,
        avatar: interaction.user.displayAvatarURL(),
      });
    } catch (error) {
      return interaction.followUp({
        content: "Algo salio mal al enviar el codigo, intenta nuevamente.",
        ephemeral: true,
      });
    }

    const embed = new EmbedBuilder().setDescription(`
          \`\`\`${interaction.fields.getTextInputValue("codigoembed")}\`\`\`
           `);

    await webhook.send({
      embeds: [embed],
    });

    await webhook.delete();
  },
};
