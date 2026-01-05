const { model, Schema } = require("mongoose");

let warningshcema = new Schema({
  UserID: String,
  GuildID: String,
  UserID: String,
  UserTag: String,
  ContenidoWarn: {
    type: Array,
    default: [],
  },
  ContenidoBan: {
    type: Array,
    default: [],
  },
  ContenidoKick: {
    type: Array,
    default: [],
  },
  ContenidoTimeout: {
    type: Array,
    default: [],
  },
});

module.exports = model(`warningshcema`, warningshcema);
