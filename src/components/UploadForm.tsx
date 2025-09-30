import axios from 'axios';
import { useState, type ChangeEvent } from 'react'

function UploadForm() {
    const[file, setFile] = useState<File | null>(null)
    const [img, setImg] = useState("")
    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        if(e.target.files) {
            setFile(e.target.files[0])
        }
    }
    async function handleCLick () {
        if(!file) {
            console.log("vui lòng chọn file");
            return;
        }
        const data = new FormData()
        data.append("file", file)
        data.append("upload_preset", "DemoSS39")
        data.append("cloud_name", "dcccifk4l")
        try {
         const res = await axios.post("https://api.cloudinary.com/v1_1/dcccifk4l/image/upload", data)
        setImg(res.data.secure_url)
        } catch (error) {
            console.log(error);
            
        }
    };
  return (
    <div>
        <input type="file" onChange={handleChange} /><br /><br />
        <button onClick={handleCLick}>Upload</button>
        <img src={img} alt="" />
    </div>
  )
}

export default UploadForm