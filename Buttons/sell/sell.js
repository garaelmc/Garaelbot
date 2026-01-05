const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
} = require("discord.js");

module.exports = {
  data: {
    name: `sell`,
  },
  async execute(interaction, client) {
    const embed2 = new EmbedBuilder()
      .setTitle(
        `Hola ${interaction.user.username} bienvenid@ a tu ticket de compra!!`
      )
      .setDescription(
        [
          `**Por favor antes de realizar una compra ten en cuenta los siguientes puntos:**`,
          ``,
          `- Debes de ser lo mas especifico posible con lo que quieres. Cualquier modificacion durante o despues del proceso se cobrara aparte.`,
          ``,
          `- El codigo del bot no incluye explicación de como funciona.`,
          ``,
          `- Tienes 7 dias despues de la compra para solucionar errores.`,
          ``,
          `- No brindamos host para los bots.`,
          ``,
          `- Si lo que quieres tiene un precio de mas de 15 USD debes de adelantar la mitad o pagarlo completo al principio.`,
          ``,
          `- No hay reembolsos.`,
          ``,
          `- No se realizan trabajos con servidores de minecraft, gta u otros juegos.`,
          ``,
          `- En caso de ser necesaria una base de datos se utilizara MongoDB, por lo que el comprador debe de crear la base de datos.`,
        ].join("\n")
      )
      .addFields({
        name: `Metodos de Pago:`,
        value: `Internacional: PayPal \nChile: Puedes consultar disponibilidad`,
      })
      .setFooter({
        text: interaction.guild.name,
        iconURL: interaction.guild.iconURL({ dynamic: true }),
      })
      .setThumbnail(interaction.guild.iconURL({ dynamic: true }));

    const button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`cerrarsell`)
        .setLabel(`Cerrar Ticket`)
        .setStyle(ButtonStyle.Danger),
    );

    const channelexist = interaction.guild.channels.cache.find(
      (c) => c.name === `compra bot ${interaction.user.username}`
    );

    if (channelexist)
      return interaction.reply({
        content: `Ya tienes un ticket abierto, no puedes abrir mas`,
        ephemeral: true,
      });

    const channel = await interaction.channel.threads.create({
      name: `compra bot ${interaction.user.username}`,
      reason: "Compra Bot",
      type: ChannelType.PrivateThread,
      invitable: false,
    });
    await channel.members.add(interaction.user.id);

    await interaction.reply({
      content: `Tu ticket para comprar un Bot se creo correctamente <#${channel.id}>`,
      ephemeral: true,
    });

    channel.send({ embeds: [embed2], components: [button] });
  },
};
