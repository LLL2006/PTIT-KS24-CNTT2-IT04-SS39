import axios from "axios";
import { useState, type ChangeEvent } from "react";

function UploadForm() {
  const [files, setFiles] = useState<File[]>([]);
  const [imgs, setImgs] = useState<string[]>([]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
  if (e.target.files) {
    setFiles(prev => [...prev, ...Array.from(e.target.files)]); // nối thêm file mới vào danh sách cũ
  }
}

  async function handleClick() {
    if (files.length === 0) {
      alert("Vui lòng chọn ít nhất 1 file");
      return;
    }

    try {
      // Upload tất cả file song song
      const uploadPromises = files.map((file) => {
        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", "DemoSS39");
        return axios.post(
          "https://api.cloudinary.com/v1_1/dcccifk4l/image/upload",
          data
        );
      });

      const results = await Promise.all(uploadPromises);
      const urls = results.map((res) => res.data.secure_url);

      setImgs(prev => [...prev, ...urls]); // nối thêm ảnh mới vào danh sách cũ
      setFiles([]); // clear files sau khi upload xong
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      <input
        type="file"
        multiple
        onChange={handleChange}
      />
      <span style={{ marginLeft: 10 }}>{files.length > 0 ? `${files.length} files` : ""}</span>
      <br /><br />
      <button onClick={handleClick}>Upload</button>

      <div style={{ display: "flex", gap: "10px", marginTop: "20px", flexWrap: "wrap" }}>
        {imgs.map((url, idx) => (
          <img key={idx} src={url} alt={`img-${idx}`} width={150} />
        ))}
      </div>
    </div>
  );
}

export default UploadForm;