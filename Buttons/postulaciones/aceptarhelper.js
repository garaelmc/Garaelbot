/*
© Codigo creado por la PolloGang discord.gg/pollogang
Queda Totalmente Prohibida la Distribucion de este codigo.
*/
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
    name: `aceptarhelper`,
  },
  async execute(interaction, client, args) {
    const userid = args[0];

    const button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`darhelper`)
        .setLabel(`Aceptar`)
        .setEmoji(`✅`)
        .setStyle(ButtonStyle.Success)
    );

    const hperm = interaction.member.roles.cache.has(`982804885860941924`);

    if (!hperm)
      return interaction.reply({
        content: `No puedes utilizar este boton`,
        ephemeral: true,
      });

    const embed = new EmbedBuilder()
      .setTitle(`Felicitaciones haz sido aceptado para el rol de Helper`)
      .setColor("Green")
      .setImage(
        "https://cdn.discordapp.com/attachments/1044354959950487692/1080295733443448944/Copia_de_POLLOGANGBOTPLUS_3.png"
      )
      .setDescription(
        `Presiona el boton de **Aceptar** para obtener tu rol y cerrar el ticket`
      );

    await interaction.channel.send({
      content: `<@${userid}>`,
      embeds: [embed],
      components: [button],
    });
  },
};
