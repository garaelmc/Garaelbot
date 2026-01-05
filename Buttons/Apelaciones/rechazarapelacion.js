const {
  ActionRowBuilder,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  PermissionFlagsBits,
} = require("discord.js");

module.exports = {
  // Sacamos el name del data para que el buttonHandler lo lea correctamente
  name: "rechazarapelacion", 

  /**
   * @param {import('discord.js').ButtonInteraction} interaction
   * @param {import('discord.js').Client} client
   */
  async execute(interaction, client, args) {
    const u = args[0];

    // Verificación de permisos de Administrador
    if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
      return interaction.reply({
        content: `No tienes permisos suficientes para utilizar este botón.`,
        ephemeral: true,
      });
    }

    // Creación del Modal para la razón del rechazo
    const modal = new ModalBuilder()
      .setCustomId(`apelacion_${u}`)
      .setTitle(`Razón del rechazo`);

    const textinput = new TextInputBuilder()
      .setCustomId(`apelaciontext`)
      .setLabel(`Escribe la razón aquí`)
      .setRequired(true)
      .setStyle(TextInputStyle.Paragraph)
      .setMinLength(1)
      .setMaxLength(4000);

    modal.addComponents(new ActionRowBuilder().addComponents(textinput));

    // Mostrar el modal al administrador
    await interaction.showModal(modal);
  },
};