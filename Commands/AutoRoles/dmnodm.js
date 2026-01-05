const {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  PermissionFlagsBits,
} = require("discord.js");

module.exports = {
  developer: true,
  data: new SlashCommandBuilder()
    .setName("dmmsg")
    .setDescription("boton test")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   */
  async execute(interaction, client, message) {
    const button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`dm`)
        .setLabel(`DM`)
        .setStyle(ButtonStyle.Success),

      new ButtonBuilder()
        .setCustomId(`nodm`)
        .setLabel(`NO DM`)
        .setStyle(ButtonStyle.Secondary)
    );

    const embed = new EmbedBuilder()
      .setTitle(
        `Elige si es que prefieres que te envien mensajes directos o no`
      )
      .setAuthor({
        name: `${interaction.guild.name}`,
        iconURL: `${interaction.guild.iconURL({ dynamic: true })}`,
      })
      .setColor("Yellow");

    interaction.channel.send({ embeds: [embed], components: [button] });

    const button2 = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`17`)
        .setLabel(`10-17`)
        .setStyle(ButtonStyle.Success),

      new ButtonBuilder()
        .setCustomId(`18`)
        .setLabel(`18-25`)
        .setStyle(ButtonStyle.Secondary),

      new ButtonBuilder()
        .setCustomId(`30`)
        .setLabel(`26-35`)
        .setStyle(ButtonStyle.Primary)
    );

    const embed2 = new EmbedBuilder()
      .setTitle(`Seleciona abajo en que rango de edades se encuentra tu edad`)
      .setAuthor({
        name: `${interaction.guild.name}`,
        iconURL: `${interaction.guild.iconURL({ dynamic: true })}`,
      })
      .setColor("Yellow");

    interaction.channel.send({ embeds: [embed2], components: [button2] });

    const button3 = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`youtube`)
        .setLabel(`Youtube`)
        .setEmoji(`🎬`)
        .setStyle(ButtonStyle.Danger),

      new ButtonBuilder()
        .setCustomId(`proximovideo`)
        .setLabel(`Proximos Videos`)
        .setEmoji(`👀`)
        .setStyle(ButtonStyle.Secondary),

      new ButtonBuilder()
        .setCustomId(`anuncios`)
        .setLabel(`Anuncios`)
        .setEmoji(`📢`)
        .setStyle(ButtonStyle.Success),

      new ButtonBuilder()
        .setCustomId(`serverupdates`)
        .setLabel(`Server Updates`)
        .setEmoji(`📢`)
        .setStyle(ButtonStyle.Primary),

      new ButtonBuilder()
        .setCustomId(`sorteos`)
        .setLabel(`Sorteos`)
        .setEmoji(`🎉`)
        .setStyle(ButtonStyle.Primary)
    );

    const embed3 = new EmbedBuilder()
      .setTitle(`Selecciona abajo de que te gustaria recibir notificaciones!!`)
      .setAuthor({
        name: `${interaction.guild.name}`,
        iconURL: `${interaction.guild.iconURL({ dynamic: true })}`,
      })
      .setColor("Yellow");

    interaction.channel.send({ embeds: [embed3], components: [button3] });

    const button4 = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`ping`)
        .setLabel(`PING`)
        .setStyle(ButtonStyle.Success),

      new ButtonBuilder()
        .setCustomId(`noping`)
        .setLabel(`NO PING`)
        .setStyle(ButtonStyle.Secondary)
    );

    const embed4 = new EmbedBuilder()
      .setTitle(`Elige si es que prefieres que la gente te haga ping o no`)
      .setAuthor({
        name: `${interaction.guild.name}`,
        iconURL: `${interaction.guild.iconURL({ dynamic: true })}`,
      })
      .setColor("Yellow");

    interaction.channel.send({ embeds: [embed4], components: [button4] });

    const button5 = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`V14`)
        .setLabel(`V14`)
        .setStyle(ButtonStyle.Success),

      new ButtonBuilder()
        .setCustomId(`V13`)
        .setLabel(`V13`)
        .setStyle(ButtonStyle.Secondary),

      new ButtonBuilder()
        .setCustomId(`V12`)
        .setLabel(`V12`)
        .setStyle(ButtonStyle.Primary)
    );

    const embed5 = new EmbedBuilder()
      .setTitle(`Seleciona abajo las versiones de discord.js que domines`)
      .setAuthor({
        name: `${interaction.guild.name}`,
        iconURL: `${interaction.guild.iconURL({ dynamic: true })}`,
      })
      .setColor("Yellow");

    interaction.channel.send({ embeds: [embed5], components: [button5] });

    interaction.reply({ content: `Mensaje enviado`, ephemeral: true });
  },
};
