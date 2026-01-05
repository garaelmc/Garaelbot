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
    name: `nodm`,
  },
  async execute(interaction, client) {
    const DM = interaction.guild.roles.cache.get(`1060736273360375908`);

    const NODM = interaction.guild.roles.cache.get(`1060736282621395115`);

    const hrole = interaction.member.roles.cache.has(NODM.id);

    if (hrole)
      return interaction.member.roles.remove(NODM).then((member) =>
        interaction.reply({
          content: `El rol ${NODM} se te ha removido`,
          ephemeral: true,
        })
      );

    return interaction.member.roles.add(NODM).then(
      (member) =>
        interaction.reply({
          content: `El rol ${NODM} te ha sido agregado`,
          ephemeral: true,
        }),
      await interaction.member.roles.remove(DM)
    );
  },
};
