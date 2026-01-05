const {
     ChatImputCommandInteraction,
     SlashCommandBuilder,
     EmbedBuilder,
     PermissionFlagsBits,
   } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("embed")
    .setDescription("Crea un embed personalizado bro mandalo a donde quieras :D")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addChannelOption((option) => option.setName('canal') .setDescription('Es el Canal donde se enviara el embed'))
    .addStringOption((option) => option.setName("titulo") .setDescription("El titulo del embed"))
    .addStringOption((option) => option.setName("descripcion") .setDescription("La descripcion del embed "))
    .addAttachmentOption((option) => option.setName('miniatura') .setDescription('La Miniatura del embed'))
    .addAttachmentOption((option) => option.setName('imagen') .setDescription('La imagen del embed'))
    .addStringOption((option) => option.setName("piedepagina") .setDescription("El pie de la pagina del embed"))
    .addStringOption((option) => option.setName("color") .setDescription("El color del embed")
    .setChoices(
      {name: "Darkblue" , value: "darkblue"},
      {name: "Darkgreen" , value: "darkgreen"},
      {name: "Darkred" , value: "darkred"},
      {name: "Darkpurple" , value: "darkpurple"},
      {name: "Darkfuchsia" , value: "darkfuchsia"},
      {name: "Darkorange" , value: "darkorange"},
      {name: "Darkgold" , value: "darkgold"},
      {name: "Darkerred" , value: "darkerred"},
      {name: "Darkergreen" , value: "darkergreen"},
      {name: "Darkerblue" , value: "darkerblue"},
      {name: "Lightergreen" , value: "lightergreen"},
      {name: "LighterYellow" , value: "lighteryellow"},
      {name: "Lightblue" , value: "lightblue"},
      {name: "Lightred" , value: "lightred"},
      {name: "Lightpurple" , value: "lightpurple"},
      {name: "Lightfuchsia" , value: "lightfuchsia"},
      {name: "Lightaqua" , value: "lightaqua"},
      {name: "Lightorange" , value: "lightorange"},
      {name: "Lightgold" , value: "lightgold"},
      {name: "Lighterred" , value: "lighterred"},
      {name: "Lightergreen" , value: "lightergreen"},
      {name: "Lighterblue" , value: "lighterblue"},
      {name: "Random" , value: "random"},
      {name: "Default" , value: "default"},
      {name: "Blurple" , value: "blurple"},
    )) 
    .addStringOption((option) => option.setName("marcadetiempo") .setDescription( "La marca de tiempo del embed") 
    .setChoices(
      {name: "Si" , value: "si"},
      {name: "No" , value: "no"},
     ))
    .addStringOption((option) => option.setName("autor") .setDescription("El autor del embed")),
  /**
   *
   * @param {ChatImputCommandInteraction} interaction
   */
  async execute(interaction) {

      let embed = new EmbedBuilder();
      let embed2 = new EmbedBuilder();

      let channel = interaction.options.getChannel("canal")
      let titulo = interaction.options.getString("titulo")
      let Descripcion = interaction.options.getString("descripcion")
      let Thumbnail = interaction.options.getAttachment("miniatura")
      let imagen = interaction.options.getAttachment("imagen")
      let timestamp = interaction.options.getString("marca de tiempo")
      let footer = interaction.options.getString("pie de pagina")
      let color = interaction.options.getString("color")
      let autor = interaction.options.getString("autor")

      if (titulo) {
           embed.setTitle(titulo)
      } else {}

      if (Descripcion) {
           if (Descripcion.length > 2048) return interaction.reply({embeds:[embed2.setColor("Red").setDescription("❌ La descripcion no puede superar los 2048 caracteres")]})
      embed.setDescription(Descripcion)
      } else {}

      if(Thumbnail) {
          embed.setThumbnail(Thumbnail.url) 
      } else {}

      if(timestamp) {

          if(timetamp === "si") {
              embed.setTimestamp()

          } else if(timetamp === "no") {}
      } else {}

      if(autor) {
         embed.setAuthor({name: autor})
      } else {}

      if(footer) {
          embed.setFooter({text: footer})
      } else {}
      
      if(color) {
            if(color === "Greyple") { embed.setcolor("greyple")} else {}
            if(color === "Green") { embed.setcolor("green")} else {}
            if(color === "Blue") { embed.setcolor("blue")} else {}
            if(color === "Red") { embed.setcolor("red")} else {}
            if(color === "Black") { embed.setcolor("black")} else {}
            if(color === "White") { embed.setcolor("white")} else {}
            if(color === "Yellow") { embed.setcolor("yellow")} else {}
            if(color === "Purple") { embed.setcolor("purple")} else {}
            if(color === "Fuchsia") { embed.setcolor("Fuchsia")} else {}
            if(color === "Aqua") { embed.setcolor("aqua")} else {}
            if(color === "Orange") { embed.setcolor("orange")} else {}
            if(color === "Gold") { embed.setcolor("gold")} else {}
            if(color === "Darkgrey") { embed.setcolor("darkgrey")} else {}
            if(color === "Darkergrey") { embed.setcolor("darkergrey")} else {}
            if(color === "Darkblue") { embed.setcolor("darkblue")} else {}
            if(color === "Darkgreen") { embed.setcolor("darkgreen")} else {}
            if(color === "Darkred") { embed.setcolor("darkred")} else {}
            if(color === "Darkpurple") { embed.setcolor("darkpurple")} else {}
            if(color === "Darkfuchsia") { embed.setcolor("darkfuchsia")} else {}
            if(color === "Darkaqua") { embed.setcolor("darkaqua")} else {}
            if(color === "Darkorange") { embed.setcolor("darkorange")} else {}
            if(color === "Darkgold") { embed.setcolor("darkgold")} else {}
            if(color === "Darkerred") { embed.setcolor("darkerred")} else {}
            if(color === "Darkergreen") { embed.setcolor("darkergreen")} else {}
            if(color === "Darkerblue") { embed.setcolor("darkerblue")} else {}
            if(color === "Lightgrey") { embed.setcolor("lightgrey")} else {}  
            if(color === "Lightergreyple") { embed.setcolor("lightergreyple")} else {}      
            if(color === "Ligthergreen") { embed.setcolor("lightergreen")} else {}     
            if(color === "Lighteryellow") { embed.setcolor("ligtheryellow")} else {} 
            if(color === "Lightblue") { embed.setcolor("lightblue")} else {}      
            if(color === "Lightred") { embed.setcolor("lightred")} else {}
            if(color === "Lightpurple") { embed.setcolor("lightpurple")} else {}
            if(color === "Lightfuchsia") { embed.setcolor("lightfuchsia")} else {}
            if(color === "Lightaqua") { embed.setcolor("lightaqua")} else {}
            if(color === "Lightorange") { embed.setcolor("lightorange")} else {}
            if(color === "Lightgold") { embed.setcolor("lightgold")} else {}
            if(color === "Lighterred") { embed.setcolor("lighterred")} else {}
            if(color === "Lightergreen") { embed.setcolor("lightergreen")} else {}
            if(color === "Lighterblue") { embed.setcolor("lightblue")} else {}
            if(color === "Random") { embed.setcolor("random")} else {}
            if(color === "Default") { embed.setcolor("default")} else {}
            if(color === "Blurple") { embed.setcolor("blurple")} else {}
          } else {}


        await channel.send({embeds:[embed]})

        await interaction.reply({embeds:[embed2.setColor("Green") .setDescription("✅ El Embed ha sido enviado con exito bro")]})
  },
};                            