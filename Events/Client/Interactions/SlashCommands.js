const { ChatInputCommandInteraction } = require("discord.js");
module.exports = {
  name: "interactionCreate",
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   */
  async execute(interaction, client) {
    if (interaction.isChatInputCommand()){
    const command = client.commands.get(interaction.commandName);
    if (!command)
      return interaction.reply({
        content: "Este comando esta desactualizado bro :(",
        ephermal: true,
      });

    if (command.developer && interaction.user.id !== "1069006641766355084")
      return interaction.reply({
        content: "Este comando es solo para el developer.",
        ephermal: true,
      });

    command.execute(interaction, client);
} else if (interaction.isButton()) {
  const { buttons } = client;
  const { customId } =interaction;
  const button = buttons.get(customId);
  if(!button) return new Error('Este boton no tiene codigo');

  try{
    await button.execute(interaction, client);
  } catch (err) {
    console.error(err);
  }

} else {
  return;
    } 
  },
};
