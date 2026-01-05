const {
    ChatInputCommandInteraction,
    SlashCommandBuilder,
    EmbedBuilder,
  } = require("discord.js");
  
  const levelSchema = require("../../Schemas/nivelesschema");
  
  module.exports = {
    data: new SlashCommandBuilder()
      .setName("leaderboard")
      .setDescription("Obten la tabla de los 10 usuarios con mas xp"),
    /**
     *
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction, client) {
      let text = "";
  
      const Data = await levelSchema
        .find({ GuildId: interaction.guild.id })
        .sort({ xp: -1, level: -1 })
        .limit(10);
  
      await interaction.deferReply();
  
      for (let position = 0; position < Data.length; ++position) {
        let { UserId, xp, level } = Data[position];
  
        const member =
          (await client.users.fetch(UserId)) || "Usuario desconocido";
  
        text += `**${position + 1}** ${
          member.username
        } = xp: ${xp}, nivel: ${level} \n\n`;
  
        const embed = new EmbedBuilder()
          .setTitle(`10 Usuarios con mas xp en el servidor`)
          .setDescription(`${text}`);
  
        await interaction.editReply({ embeds: [embed] });
      }
    },
  };