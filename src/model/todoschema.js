import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  }
});
{timestams:true}

export default mongoose.model("Todo", todoSchema);