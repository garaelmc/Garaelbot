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
    name: `terms`,
  },
  async execute(interaction, client) {
    const embed = new EmbedBuilder().setTitle(`Terminos de Compra`).addFields(
      {
        name: `Antes de la Compra`,
        value: [
          `- Antes de realizar la compra debes tener en claro que tienes que ser lo mas detallado posible con lo que quieres, ya que el realizar cambios durante la compra suma al valor final.`,
          `- Si lo que quieres tiene un precio de mas de 15 USD debes de adelantar la mitad o pagarlo completo al principio.`,
          `- No se daran explicaciones de como funciona el codigo.`,
          `- No brindamos host para el bot.`,
          `- El precio inicial se podra ver modificado si el comprador agrega mas cosas durante el proceso.`,
        ].join("\n"),
      },
      {
        name: `Despues de la Compra`,
        value: [
          `- Tienes una garantia de 1 semana en caso de que aparezcan errores, despues de este periodo cualquier mantenimiento sera cobrado dependiendo de la complejidad de este.`,
          `- Una vez finalizada la compra el agregarle nuevas funciones se cobra aparte.`,
          `- No hay reembolsos.`,
        ].join("\n"),
      },
      {
        name: `Metodos de pago`,
        value: [
          `*Internacionales:* PayPal`,
          `*Chile:* Puedes consultar disponibilidad.`,
        ].join("\n"),
      }
    );

    await interaction.reply({ embeds: [embed] });
  },
};
