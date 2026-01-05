const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  PermissionFlagsBits,
} = require("discord.js");

module.exports = {
  data: {
    name: `reporte`,
  },
  async execute(interaction, client) {
    const embed2 = new EmbedBuilder()
      .setTitle(`Hola ${interaction.user.username}`)
      .setColor("#313338")
      .setDescription(
        `Te solicitamos que nos proporciones el usuario a reportar y el motivo de este reporte. En breve un moderador se pondra en contacto contigo mediante este canal.`
      )
      .setFooter({
        text: `Si tienes pruebas no dudes en enviarlas | Recuerda que el mal uso de este canal puede ser sancionado.`,
      });

    const button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`cerrarticket`)
        .setLabel(`Cerrar ticket`)
        .setEmoji(`🗑`)
        .setStyle(ButtonStyle.Danger)
    );

    const channelexist = interaction.guild.channels.cache.find(
      (c) => c.name === `ticket reporte ${interaction.user.username}`
    );

    if (channelexist)
      return interaction.reply({
        content: `Ya tienes un ticket abierto, no puedes abrir mas`,
        ephemeral: true,
      });

    const channel = await interaction.channel.threads.create({
      name: `ticket reporte ${interaction.user.username}`,
      reason: "Ticket Reporte",
      type: ChannelType.PrivateThread,
        invitable: false
    });
    await channel.members.add(interaction.user.id);

    const log = interaction.guild.channels.cache.get(`1087154630644989992`);

    await interaction.reply({
      content: `Tu ticket de reporte se creo correctamente en <#${channel.id}>`,
      ephemeral: true,
    });

    await log.send({
      content: `Se creo un ticket de reporte en ${channel} de <@${interaction.user.id}>`,
    });

    channel.send({
      content: `<@${interaction.user.id}>`,
      embeds: [embed2],
      components: [button],
    });
  },
};
