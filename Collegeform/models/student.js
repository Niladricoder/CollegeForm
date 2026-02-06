const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    section: {
        type: String,
        required: true,
        trim: true
    },
    roll: {
        type: String,
        required: true
    },
    year:{
        type: String,
        required:true
    }
});

const Student = mongoose.model("student", studentSchema);
module.exports = Student;
