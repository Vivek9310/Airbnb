import multer from "multer"

// link-->https://chatgpt.com/share/6b002ead-5c40-83ee-80d1-f038747f922e

let storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"./public")
    },
    filename:(req,file,cb)=>{
        cb(null,file.originalname)
    }
})
const upload = multer({storage})

export default upload