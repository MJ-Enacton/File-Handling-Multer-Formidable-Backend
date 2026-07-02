import mongoose from "mongoose"

const documentSchema = new mongoose.Schema({
    title: String,
    fileURL : String,
    publicId : String
})

const Document = mongoose.model("document", documentSchema);

export default Document;