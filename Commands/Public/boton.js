const {
    ChatInputCommandInteraction,
    SlashCommandBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    Collector,
  } = require("discord.js");
  
  module.exports = {
    data: new SlashCommandBuilder()
      .setName("boton")
      .setDescription("asdadasas"),
    /**
     *
     * @param {ChatInputCommandInteraction} interaction
     */
  async  execute(interaction) {
      
const button = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
    .setCustomId('test')
    .setLabel('Hola')
    .setStyle(ButtonStyle.Success)
)

await interaction.reply({components: [button]});

const collector = interaction.channel.createMessageComponentCollector();

collector.on('collect', async (i) => {
    await i.update({content: 'Hola a todos', components: [button]})
      });
    },
  };
