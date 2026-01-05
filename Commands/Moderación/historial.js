const {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  AttachmentBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  PermissionFlagsBits,
} = require("discord.js");

const warningshcema = require("../../Schemas/warningSchema");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("historial")
    .setDescription("Revisa el historial de un usuario")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .setDMPermission(false)
    .addUserOption((x) =>
      x
        .setName(`usuario`)
        .setDescription("Usuario del cual obtener el historial")
        .setRequired(true)
    ),
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   */
  async execute(interaction, client) {
    const usuario = interaction.options.getUser(`usuario`);

    let data = await warningshcema.findOne({ UserID: usuario.id });

    if (!data) {
      return interaction.reply({
        content: `No he encontrado informacion acerca de este usuario`,
        ephemeral: true,
      });
    } else {
      const embed = new EmbedBuilder()
        .setTitle(`Historial de ${usuario.username} en POLLOGANG`)
        .setThumbnail(usuario.displayAvatarURL({ dynamic: true }))
        .addFields(
          {
            name: `Warns`,
            value: `${data.ContenidoWarn.length}`,
            inline: true,
          },
          {
            name: `Baneos`,
            value: `${data.ContenidoBan.length}`,
            inline: true,
          }
        )
        .addFields(
          {
            name: `Kickeos`,
            value: `${data.ContenidoKick.length}`,
            inline: true,
          },
          {
            name: `Timeouts`,
            value: `${data.ContenidoTimeout.length}`,
            inline: true,
          }
        )
        .setFooter({
          text: `Selecciona debajo la opción de la cual quieres obetener mas info.`,
        });

      const homeButton = new ButtonBuilder()
        .setCustomId(`historial-home-${usuario.id}`)
        .setEmoji("🏠")
        .setStyle(ButtonStyle.Primary);

      const bansButton = new ButtonBuilder()
        .setCustomId(`historial-bans-${usuario.id}`)
        .setLabel(`Baneos`)
        .setStyle(ButtonStyle.Danger);

      //Si el usuario no tiene una sancion de este tipo el boton se desactiva
      if (data.ContenidoBan.length === 0) bansButton.setDisabled(true);

      const kicksButton = new ButtonBuilder()
        .setCustomId(`historial-kicks-${usuario.id}`)
        .setLabel(`Kickeos`)
        .setStyle(ButtonStyle.Danger);

      if (data.ContenidoKick.length === 0) kicksButton.setDisabled(true);

      const warnsButton = new ButtonBuilder()
        .setCustomId(`historial-warns-${usuario.id}`)
        .setLabel(`Warns`)
        .setStyle(ButtonStyle.Danger);

      if (data.ContenidoWarn.length === 0) warnsButton.setDisabled(true);

      const timeoutsButton = new ButtonBuilder()
        .setCustomId(`historial-timeouts-${usuario.id}`)
        .setLabel(`Timeouts`)
        .setStyle(ButtonStyle.Danger);

      if (data.ContenidoTimeout.length === 0) timeoutsButton.setDisabled(true);

      const buttons = new ActionRowBuilder().addComponents(
        homeButton,
        bansButton,
        kicksButton,
        warnsButton,
        timeoutsButton
      );

      await interaction.reply({ embeds: [embed], components: [buttons] });
    }
  },
};
