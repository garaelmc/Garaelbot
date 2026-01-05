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
    name: `rechazarhelper`,
  },
  async execute(interaction, client, args) {
    const userid = args[0];

    const embed = new EmbedBuilder()
      .setTitle(`Lo lamentamos pero haz sido rechazado para el rol de Helper`)
      .setImage(
        `https://cdn.discordapp.com/attachments/1044354959950487692/1080297155618680903/Copia_de_POLLOGANGBOTPLUS_4.png`
      )
      .setDescription(
        `
            ${interaction.fields.getTextInputValue("razonrechazo")}
             `
      )
      .setFooter({
        text: `Presiona el boton de Aceptar para cerrar el ticket`,
      });

    const button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`cerrarticket`)
        .setLabel(`Aceptar`)
        .setStyle(ButtonStyle.Danger)
    );

    await interaction.channel.send({
      content: `<@${userid}>`,
      embeds: [embed],
      components: [button],
    });

    await interaction.reply({
      content: `Usuario Rechazado`,
      ephemeral: true,
    });
  },
};
