const {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  EmbedBuilder,
  PermissionFlagsBits,
} = require("discord.js");

const warningshcema = require("../../Schemas/warningSchema");
const String = require("randomstring");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("time")
    .setDescription("Dare timeout a un usuario")
    .setDMPermission(false)
    .addUserOption((option) =>
      option
        .setName(`target`)
        .setDescription(`Usuario a dar timeout`)
        .setRequired(true)
    )
    .addIntegerOption((option) =>
      option
        .setName(`tiempo`)
        .setDescription(`Tiempo del timeout en minutos`)
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(10000)
    )
    .addStringOption((option) =>
      option
        .setName(`razon`)
        .setDescription(`Razon del timeout`)
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   */
  async execute(interaction, client) {
    const user = interaction.options.getUser(`target`);
    const tiempo = interaction.options.getInteger(`tiempo`);
    const { guild } = interaction;
    let errorEmbed = new EmbedBuilder();

    let razon = interaction.options.getString(`razon`);
    const member = await interaction.guild.members
      .fetch(user.id)
      .catch(console.error);

    if (!razon) razon = "No hay razon";
    if (user.id === interaction.user.id)
      return interaction.reply({
        embeds: [
          errorEmbed
            .setDescription(`❌ No puedes kickearte a ti mismo`)
            .setColor("Red"),
        ],
        ephemeral: true,
      });
    if (user.id === client.user.id)
      return interaction.reply({
        embeds: [
          errorEmbed
            .setDescription(
              `❌ No puedes kickearme a mi con mi propio comando 🤨`
            )
            .setColor("Red"),
        ],
        ephemeral: true,
      });
    if (
      member.roles.highest.position >= interaction.member.roles.highest.postion
    )
      return interaction.reply({
        embeds: [
          errorEmbed
            .setDescription(
              `❌ No puedes kickear a alguien con un rol igual o superior al tuyo`
            )
            .setColor("Red"),
        ],
        ephemeral: true,
      });

    if (tiempo > 10000)
      return interaction.reply({
        embeds: [
          errorEmbed.setDescription(
            `❌ El tiempo no puede superar los 10.000 minutos`
          ),
        ],
        ephemeral: true,
      });
    if (!member.bannable)
      return interaction.reply({
        embeds: [
          errorEmbed
            .setDescription(`❌ Algo me impide dar timeout a este usuario`)
            .setColor("Red"),
        ],
        ephemeral: true,
      });

    const embed = new EmbedBuilder()
      .setAuthor({
        name: `${guild.name}`,
        iconURL: `${
          guild.iconURL({ dynamic: true }) ||
          "https://cdn.discordapp.com/attachments/1080673759716986932/1081420255718539375/discordblue.png"
        }`,
      })
      .setTitle(`${user.tag} Ha sido aislado`)
      .setColor("Red")
      .setTimestamp()
      .setThumbnail(`${user.displayAvatarURL({ dynamic: true })}`)
      .addFields(
        { name: `Razon del timeout`, value: `${razon}`, inline: true },
        {
          name: `Moderador`,
          value: `<@${interaction.user.id}> (${interaction.user.username})`,
          inline: true,
        },
        { name: `Tiempo`, value: `${tiempo} minutos`, inline: true }
      );

    let data = await warningshcema.findOne({
      UserID: user.id,
    });

    const timeoutDate = `<t:${parseInt(
      interaction.createdTimestamp / 1000
    )}:f>`;

    const timeoutId = String.generate(5);

    if (!data) {
      data = new warningshcema({
        GuildID: interaction.guild.id,
        UserID: user.id,
        UserTag: user.username,
        ContenidoTimeout: [
          {
            Moderador: interaction.user.id,
            ModeradorTag: interaction.user.username,
            Razon: razon,
            Date: timeoutDate,
            TimeoutID: timeoutId,
          },
        ],
      });
    } else {
      const newContent = {
        Moderador: interaction.user.id,
        ModeradorTag: interaction.user.username,
        Razon: razon,
        Date: timeoutDate,
        TimeoutID: timeoutId,
      };

      await data.ContenidoTimeout.push(newContent);
    }
    await data.save();

    await member.timeout(tiempo * 60 * 1000, razon).catch(console.error);

    const dmMessage = new EmbedBuilder()
      .setTitle(`Has sido aislado en POLLOGANG OFICIAL`)
      .addFields(
        { name: `Razon`, value: razon },
        { name: `Tiempo`, value: `${tiempo} minutos` }
      );

    try {
      await member.send({ embeds: [dmMessage] });
    } catch (error) {}

    const logChannel = await client.channels.cache.get(`1074181624222195722`);

    await interaction.reply({ embeds: [embed], ephemeral: true });

    await logChannel.send({ embeds: [embed] });
  },
};
