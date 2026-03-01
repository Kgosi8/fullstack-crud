const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  title: String,
  completed: { type: Boolean, default: false },
  dueDate: Date,
});

module.exports = mongoose.model("Task", TaskSchema);