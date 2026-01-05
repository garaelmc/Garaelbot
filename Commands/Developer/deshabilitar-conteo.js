const {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  PermissionFlagsBits,
} = require("discord.js");

const conteoSchema = require("../../Schemas/conteoSchema");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("deshabilitar-conteo")
    .setDescription("Elimina el sistema de conteo del servidor bro :)")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   */
  async execute(interaction) {
    const data = await conteoSchema.findOneAndDelete({
      Guild: interaction.guild.id,
    });

    if (data) {
      return interaction.reply({
        content: `Se ha desactivado el sistema de conteo`,
        ephemeral: true,
      });
    } else {
      return interaction.reply({
        content: `No se encontro un sistema de conteo en este servidor`,
        ephemeral: true,
      });
    }
  },
};
