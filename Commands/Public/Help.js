const {
  EmbedBuilder,
  SlashCommandBuilder,
  ActionRowBuilder,
  StringSelectMenuBuilder,
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("help")
    .setDescription("Mira mi lista de comandos"),

  async execute(interaction, client) {
    const cmp = new ActionRowBuilder().addComponents(
      new StringSelectMenuBuilder().setCustomId("Menu").addOptions([
        {
          label: "Menu Principal",
          description: "Selecciona para volver al menu principal",
          value: "principal",
          emoji: "🏠",
        },
        {
          label: "Configuración",
          description:
            "Selecciona el menu de configuracion para ver los comando",
          value: "Comandos Config",
          emoji: "🔧",
        },
        {
          label: "Moderación",
          description: "Selecciona el menu de Moderación para ver los comando",
          value: "Comandos mod",
          emoji: "📢",
        },
        {
          label: "Utilidades",
          description: "Selecciona el menu de utilidad para ver los comando",
          value: "Comandos Utilidades.",
          emoji: "🧰",
        },
      ])
    );
    const embed = new EmbedBuilder()
      .setTitle("POLLOGANG")
      .setURL("https://www.youtube.com/@PolloGang")
      .setColor("#2b2d31")
      .setDescription(
        `**Bienvenido a al menu de comandos** <@${interaction.user.id}>\n\n > - *Selecciona una categoria del menu para ver sus comandos*\n> - *Recuerda que los comandos solo estan diponible en Slash Commands*`
      )
      .setImage(
        "https://media.discordapp.net/attachments/876553669380821003/1146114564505739464/HELP_Banner_horizontal_40_24_in.png?width=989&height=316"
      )
      .setFooter({ text: `Solicitado por: ${interaction.user.username}` })
      .setThumbnail(client.user.avatarURL());

    const embed2 = new EmbedBuilder()
      .setTitle("🟢 Setups")
      .setURL("https://www.youtube.com/@PolloGang")
      .setDescription(
        `**Ticker**\n- [apelacionmsg](https://www.youtube.com/@PolloGang)\n- [infoapelaciones](https://www.youtube.com/@PolloGang)\n- [postulaciones](https://www.youtube.com/@PolloGang)\n- [support](https://www.youtube.com/@PolloGang)`
      )
      .setColor("#2b2d31")
      .setTimestamp()
      .setFooter({ text: `Solicitado por: ${interaction.user.tag}` })
      .setThumbnail(client.user.avatarURL());

    const embed3 = new EmbedBuilder()
      .setTitle("🟢 Moderación")
      .setColor("#2b2d31")
      .setURL("https://www.youtube.com/@PolloGang")
      .setDescription(
        `**Solo disponibles en Slash Commands**\n\n- [ban](https://www.youtube.com/@PolloGang)\n- [historial](https://www.youtube.com/@PolloGang)\n- [kick](https://www.youtube.com/@PolloGang)\n- [support](https://www.youtube.com/@PolloGang)\n- [msg](https://www.youtube.com/@PolloGang)\n- [normayuda](https://www.youtube.com/@PolloGang)\n- [nuevovideo](https://www.youtube.com/@PolloGang)\n- [proximovideo](https://www.youtube.com/@PolloGang)\n- [reglas](https://www.youtube.com/@PolloGang)\n- [roles](https://www.youtube.com/@PolloGang)\n- [sellmsg](https://www.youtube.com/@PolloGang)\n- [timeout](https://www.youtube.com/@PolloGang)\n- [warn](https://www.youtube.com/@PolloGang)`
      )
      .setTimestamp()
      .setFooter({ text: `Solicitado por: ${interaction.user.tag}` })
      .setThumbnail(client.user.avatarURL());

    const embed4 = new EmbedBuilder()
      .setTitle("🟢 Utilidad")
      .setColor("#2b2d31")
      .setURL("https://www.youtube.com/@PolloGang")
      .setDescription(
        `**Solo disponibles en Slash Commands**\n\n- [avatar](https://www.youtube.com/@PolloGang)\n- [botinfo](https://www.youtube.com/@PolloGang)\n- [botlist](https://www.youtube.com/@PolloGang)\n- [codigo](https://www.youtube.com/@PolloGang)\n- [ping](https://www.youtube.com/@PolloGang)\n- [serverinfo](https://www.youtube.com/@PolloGang)\n- [serverbanner](https://www.youtube.com/@PolloGang)\n- [servericon](https://www.youtube.com/@PolloGang)\n- [sugerencia](https://www.youtube.com/@PolloGang)\n- [user](https://www.youtube.com/@PolloGang)\n- [userbanner](https://www.youtube.com/@PolloGang)`
      )
      .setTimestamp()
      .setFooter({ text: `Solicitado por: ${interaction.user.tag}` })
      .setThumbnail(client.user.avatarURL());

    let mensaje = await interaction.reply({
      embeds: [embed],
      components: [cmp],
    });

    const ifilter = (i) => i.user.id === interaction.user.id;

    const collector = interaction.channel.createMessageComponentCollector({
      filter: ifilter,
    });

    collector.on("collect", async (i) => {
      if (i.values[0] === "principal") {
        await i.deferUpdate();
        i.editReply({
          content: "Gracias por seleccionar!",
          embeds: [embed],
          components: [cmp],
        });
      }
    });

    collector.on("collect", async (i) => {
      if (i.values[0] === "Comandos Config") {
        await i.deferUpdate();
        i.editReply({
          content: "Gracias por seleccionar!",
          embeds: [embed2],
          components: [cmp],
        });
      }
    });

    collector.on("collect", async (i) => {
      if (i.values[0] === "Comandos mod") {
        await i.deferUpdate();
        i.editReply({
          content: "Gracias por seleccionar!",
          embeds: [embed3],
          components: [cmp],
        });
      }
    });

    collector.on("collect", async (i) => {
      if (i.values[0] === "Comandos Utilidades.") {
        await i.deferUpdate();
        i.editReply({
          content: "Gracias por seleccionar!",
          embeds: [embed4],
          components: [cmp],
        });
      }
    });
  },
};
