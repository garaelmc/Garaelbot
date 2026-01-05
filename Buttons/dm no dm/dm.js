/*
© Codigo creado por la PolloGang discord.gg/pollogang
Queda Totalmente Prohibida la Distribucion de este codigo.
*/
const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  PermissionFlagsBits,
  PermissionsBitField,
} = require("discord.js");

module.exports = {
  data: {
    name: `dm`,
  },
  async execute(interaction, client) {
    const DM = interaction.guild.roles.cache.get(`1060736273360375908`);

    const NODM = interaction.guild.roles.cache.get(`1060736282621395115`);

    const hrole = interaction.member.roles.cache.has(DM.id);

    if (hrole)
      return interaction.member.roles.remove(DM).then((member) =>
        interaction.reply({
          content: `El rol ${DM} se te ha removido`,
          ephemeral: true,
        })
      );

    return interaction.member.roles.add(DM).then(
      (member) =>
        interaction.reply({
          content: `El rol ${DM} te ha sido agregado`,
          ephemeral: true,
        }),
      await interaction.member.roles.remove(NODM)
    );
  },
};
