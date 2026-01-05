const { Message } = require("discord.js");

const levelSchema = require("../../../Schemas/nivelesschema");

module.exports = {
  name: "messageCreate",
  once: false,
  /**
   *
   * @param {Message} message
   */
  async execute(message) {
    if (message.author.bot) return;

    const data = await levelSchema.findOne({
      GuildId: message.guild.id,
      UserId: message.author.id,
    });

    let randomxp = Math.floor(Math.random() * 30);

    if (message.content.length < 4) return;

    if (!data) {
      return await levelSchema.create({
        GuildId: message.guild.id,
        UserId: message.author.id,
        xp: randomxp,
      });
    }

    const xpTotal = data.xp + randomxp;

    if (xpTotal >= data.limite) {
      message.channel.send({
        content: `${message.author.username} felicitaciones subiste a nivel ${
          data.level + 1
        }`,
      });

      if (data.level + 1 === 1) {
        await message.member.roles.add("1226386811832762449").then(() => {
          message.channel.send({
            content: `${message.author.username} por llegar a nivel 1 te hemos dado el rol @Garaelito`,
          });
        });
      } else if (data.level + 1 === 5) {
      }

      return levelSchema.findOneAndUpdate(
        { GuildId: message.guild.id, UserId: message.author.id },
        {
          xp: xpTotal,
          level: data.level + 1,
          limite: data.limite + 100,
        }
      );
    }

    await levelSchema.findOneAndUpdate(
      { GuildId: message.guild.id, UserId: message.author.id },
      {
        xp: xpTotal,
      }
    );
  },
};