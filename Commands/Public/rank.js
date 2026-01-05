const {
    ChatInputCommandInteraction,
    SlashCommandBuilder,
    AttachmentBuilder,
  } = require("discord.js");
  
  const { Rank } = require("canvacord");
  
  const levelSchema = require("../../Schemas/nivelesschema");
  
  module.exports = {
    data: new SlashCommandBuilder()
      .setName("rank")
      .setDescription("Obten informacion sobre el nivel de un usuario")
      .addUserOption((option) =>
        option.setName(`usuario`).setDescription(`Usuario del cual obtener info`)
      ),
    /**
     *
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction) {
      const member =
        interaction.options.getMember(`usuario`) || interaction.member;
  
      const Data = await levelSchema.findOne({
        GuildId: interaction.guild.id,
        UserId: member.id,
      });
  
      if (!Data)
        return interaction.reply({
          content: `Este usuario no forma parte del sistema de niveles`,
          ephemeral: true,
        });
  
      let rank = await levelSchema
        .find({ GuildId: interaction.guild.id })
        .sort({ xp: -1 })
        .exec();
  
      const rankCard = new Rank()
        .setAvatar(member.user.displayAvatarURL({ size: 2048, format: "png" }))
        .setCurrentXP(Data.xp)
        .setRequiredXP(Data.limite)
        .setLevel(Data.level)
        .setStatus(member.presence ? member.presence.status : "offline")
        .setProgressBar("#FFFFFF")
        .setUsername(member.user.username)
        .setRank(0, 0, false);
  
      const buffer = await rankCard.build();
  
      const Attachment = new AttachmentBuilder(buffer, "rank.png");
  
      interaction.reply({ files: [Attachment] });
    },
  };