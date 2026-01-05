const {
  EmbedBuilder,
  PermissionFlagsBits,
} = require("discord.js");

module.exports = {
  // Sacamos el name del data para que el buttonHandler lo lea bien
  name: "aceptarapelacion", 

  /**
   * @param {import('discord.js').ButtonInteraction} interaction
   * @param {import('discord.js').Client} client
   */
  async execute(interaction, client, args) {
    const u = args[0];

    // Verificación de permisos
    if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
      return interaction.reply({
        content: `No tienes permisos suficientes para utilizar este botón.`,
        ephemeral: true,
      });
    }

    const user = client.users.cache.get(u);
    const guild = client.guilds.cache.get(`981288978416300053`);

    try {
      // Remover el ban
      await guild.bans.remove(u, "Apelación Aceptada");

      await interaction.reply({ content: `Apelación Aceptada correctamente.`, ephemeral: true });

      const logChannel = interaction.guild.channels.cache.get(`1128781190455889951`);

      const embed = new EmbedBuilder()
        .setTitle(`Hola ${user.username}, se ha aceptado tu apelación en PolloGang`)
        .setDescription(`Ya puedes unirte nuevamente a PolloGang: https://discord.gg/pollogang`)
        .setColor("Green");

      // Intentar enviar MD al usuario
      try {
        await user.send({ embeds: [embed] });
      } catch (error) {
        console.log("No se pudo enviar el mensaje privado al usuario.");
      }

      // Log del canal
      if (logChannel) {
        await logChannel.send({
          content: `✅ Se ha aceptado la apelación de <@${user.id}> (${user.username})`,
        });
      }

      // Eliminar el canal (hilo) de la apelación
      await interaction.channel.delete();

    } catch (error) {
      console.error(error);
      return interaction.reply({
        content: "Ocurrió un error al intentar procesar la apelación.",
        ephemeral: true
      });
    }
  },
};