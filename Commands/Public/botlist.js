const {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  EmbedBuilder,
  ButtonBuilder,
  ButtonStyle,
  ActionRowBuilder,
  TextInputBuilder,
  TextInputStyle,
  ModalBuilder,
} = require("discord.js");

const wait = require("node:timers/promises").setTimeout;

module.exports = {
  data: new SlashCommandBuilder()
    .setName("botlist")
    .setDescription("Envia una solicitud para publicar tu bot en la botlist")
    .addStringOption((option) =>
      option
        .setName(`nombre`)
        .setDescription(`Nombre de tu bot`)
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName(`descripcion`)
        .setDescription(`Descripcion de tu bot`)
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName(`caracteristicas`)
        .setMaxLength(1024)
        .setDescription(`Describe las principales caracteristicas de tu bot`)
        .setRequired(true)
    )
    .addAttachmentOption((option) =>
      option
        .setName(`imagen`)
        .setDescription(`Imagen de tu bot`)
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName(`invitacion`)
        .setDescription(`Invitacion de tu bot`)
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName(`prefix`)
        .setDescription(`Prefix de tu bot, si solo usa / pon el /`)
        .setRequired(true)
    ),
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   */
  async execute(interaction, client) {
    const nombre = interaction.options.getString(`nombre`);
    const descripcion = interaction.options.getString(`descripcion`);
    const caracteristicas = interaction.options.getString(`caracteristicas`);
    const imagen = interaction.options.getAttachment(`imagen`);
    const invitacion = interaction.options.getString(`invitacion`);
    const prefix = interaction.options.getString(`prefix`);

    if (!interaction.member.roles.cache.has(`1103023485476945970`))
      return interaction.reply({
        content: `Necesitas ser al menos nivel 1 en nuestro sistema de niveles para poder enviar esta solicitud.`,
        ephemeral: true,
      });

    const si = invitacion.startsWith(`https://`);

    if (!si)
      return interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor("Red")
            .setDescription(
              `❌ La URL de invitacion proporcionada no es valida`
            ),
        ],
        ephemeral: true,
      });

    const button = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setURL(invitacion)
        .setLabel(`Invitame`)
        .setEmoji(`🔗`)
        .setStyle(ButtonStyle.Link)
    );

    const embed = new EmbedBuilder()
      .setAuthor({
        name: interaction.user.tag,
        iconURL: interaction.user.displayAvatarURL({ dynamic: true }),
      })
      .setTitle(`${nombre}`)
      .setDescription(`${descripcion}`)
      .setThumbnail(`${imagen.url}`)
      .addFields(
        {
          name: `Caracteristicas Principales`,
          value: caracteristicas,
        },
        {
          name: `Dueño`,
          value: `<@${interaction.user.id}>`,
          inline: true,
        },
        {
          name: `Prefix`,
          value: prefix,
          inline: true,
        }
      )
      .setFooter({
        text: `El unir este bot a tu servidor queda bajo tu responsabilidad`,
      });

    const button2 = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`sienviar`)
        .setLabel(`Enviar solicitud`)
        .setEmoji(`✅`)
        .setStyle(ButtonStyle.Success)
    );

    await interaction.reply({
      content: `// **Atencion** // \nAsi se vera el mensaje de tu bot en la Botlist, ¿estas segurro de que quieres enviar la solicitud? \nSi te gusta como se ve presiona el boton de **Enviar Solicitud \n\n** *Este mensaje se autodestruira en 15 segundos*`,
      components: [button, button2],
      embeds: [embed],
      ephemeral: true,
    });

    await wait(15000);
    await interaction.deleteReply();
  },
};
