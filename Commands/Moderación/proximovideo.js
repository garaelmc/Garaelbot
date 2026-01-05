const {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  EmbedBuilder,
  PermissionFlagsBits,
} = require("discord.js");

module.exports = {
  developer: true,
  data: new SlashCommandBuilder()
    .setName("proximovideo")
    .setDescription("Te respondere Pong!!")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addStringOption((option) =>
      option.setName(`titulo`).setDescription(`asd`).setRequired(true)
    )
    .addStringOption((option) =>
      option.setName(`miniatura`).setDescription(`asd`).setRequired(true)
    ),
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   */
  async execute(interaction, client) {
    const titulo = interaction.options.getString(`titulo`);
    const miniatura = interaction.options.getString(`miniatura`);

    const embed = new EmbedBuilder()
      .setTitle(`👀 | Se aproxima un nuevo Video`)
      .addFields({
        name: titulo,
        value: `\nNuestros subs de Patreon y Server Boosters ya tienen acceso a este video \n\nAdicionalmente tienen acceso al codigo utilizado en el video`,
      })
      .setTimestamp()
      .setFooter({
        text: interaction.guild.name,
        iconURL: interaction.guild.iconURL({ dynamic: true }),
      });

    try {
      embed.setImage(miniatura);
    } catch (error) {
      return interaction.reply({
        content: `Algo salio mal al agregar la miniatura`,
        ephemeral: true,
      });
    }

    await interaction.channel.send({
      content: `<@&1077215955953930282>`,
      embeds: [embed],
    });
    await interaction.reply({ content: `Mensaje enviado`, ephemeral: true });
  },
};
