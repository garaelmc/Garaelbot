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
    name: `otros`,
  },
  async execute(interaction, client) {
    const embed2 = new EmbedBuilder()
      .setTitle(`Hola ${interaction.user.username}`)
      .setColor("#313338")
      .setDescription(
        `Te solicitamos que nos proporciones el motivo por el cual creaste el ticket.`
      )
      .setFooter({
        text: `Recuerda que el mal uso de este canal puede ser sancionado.`,
      });

    const button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`cerrarticket`)
        .setLabel(`Cerrar ticket`)
        .setEmoji(`🗑`)
        .setStyle(ButtonStyle.Danger)
    );

    const channelexist = interaction.guild.channels.cache.find(
      (c) => c.name === `ticket otros ${interaction.user.username}`
    );

    if (channelexist)
      return interaction.reply({
        content: `Ya tienes un ticket abierto, no puedes abrir mas`,
        ephemeral: true,
      });

    const channel = await interaction.channel.threads.create({
      name: `ticket otros ${interaction.user.username}`,
      reason: "Ticket Otros",
      type: ChannelType.PrivateThread,
        invitable: false
    });
    await channel.members.add(interaction.user.id);

    const log = interaction.guild.channels.cache.get(`1087154630644989992`);

    await interaction.reply({
      content: `Tu ticket de Otros se creo correctamente en <#${channel.id}>`,
      ephemeral: true,
    });

    await log.send({
      content: `Se creo un ticket de Otros en ${channel} de <@${interaction.user.id}>`,
    });

    channel.send({
      content: `<@${interaction.user.id}>`,
      embeds: [embed2],
      components: [button],
    });
  },
};
