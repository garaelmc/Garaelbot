/*
© Codigo creado por la PolloGang discord.gg/pollogang
Queda Totalmente Prohibida la Distribucion de este codigo.
*/
const {
  EmbedBuilder,
  PermissionFlagsBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

module.exports = {
  data: {
    name: "sienviar",
  },
  async execute(interaction, client, args) {
    const embed = interaction.message.embeds[0];

    const link = interaction.message.components[0];

    const button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`aceptarbot`)
        .setLabel(`Aceptar Bot`)
        .setEmoji(`✅`)
        .setStyle(ButtonStyle.Success),

      new ButtonBuilder()
        .setCustomId(`rechazarbot_${interaction.user.id}`)
        .setLabel(`Rechazar Bot`)
        .setEmoji(`❌`)
        .setStyle(ButtonStyle.Secondary)
    );

    const channel = interaction.guild.channels.cache.get(`1082892488345399388`);

    await channel.send({ embeds: [embed], components: [link, button] });
    await interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("Green")
          .setDescription(
            `✅ Tu solicitud para publicar tu bot en la Bot List ha sido enviada`
          ),
      ],
      ephemeral: true,
    });
  },
};
