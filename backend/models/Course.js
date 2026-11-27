
const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    classId: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    className: {
        type: String,
        required: true,
        trim: true
    }
});

module.exports = mongoose.model('Course', courseSchema);
