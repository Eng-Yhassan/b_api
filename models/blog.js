const mongoose = require("mongoose");

const infoSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    history: {
        type: String,
        required: true
    },
    body: {
        type: String,
        required: true
    }
})

module.exports = mongoose.model("Informatio", infoSchema)