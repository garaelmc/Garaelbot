const {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  PermissionFlagsBits,
  EmbedBuilder,
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("vip-info")
    .setDescription("asd")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   */
  execute(interaction, client) {
    const embed = new EmbedBuilder()
      .setTitle(`Todo lo que necesitas saber acerca de nuestros roles VIP`)
      .setThumbnail(interaction.guild.iconURL())
      .setDescription(
        `Nuestro servidor cuenta con 2 niveles de Vip, los cuales cuentan con una serie de beneficios dentro del servidor. Ahora te enseñaremos que es lo necesario para obtenerlos y todos los beneficios que estos tienen.`
      )
      .addFields(
        {
          name: `Como obtener el VIP`,
          value: `${[
            `Para poder obtener alguno de los roles vip debes cumplir con alguno de los siguientes puntos:`,
            ``,
            `- 1 Boost en el servidor = VIP lvl 1`,
            `- 2 Boost en el servidor = VIP lvl 2`,
            `- Membresia Polluelo en Patreon = VIP lvl 1`,
            `- Membresia Gallo en Patreon = VIP lvl 2`,
            `- Miembro Polluelo en Youtube = VIP lvl 1`,
            `- Miembro Gallo en Youtube = VIP lvl 2`,
          ].join(`\n`)}`,
        },
        {
          name: `Beneficios de los distintos niveles`,
          value: `${[
            `**VIP lvl 1:**`,
            ``,
            `- Acceso anticipado a videos del canal`,
            `- Acceso a los codigos utilizados en los videos`,
            ``,
            `**VIP lvl 2:**`,
            ``,
            `- Acceso anticipado a videos del canal`,
            `- Acceso a los codigos utilizados en los videos`,
            `- Acceso al codigo completo del bot **PolloGangBot PLUS**`,
            `- Acceso a ayuda prioritaria.`,
          ].join(`\n`)}`,
        }
      )
      .setFooter({
        text: `Si cumples con los requisitos y aun no tienes el rol abre un ticket de Soporte`,
      });

    interaction.channel.send({ embeds: [embed] });

    interaction.reply({
      content: `Mensaje enviado con exito`,
      ephemeral: true,
    });
  },
};
