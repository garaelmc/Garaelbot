const { model, Schema } = require("mongoose")

const conteoSchema = new Schema({
    Guild: String,
    Channel: String,
    lastUser: String,
    Count: {type: Number, default: 0},
    permitirMultiConteo: Boolean
})

module.exports = model("conteoSchema", conteoSchema);
