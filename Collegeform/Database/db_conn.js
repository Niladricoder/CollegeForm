const mongoose = require("mongoose");

async function main() {
    await mongoose.connect("mongodb+srv://h:h@c.ebawebu.mongodb.net/My_DB");
}

module.exports = main;