const {
    ChatInputCommandInteraction,
    SlashCommandBuilder,
    PermissionFlagsBits,
    ChannelType
  } = require("discord.js");

  const conteoSchema = require("../../Schemas/conteoSchema")
  
  module.exports = {
    data: new SlashCommandBuilder()
      .setName("setup-conteo")
      .setDescription("Establece un canal para el conteo")
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
      .addChannelOption((option) => option.setName(`canal`).setDescription("Canal de conteo").setRequired(true).addChannelTypes(ChannelType.GuildText))
      .addBooleanOption((option) => option.setName(`multiconteo`).setDescription(`Elige si un usuario puede contar mas de 1 vez`).setRequired(true)),
    /**
     *
     * @param {ChatInputCommandInteraction} interaction
     */
    async execute(interaction) {
   const channel = interaction.options.getChannel(`canal`)
   const multiconteo = interaction.options.getBoolean(`multiconteo`)

        const data = await conteoSchema.findOne({Guild: interaction.guild.id})

        if(data) return interaction.reply({content: `Este servidor ya tiene un canal de conteo establecido`, ephemeral: true})

        await conteoSchema.create({
            Guild: interaction.guild.id,
            Channel: channel.id,
            permitirMultiConteo: multiconteo
        })

        await interaction.reply({content: `El sistema de conteo se establecio correctamente en ${channel}`})


    },
  };
