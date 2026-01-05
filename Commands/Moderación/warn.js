const {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  Client,
  AttachmentBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  PermissionFlagsBits,
} = require("discord.js");

const String = require("randomstring");

const warningshcema = require("../../Schemas/warningSchema");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("warn")
    .setDescription(`Advierte a un usuario`)
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .setDMPermission(false)
    .addSubcommand((s) =>
      s
        .setName(`add`)
        .setDescription(`Advierte a un usuario`)
        .addUserOption((x) =>
          x
            .setName(`usuario`)
            .setDescription(`Usuario a aadvertir`)
            .setRequired(true)
        )
        .addStringOption((x) =>
          x
            .setName(`razon`)
            .setDescription(`Razon de la advertencia`)
            .setRequired(true)
        )
    )
    .addSubcommand((s) =>
      s
        .setName(`list`)
        .setDescription(`Listado de warnings de un usuario`)
        .addUserOption((x) =>
          x
            .setName(`usuario`)
            .setDescription(`Usuario del cual obtener el listado`)
            .setRequired(true)
        )
    )
    .addSubcommand((s) =>
      s
        .setName(`remove`)
        .setDescription(`Elimina un warn de algun usuario`)
        .addUserOption((x) =>
          x
            .setName(`usuario`)
            .setDescription(`Usuario del cual eliminar el warn`)
            .setRequired(true)
        )
        .addStringOption((x) =>
          x
            .setName(`warn_id`)
            .setDescription(`ID del warn a eliminar`)
            .setRequired(true)
        )
    ),
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   * @param {Client} client
   * @returns
   */
  async execute(interaction, client) {
    const subCommands = interaction.options.getSubcommand();
    const usuario = interaction.options.getUser(`usuario`);
    const warnDate = `<t:${parseInt(interaction.createdTimestamp / 1000)}:f>`;
    const razon = interaction.options.getString(`razon`);

    const logChannel = await client.channels.cache.get(`1074181624222195722`);

    switch (subCommands) {
      case "add":
        {
          let errorEmbed = new EmbedBuilder();

          const member = await interaction.guild.members.cache.get(usuario.id);

          if (!member)
            return interaction.reply({
              embeds: [
                errorEmbed
                  .setDescription(`❌ No pude encontrar al usuario señalado`)
                  .setColor("Red"),
              ],
              ephemeral: true,
            });

          if (usuario.id === interaction.user.id)
            return interaction.reply({
              embeds: [
                errorEmbed
                  .setDescription(`❌ No puedes advertirte a ti mismo`)
                  .setColor("Red"),
              ],
              ephemeral: true,
            });
          if (usuario.id === client.user.id)
            return interaction.reply({
              embeds: [
                errorEmbed
                  .setDescription(
                    `❌ No puedes advertirme a mi con mi propio comando 🤨`
                  )
                  .setColor("Red"),
              ],
              ephemeral: true,
            });
          if (
            member.roles.highest.position >=
            interaction.member.roles.highest.position
          )
            return interaction.reply({
              embeds: [
                errorEmbed
                  .setDescription(
                    `❌ No puedes advertir a alguien con un rol igual o superior al tuyo`
                  )
                  .setColor("Red"),
              ],
              ephemeral: true,
            });

          let data = await warningshcema.findOne({
            UserID: usuario.id,
          });

          const warnId = String.generate(5);

          if (!data) {
            data = new warningshcema({
              GuildID: interaction.guild.id,
              UserID: usuario.id,
              UserTag: usuario.username,
              ContenidoWarn: [
                {
                  Moderador: interaction.user.id,
                  ModeradorTag: interaction.user.username,
                  Razon: razon,
                  Date: warnDate,
                  WarnID: warnId,
                },
              ],
            });
          } else {
            const newContent = {
              Moderador: interaction.user.id,
              ModeradorTag: interaction.user.username,
              Razon: razon,
              Date: warnDate,
              WarnID: warnId,
            };

            await data.ContenidoWarn.push(newContent);
          }
          await data.save();

          const warnEmbed = new EmbedBuilder()
            .setTitle(`Usuario Advertido`)
            .setThumbnail(usuario.displayAvatarURL({ dynamic: true }))
            .addFields(
              {
                name: `Usuario`,
                value: `<@${usuario.id}> (${usuario.username})`,
              },
              { name: `Razon`, value: razon },
              {
                name: `Moderador`,
                value: `<@${interaction.user.id}> (${interaction.user.username})`,
              },
              { name: `Warn ID`, value: `${warnId}` }
            );

          const dmEmbed = new EmbedBuilder()
            .setColor("#ff0000")
            .setAuthor({
              name: "POLLOGANG OFICIAL",
              iconURL:
                "https://images-ext-2.discordapp.net/external/XNEfpkgWAjBixIW15hz9eNeTUXzyv3Mu2bB5BiCIOZA/https/cdn.discordapp.com/icons/981288978416300053/9fa0e77451241569d34d4cb8203b2082.webp?width=160&height=160",
              url: "https://www.pollogang.com",
            })
            .setTitle("¡Has sido advertido!")
            .setThumbnail(usuario.displayAvatarURL({ dynamic: true }))
            .setDescription(
              `Hola ${usuario.username}!\nTe informamos que has recibido una advertencia en nuestro servidor **POLLOGANG OFICIAL**.\n\n**Razón:**\n\`${razon}\`\n\n Total de Advertencias: ${data.ContenidoWarn.length}/5\n\nPor favor, asegúrate de revisar las reglas del servidor para evitar futuras advertencias. Si quieres apelar la sanción, [ingresa aquí](https://discord.gg/vp4KJ84pKd)`
            )
            .setTimestamp()
            .setFooter({ text: "Atentamente, \nPOLLOGANG ADMINISTRATOR" });

          await interaction.reply({ embeds: [warnEmbed], ephemeral: true });

          await logChannel.send({ embeds: [warnEmbed] });

          try {
            await usuario.send({ embeds: [dmEmbed] });
          } catch (error) {}

          if (data.ContenidoWarn.length === 3) {
            try {
              await member
                .timeout(2.592e8, "3 Advertencias")
                .catch(console.error);
            } catch (error) {}

            try {
              usuario.send({
                embeds: [
                  new EmbedBuilder().setDescription(
                    `<@${usuario.id}> por llegar a 3 advertencias en POLLOGANG OFICIAL se te ha sancionado con timeout por 3 dias. Recuerda seguir las reglas para que esto no se repita.`
                  ),
                ],
              });
            } catch (error) {}
          } else if (data.ContenidoWarn.length === 5) {
            const member = await interaction.guild.members
              .fetch(usuario.id)
              .catch(console.error);

            try {
              usuario.send({
                embeds: [
                  new EmbedBuilder().setDescription(
                    `<@${usuario.id}> por llegar a 5 advertencias en POLLOGANG OFICIAL se te ha sancionado con BAN indefinido. Si deseas apelar tu sancion ve a https://discord.gg/ec2rTBxquk`
                  ),
                ],
              });
            } catch (error) {}

            try {
              await member
                .ban({
                  deleteMessageSeconds: 0,
                  reason: "Limite de 5 advertencias",
                })
                .catch(console.error);
            } catch (error) {}
          } else {
          }
        }
        break;
      case "list":
        {
          let data = await warningshcema.findOne({
            UserID: usuario.id,
          });

          if (data) {
            const embed = new EmbedBuilder()
              .setAuthor({
                name: `Total de warns: ${data.ContenidoWarn.length}`,
              })
              .setTitle(`Warnings de ${usuario.username}`)
              .setThumbnail(usuario.displayAvatarURL({ dynamic: true }))
              .setDescription(
                `${data.ContenidoWarn.map(
                  (w) =>
                    `**Warn ID:** ${w.WarnID} \n**Moderador:** <@${w.Moderador}> (${w.ModeradorTag}) \n**Razon:** ${w.Razon} \n**Fecha:** ${w.Date}`
                ).join("\n══════════════════\n")}`
              );

            interaction.reply({ embeds: [embed] });
          } else {
            interaction.reply({
              content: `Este usuario no tiene advertencias`,
              ephemeral: true,
            });
          }
        }
        break;
      case "remove":
        {
          let errorEmbed = new EmbedBuilder();

          const member = await interaction.guild.members
            .fetch(usuario.id)
            .catch(console.error);

          if (usuario.id === interaction.user.id)
            return interaction.reply({
              embeds: [
                errorEmbed
                  .setDescription(
                    `❌ No puedes quitar tus propias advertencias`
                  )
                  .setColor("Red"),
              ],
              ephemeral: true,
            });
          if (usuario.id === client.user.id)
            return interaction.reply({
              embeds: [
                errorEmbed
                  .setDescription(`❌ No puedes quitarme advertencias a mi 🤨`)
                  .setColor("Red"),
              ],
              ephemeral: true,
            });
          if (
            member.roles.highest.position >=
            interaction.member.roles.highest.postion
          )
            return interaction.reply({
              embeds: [
                errorEmbed
                  .setDescription(
                    `❌ No puedes quitar advertencias de alguien con un rol igual o superior al tuyo`
                  )
                  .setColor("Red"),
              ],
              ephemeral: true,
            });

          let data = await warningshcema.findOne({
            UserID: usuario.id,
          });

          const deleteWarnId = interaction.options.getString(`warn_id`);

          const a = data.ContenidoWarn.map((x) => x.WarnID === deleteWarnId);

          const b = a.indexOf(true);

          if (b < 0)
            return interaction.reply({
              embeds: [
                new EmbedBuilder()
                  .setTitle(`❌ Algo salio mal`)
                  .setColor("Red")
                  .setDescription(`El warn especificado no fue encontrado`),
              ],
              ephemeral: true,
            });

          await data.ContenidoWarn.splice(b, 1);

          await data.save();

          await interaction.reply({
            embeds: [
              new EmbedBuilder()
                .setTitle(`✔ Warn eliminado con exito`)
                .setDescription(
                  `He eliminado el Warn con la id \`${deleteWarnId}\` del usuario **${usuario.username}**`
                ),
            ],
            ephemeral: true,
          });

          await logChannel.send({
            embeds: [
              new EmbedBuilder()
                .setTitle(`✔ Se elimino un Warn`)
                .setDescription(
                  `He eliminado el Warn con la id \`${deleteWarnId}\` del usuario **${usuario.username}** \n\nEliminado por <@${interaction.user.id}> (${interaction.user.username})`
                ),
            ],
          });
        }
        break;
    }
  },
};
