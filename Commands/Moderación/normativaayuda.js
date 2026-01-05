const {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  EmbedBuilder,
  PermissionFlagsBits,
} = require("discord.js");

module.exports = {
  developer: true,
  data: new SlashCommandBuilder()
    .setName("normayuda")
    .setDescription("Te respondere Pong!!")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  /**
   *
   * @param {ChatInputCommandInteraction} interaction
   */
  async execute(interaction, client) {
    const embed = new EmbedBuilder()
      .setColor("Red")
      .setTitle(`📢 | Normativa de la Categoría de Ayuda`)
      .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
      .setDescription(
        `Enviamos este mensaje con el fin de dar a conocer un poco mas claro el como debe funcionar esta categoría correctamente estableciendo algunos limites en los siguientes puntos:`
      )
      .addFields(
        {
          name: `A quien pedir ayuda:`,
          value: `El rol de **Helper** se otorga a quienes están calificados para poder brindar ayuda a otros usuarios, esto no significa que tengan la obligación de hacerlo, por lo cual evita hostigar a estas personas exigiéndoles que te ayuden. \n\nSi bien como se menciona anteriormente los Helpers están calificados para brindarte ayuda, puede que estos desconozcan la manera de ayudarte, es importante que entiendas que algunos de ellos no son profesionales en el ámbito. \n\n*Si no eres Helper y no tienes mucho conocimiento de el tema que se solicita ayuda, evita confundir aun mas al usuario que busca ayuda.*`,
        },
        {
          name: `Sobre que puedo pedir ayuda:`,
          value: `Cada canal esta destinado a lo que su nombre dice, por lo cual si tienes dudas sobre otro aspecto lo mas probable es que no te podamos ayudar. \n\nEvita pedir que te "ayuden" a crear codigos, esto va en contra de las reglas del servidor. Estos canales están destinados para ayudarte con errores en tu código. \n\nTambien recalcar que se dara prioridad a aquellas dudas que tengan relacion con los videos de nuestro canal, los helpers estan en el derecho de no ayudar si el codigo es proveniente de otro lugar.`,
        },
        {
          name: `Menciones para recibir ayuda:`,
          value: `En el servidor existe un rol que pueden escoger las personas para hacer saber a los demás si quieren ser mencionados o no, intenta revisar si el usuario a mencionar contiene el rol de **Ping** para así evitar molestar a quienes no quieran ser mencionados. Esto no significa que puedas mencionar a todos los que tienen el rol, si buscas ayuda prueba mencionando a 1 ayudante a la vez y si ya te esta ayudando alguien evita mencionar a otros. *Recuerda que los Helpers no pueden estar 24/7 para ayudarte*`,
        },
        {
          name: `Ayuda por privado:`,
          value: `Al igual que en el punto anterior existe un rol para que puedas saber a quien no le molestara que le hables por privado, aun asi evita el pedir ayuda por privado y hazlo en los canales respectivos.`,
        },
        {
          name: `No ayuda con actividades maliciosas:`,
          value: `Esta categoria no permite la discusión ni ayuda en actividades maliciosas como spam, phishing, hackeo u otras actividades ilegales o perjudiciales. Nos comprometemos a mantener un ambiente seguro y legal para todos.`,
        },
        {
          name: `Moderación y sanciones:`,
          value: `Los moderadores tienen la autoridad para tomar medidas adecuadas, como eliminar contenido, cerrar hilos o aplicar sanciones a quienes violen las normas de la categoria de manera repetida o grave. Por favor, respeten las decisiones de los moderadores.`,
        }
      );

    await interaction.channel.send({ embeds: [embed] });
    await interaction.reply({
      content: `Mensaje enviado correctamente`,
      ephemeral: true,
    });
  },
};
