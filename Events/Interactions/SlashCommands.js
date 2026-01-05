const { ChatInputCommandInteraction, InteractionType } = require("discord.js");

module.exports = {
  name: "interactionCreate",
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   */
  async execute(interaction, client) {
    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (!command)
        return interaction.reply({
          content: "This command is outdated.",
          ephermal: true,
        });

      if (command.developer && interaction.user.id !== "581878328357683251" )
        return interaction.reply({
          content: "This copmmand is only available to the developer.",
          ephermal: true,
        });

      command.execute(interaction, client);
    } else if (interaction.isButton()) {
      const buttonId = interaction.customId.split("_");
      const button = client.buttons.get(buttonId[0]);
      if (!button) return;
      button.execute(interaction, client, buttonId.slice(1));
    } else if (interaction.isStringSelectMenu()) {
      const { menus } = client;
      const { customId } = interaction;
      const menu = menus.get(customId);
      if (!menu) return new Error(`Este menu no tiene un codigo`);

      try {
        await menu.execute(interaction, client);
      } catch (err) {
        console.error(err);
      }
    } else if (interaction.type == InteractionType.ModalSubmit) {
      const modalId = interaction.customId.split("_");
      const modal = client.modals.get(modalId[0]);
      if (!modal) return;
      modal.execute(interaction, client, modalId.slice(1));
    } else {
      return;
    }
  },
};
