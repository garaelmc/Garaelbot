const {
  ButtonInteraction,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  Client,
  ButtonStyle,
  ChannelSelectMenuBuilder,
  StringSelectMenuBuilder,
  ChannelType,
} = require("discord.js");

const warningshcema = require("../../Schemas/warningSchema");

module.exports = {
  name: "interactionCreate",
  /**
   *
   * @param {ButtonInteraction} interaction
   * @param {Client} client
   * @returns
   */
  async execute(interaction, client) {
    if (!interaction.isButton()) return;

    const splittedArray = interaction.customId.split(`-`);
    if (splittedArray[0] !== `historial`) return;

    const usuario = await client.users.cache.get(splittedArray[2]);

    if (!usuario)
      return interaction.reply({
        content: `Algo salio mal, por favor intenta nuevamente`,
        ephemeral: true,
      });

    let data = await warningshcema.findOne({
      UserID: usuario.id,
    });

    const homeButton = new ButtonBuilder()
      .setCustomId(`historial-home-${usuario.id}`)
      .setEmoji("🏠")
      .setStyle(ButtonStyle.Primary);

    const banbutton = new ButtonBuilder()
      .setCustomId(`historial-bans-${usuario.id}`)
      .setLabel(`Baneos`)
      .setStyle(ButtonStyle.Danger);

    if (data.ContenidoBan.length === 0) banbutton.setDisabled(true);

    const kickbutton = new ButtonBuilder()
      .setCustomId(`historial-kicks-${usuario.id}`)
      .setLabel(`Kickeos`)
      .setStyle(ButtonStyle.Danger);

    if (data.ContenidoKick.length === 0) kickbutton.setDisabled(true);

    const warnsbutton = new ButtonBuilder()
      .setCustomId(`historial-warns-${usuario.id}`)
      .setLabel(`Warns`)
      .setStyle(ButtonStyle.Danger);

    if (data.ContenidoWarn.length === 0) warnsbutton.setDisabled(true);

    const timeoutbutton = new ButtonBuilder()
      .setCustomId(`historial-timeouts-${usuario.id}`)
      .setLabel(`Timeouts`)
      .setStyle(ButtonStyle.Danger);

    if (data.ContenidoTimeout.length === 0) timeoutbutton.setDisabled(true);

    const buttons = new ActionRowBuilder().addComponents(
      homeButton,
      banbutton,
      kickbutton,
      warnsbutton,
      timeoutbutton
    );

    switch (splittedArray[1]) {
      case "bans":
        {
          if (data) {
            const embed = new EmbedBuilder()
              .setAuthor({
                name: `Total de baneos: ${data.ContenidoBan.length}`,
              })
              .setTitle(`Baneos de ${usuario.username}`)
              .setThumbnail(usuario.displayAvatarURL({ dynamic: true }))
              .setDescription(
                `${data.ContenidoBan.map(
                  (w) =>
                    `**Ban ID:** ${w.BanID} \n**Moderador:** <@${w.Moderador}> (${w.ModeradorTag}) \n**Razon:** ${w.Razon} \n**Fecha:** ${w.Date}`
                ).join("\n══════════════════\n")}`
              );

            await interaction.deferUpdate();

            await interaction.editReply({
              embeds: [embed],
              components: [buttons],
            });
          } else {
            interaction.reply({
              content: `Este usuario no tiene Baneos`,
              ephemeral: true,
            });
          }
        }
        break;
      case "warns":
        {
          if (data) {
            const embed = new EmbedBuilder()
              .setAuthor({
                name: `Total de warns: ${data.ContenidoWarn.length}`,
              })
              .setTitle(`Warns de ${usuario.username}`)
              .setThumbnail(usuario.displayAvatarURL({ dynamic: true }))
              .setDescription(
                `${data.ContenidoWarn.map(
                  (w) =>
                    `**Warn ID:** ${w.WarnID} \n**Moderador:** <@${w.Moderador}> (${w.ModeradorTag}) \n**Razon:** ${w.Razon} \n**Fecha:** ${w.Date}`
                ).join("\n══════════════════\n")}`
              );

            await interaction.deferUpdate();

            await interaction.editReply({
              embeds: [embed],
              components: [buttons],
            });
          } else {
            interaction.reply({
              content: `Este usuario no tiene advertencias`,
              ephemeral: true,
            });
          }
        }
        break;
      case "kicks":
        {
          if (data) {
            const embed = new EmbedBuilder()
              .setAuthor({
                name: `Total de kickeos: ${data.ContenidoKick.length}`,
              })
              .setTitle(`Kickeos de ${usuario.username}`)
              .setThumbnail(usuario.displayAvatarURL({ dynamic: true }))
              .setDescription(
                `${data.ContenidoKick.map(
                  (w) =>
                    `**Kick ID:** ${w.KickID} \n**Moderador:** <@${w.Moderador}> (${w.ModeradorTag}) \n**Razon:** ${w.Razon} \n**Fecha:** ${w.Date}`
                ).join("\n══════════════════\n")}`
              );

            await interaction.deferUpdate();

            await interaction.editReply({
              embeds: [embed],
              components: [buttons],
            });
          } else {
            interaction.reply({
              content: `Este usuario no tiene kickeos`,
              ephemeral: true,
            });
          }
        }
        break;
      case "timeouts": {
        if (data) {
          const embed = new EmbedBuilder()
            .setAuthor({
              name: `Total de timeouts: ${data.ContenidoTimeout.length}`,
            })
            .setTitle(`Timeouts de ${usuario.username}`)
            .setThumbnail(usuario.displayAvatarURL({ dynamic: true }))
            .setDescription(
              `${data.ContenidoTimeout.map(
                (w) =>
                  `**Timeout ID:** ${w.TimeoutID} \n**Moderador:** <@${w.Moderador}> (${w.ModeradorTag}) \n**Razon:** ${w.Razon} \n**Fecha:** ${w.Date}`
              ).join("\n══════════════════\n")}`
            );

          await interaction.deferUpdate();

          await interaction.editReply({
            embeds: [embed],
            components: [buttons],
          });
        } else {
          interaction.reply({
            content: `Este usuario no tiene timeouts`,
            ephemeral: true,
          });
        }
      }
      case "home": {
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

          await interaction.deferUpdate();

          await interaction.editReply({
            embeds: [embed],
            components: [buttons],
          });
        }
      }
    }
  },
};
