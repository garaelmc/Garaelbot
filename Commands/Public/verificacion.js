const {
    ChatInputCommandInteraction,
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits,
    ButtonStyle,
    ButtonBuilder,
    ActionRowBuilder,
  } = require("discord.js");
  
  module.exports = {
    data: new SlashCommandBuilder()
      .setName("captcha")
      .setDescription("Envia Un Mensaje De Verificacion")
      .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
      .addChannelOption((option) =>
        option
          .setName(`canal`)
          .setDescription(`Canal Donde Enviar El Mensaje De Verificacion`)
      ),
    /**
     *
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction) {
      const channel =
        interaction.options.getChannel(`canal`) || interaction.channel;
  
      const embed = new EmbedBuilder().setTitle(`Verificate aqui!!`);
  
      const button = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId(`Verificacion`)
          .setLabel(`Iniciar Captcha`)
          .setStyle(ButtonStyle.Primary)
      );
  
      await channel.send({ embeds: [embed], componnets: [button] });
      await interaction.reply({
        content: `El Mensaje De Verificacion Fue Enviado Correctamente`,
      });
    },
  };