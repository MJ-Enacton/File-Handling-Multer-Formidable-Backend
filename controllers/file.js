import fs from "fs/promises"
import formidable from "formidable"
import cloudinary from "../config/cloudinary.js"
import Document from "../models/document.js"

export const handleUploadFile = async (req,res) => {
    const form = formidable({
        uploadDir : "./uploads",
        keepExtensions: true,
    })

    form.parse(req, async(err, fields, files) => {
        if(err){
            console.log(err);
            return res.status(500).json({error : "Something went wrong"});
        }
            
        try {
            const image = files.image[0];
            
            const result = await cloudinary.uploader.upload(image.filepath, {
                folder: "images",
            });

            await Document.create({
                title : fields.title,
                fileURL : result.secure_url,
                publicId : result.public_id
            })

            await fs.unlink(image.filepath);
            
            res.json({
                success: true,
                imageUrl: result.secure_url,
                publicId: result.public_id,
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({error : "Something went wrong"});
        }
    })
}

export const handleGetAllImages = async(req,res) => {
    try{
        const documents = await Document.find()
        res.json(documents)
    }catch(err){
        console.log(err);
        res.status(500).json({error : "Something went wrong"});
    }
}

export const handleGetImage = async(req,res) => {
    try{
        const {id} = req.params
        const document = await Document.findById(id)
        res.send(document.fileURL)
    }catch(err){
        console.log(err);
        res.status(500).json({error : "Something went wrong"});
    }
}
