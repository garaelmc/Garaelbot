const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
} = require("discord.js");

const { CommandCooldown, msToMinutes } = require("discord-command-cooldown");
const ms = require("ms");

module.exports = {
  name: "apelacion",
   async execute(interaction, client) {
    // Cooldown de 14 días
    const cooldown = new CommandCooldown("apelacion", ms("14d"));
    const userCooldowned = await cooldown.getUser(interaction.user.id);

    if (userCooldowned) {
      const timeLeft = msToMinutes(userCooldowned.msLeft, false);
      const embed3 = new EmbedBuilder()
        .setTitle("¡Espera un momento!")
        .setDescription(`Debes esperar **14 días** para volver a crear una apelación.`)
        .setColor("Red");
      return interaction.reply({ embeds: [embed3], ephemeral: true });
    }

    // Si no hay cooldown, procedemos
    await cooldown.addUser(interaction.user.id);

    const embed2 = new EmbedBuilder()
      .setTitle(`Hola ${interaction.user.username}`)
      .setColor("#313338")
      .setDescription(
        [
          "Te solicitamos que nos proporciones la siguiente información acerca de tu caso:",
          "",
          "**- Motivo de tu sanción**",
          "",
          "**- Hace cuánto tiempo se te aplicó**",
          "",
          "**- Explicación de por qué deberíamos removerla (adjunta pruebas si tienes).**",
        ].join("\n")
      )
      .setFooter({
        text: "Este proceso puede tardar. Por favor, sé paciente.",
      });

    const buttons = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`aceptarapelacion_${interaction.user.id}`)
        .setLabel("Aceptar Apelación")
        .setStyle(ButtonStyle.Success),

      new ButtonBuilder()
        .setCustomId(`rechazarapelacion_${interaction.user.id}`)
        .setLabel("Rechazar Apelación")
        .setStyle(ButtonStyle.Danger)
    );

    // Revisar si ya existe un hilo abierto
    const channelexist = interaction.channel.threads.cache.find(
      (t) => t.name === `apelacion-${interaction.user.username}`
    );

    if (channelexist) {
      return interaction.reply({
        content: "Ya tienes un ticket de apelación abierto.",
        ephemeral: true,
      });
    }

    // Crear el hilo (Thread) privado
    const thread = await interaction.channel.threads.create({
      name: `apelacion-${interaction.user.username}`,
      autoArchiveDuration: 1440,
      type: ChannelType.PrivateThread,
      reason: `Apelación de ${interaction.user.tag}`,
    });

    await thread.members.add(interaction.user.id);

    // Canal de Logs
    const logChannel = interaction.guild.channels.cache.get("1128781190455889951");

    await interaction.reply({
      content: `Tu apelación se ha creado correctamente en ${thread}`,
      ephemeral: true,
    });

    if (logChannel) {
      await logChannel.send({
        content: `⚠️ **Nueva Apelación**\nUsuario: <@${interaction.user.id}>\nHilo: ${thread}`,
      });
    }

    await thread.send({
      content: `<@${interaction.user.id}>`,
      embeds: [embed2],
      components: [buttons],
    });
  },
};