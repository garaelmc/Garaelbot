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
    name: `noping`,
  },
  async execute(interaction, client) {
    const PING = interaction.guild.roles.cache.get(`1060736296315789402`);

    const NOPING = interaction.guild.roles.cache.get(`1060736300442996746`);

    const hrole = interaction.member.roles.cache.has(NOPING.id);

    if (hrole)
      return interaction.member.roles.remove(NOPING).then((member) =>
        interaction.reply({
          content: `El rol ${NOPING} se te ha removido`,
          ephemeral: true,
        })
      );

    return interaction.member.roles.add(NOPING).then(
      (member) =>
        interaction.reply({
          content: `El rol ${NOPING} te ha sido agregado`,
          ephemeral: true,
        }),
      await interaction.member.roles.remove(PING)
    );
  },
};
