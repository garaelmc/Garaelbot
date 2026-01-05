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
    name: `17`,
  },
  async execute(interaction, client) {
    const edad1 = interaction.guild.roles.cache.get(`1057505280260317194`);

    const edad2 = interaction.guild.roles.cache.get(`1057505277068447784`);

    const edad3 = interaction.guild.roles.cache.get(`1057505272484085771`);

    const hrole = interaction.member.roles.cache.has(edad1.id);

    if (hrole)
      return interaction.member.roles.remove(edad1).then((member) =>
        interaction.reply({
          content: `El rol ${edad1} se te ha removido`,
          ephemeral: true,
        })
      );

    return interaction.member.roles.add(edad1).then(
      (member) =>
        interaction.reply({
          content: `El rol ${edad1} te ha sido agregado`,
          ephemeral: true,
        }),
      await interaction.member.roles.remove(edad2),
      await interaction.member.roles.remove(edad3)
    );
  },
};
