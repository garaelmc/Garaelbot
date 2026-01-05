const {
    ChatInputCommandInteraction,
    SlashCommandBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
  } = require("discord.js");
  
  module.exports = {
    data: new SlashCommandBuilder()
      .setName("testing")
      .setDescription("Te respondere Pong!!"),
    /**
     *
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction) {
      const button = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId('hola')
          .setLabel('Toca aqui para un mensaje')
          .setStyle(ButtonStyle.Success)
      );

      await interaction.reply({ components: [button] });
    },
  };
