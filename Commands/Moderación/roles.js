const {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  EmbedBuilder,
  PermissionFlagsBits,
} = require("discord.js");

module.exports = {
  developer: true,
  data: new SlashCommandBuilder()
    .setName("roles")
    .setDescription("Te respondere Pong!!")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   */
  async execute(interaction, client) {
    const embed = new EmbedBuilder()
      .setColor("Yellow")
      .setTitle(`📢 | Reglas del Servidor`)
      .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
      .setDescription(
        `Aqui tienes el listado de roles disponibles en el servidor y las funciones/ventajas de estos.`
      )
      .addFields(
        {
          name: `Polluelo`,
          value: "Recompensa del sistema de niveles",
        },
        {
          name: `Server Booster`,
          value:
            "Aquellas personas que aporten su boost al server tendran los siguientes beneficios dependiendo de cuantos boost den: \n**1 Boost:** Obtienes acceso anticipado a los videos y los codigos de estos. \n**2 Boosts:** Obtienes los beneficios anteriores mas el codigo del bot **PolloGangBot PLUS**.",
        },
        {
          name: `Helper`,
          value:
            "Son aquellas personas calificadas para poder brindarte ayuda en los canales dedicados a esto.",
        },
        {
          name: `Moderador`,
          value:
            "Son quienes se encargan de mantener el orden en el servidor, por lo que cualquier problema debe ser informado a ellos.",
        },
        {
          name: `Administrador`,
          value:
            "Son quienes se encargan de la configuracion del servidor, por lo que cualquier sugerencia para este puedes comunicarselo a ellos.",
        }
      )
      .setFooter({
        text: interaction.guild.name,
        iconURL: interaction.guild.iconURL({ dynamic: true }),
      });

    await interaction.channel.send({ embeds: [embed] });
    await interaction.reply({
      content: `Mensaje enviado correctamente`,
      ephemeral: true,
    });
  },
};
