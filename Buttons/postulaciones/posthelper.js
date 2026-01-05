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
    name: `posthelper`,
  },
  async execute(interaction, client) {
    const pruebas = [
      "https://cdn.discordapp.com/attachments/1090996418723971223/1118363359042093067/image.png",
      "https://cdn.discordapp.com/attachments/1090996418723971223/1118363509462413412/Captura_de_pantalla_2023-06-13_204647.png",
      "https://cdn.discordapp.com/attachments/1090996418723971223/1118364025433112677/image.png",
      "https://cdn.discordapp.com/attachments/1090996418723971223/1118365131718525008/image.png",
      "https://cdn.discordapp.com/attachments/1090996418723971223/1118365839691874385/v.png",
    ];

    let img = pruebas[Math.floor(Math.random() * pruebas.length)];

    const embed2 = new EmbedBuilder()
      .setTitle(
        `Responde las siguientes preguntas para ver si eres elegido para recibir el rol de Helper:`
      )
      .setColor("#313338")
      .setDescription(
        [
          `**¿Cuantos años tienes?**`,
          ``,
          `**¿Por que te interesa ser Helper en nuestro servidor?**`,
          ``,
          `**¿Has sido Helper anteriormente? En el caso de que si describe tu experiencia.**`,
          ``,
          `**¿Cuanto tiempo llevas en el servidor?**`,
          ``,
          `**En una escala de 1 - 10 ¿Como evaluarias tu habilidad en bots de Discord?**`,
          ``,
          `Como ultimo requerimiento deberas de explicar porque se genera el error de la imagen y ofrecer una solucion a este. (No es necesario el codigo para resolver el error)`,
        ].join("\n")
      )
      .setImage(img)
      .setFooter({
        text: `Puedes agregar datos extras que creas que te pueden ayudar con tu postulacion. | Recuerda que nos guiaremos por tu historial en el servidor para otorgarte el rol.`,
      });

    const button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`aceptarhelper_${interaction.user.id}`)
        .setLabel(`Aceptar`)
        .setEmoji(`✔`)
        .setStyle(ButtonStyle.Secondary),

      new ButtonBuilder()
        .setCustomId(`rechazarhelper_${interaction.user.id}`)
        .setLabel(`Rechazar`)
        .setEmoji(`❌`)
        .setStyle(ButtonStyle.Secondary),

      new ButtonBuilder()
        .setCustomId(`cerrarticket`)
        .setLabel(`Cerrar ticket`)
        .setEmoji(`🗑`)
        .setStyle(ButtonStyle.Danger)
    );

    const channelexist = interaction.guild.channels.cache.find(
      (c) => c.name === `ticket helper ${interaction.user.username}`
    );

    if (channelexist)
      return interaction.reply({
        content: `Ya tienes un ticket abierto, no puedes abrir mas`,
        ephemeral: true,
      });

    const channel = await interaction.channel.threads.create({
      name: `ticket helper ${interaction.user.username}`,
      reason: "Ticket Helper",
      type: ChannelType.PrivateThread,
    });
    await channel.members.add(interaction.user.id);

    const log = interaction.guild.channels.cache.get(`1087154630644989992`);

    await interaction.reply({
      content: `Tu ticket para postularte al rol de **Helper** se creo correctamente en <#${channel.id}>`,
      ephemeral: true,
    });

    await log.send({
      content: `Se creo una nueva postulacion a helper en ${channel} de <@${interaction.user.id}>`,
    });

    channel.send({
      content: `<@${interaction.user.id}>`,
      embeds: [embed2],
      components: [button],
    });
  },
};
