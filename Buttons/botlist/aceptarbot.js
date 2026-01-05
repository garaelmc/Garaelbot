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
  ButtonInteraction,
} = require("discord.js");

module.exports = {
  data: {
    name: "aceptarbot",
  },
  /**
   *
   * @param {ButtonInteraction} interaction
   */
  async execute(interaction, client, args) {
    const embed = interaction.message.embeds[0];

    const link = interaction.message.components[0];

    const channel = interaction.guild.channels.cache.get(`1054226229781344266`);

    await channel.send({ embeds: [embed], components: [link] });
    await interaction.message.delete();
    await interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("Green")
          .setDescription(`✅ El bot fue aceptado`),
      ],
      ephemeral: true,
    });

    await interaction.message.delete();
  },
};
