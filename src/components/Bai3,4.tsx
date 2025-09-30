import { useState } from "react";
import axios from "axios";

type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
};

export default function ProductManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; price?: string; imageUrl?: string }>({});

  const handleUpload = async () => {
    if (!imageFile) return;
    setUploading(true);
    const data = new FormData();
    data.append("file", imageFile);
    data.append("upload_preset", "DemoSS39");
    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dcccifk4l/image/upload",
        data
      );
      setImageUrl(res.data.secure_url);
      setErrors((prev) => ({ ...prev, imageUrl: undefined }));
    } catch (err) {
      alert("Upload ảnh thất bại");
    }
    setUploading(false);
  };

  const validate = () => {
    const newErrors: { name?: string; price?: string; imageUrl?: string } = {};
    if (!name.trim()) newErrors.name = "'name' is required";
    if (!price.trim()) newErrors.price = "'price' is required";
    if (!imageUrl) newErrors.imageUrl = "'image' is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAdd = () => {
    if (!validate()) return;
    setProducts([
      ...products,
      {
        id: Date.now(),
        name,
        price: Number(price),
        description,
        imageUrl,
      },
    ]);
    setName("");
    setPrice("");
    setDescription("");
    setImageFile(null);
    setImageUrl("");
    setErrors({});
  };

  const handleDelete = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div style={{ maxWidth: 800, margin: "30px auto" }}>
      <h2>Quản lý sản phẩm</h2>
      <div style={{ background: "#fff", padding: 24, borderRadius: 10, boxShadow: "0 2px 8px #eee", marginBottom: 30 }}>
        <div style={{ marginBottom: 10 }}>
          <b>* Tên sản phẩm</b><br />
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            style={{
              width: "100%",
              padding: 8,
              border: errors.name ? "1px solid red" : undefined,
            }}
            placeholder="Nhập tên sản phẩm"
          />
          {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>* Giá</b><br />
          <input
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
            style={{
              width: "100%",
              padding: 8,
              border: errors.price ? "1px solid red" : undefined,
            }}
            placeholder="Nhập giá sản phẩm"
          />
          {errors.price && <div style={{ color: "red" }}>{errors.price}</div>}
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>Mô tả</b><br />
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            style={{ width: "100%", padding: 8 }}
            placeholder="Nhập mô tả sản phẩm"
          />
        </div>
        <div style={{ marginBottom: 10 }}>
          <b>* Ảnh sản phẩm</b><br />
          <input
            type="file"
            accept="image/*"
            onChange={e => setImageFile(e.target.files?.[0] || null)}
          />
          <button onClick={handleUpload} disabled={!imageFile || uploading} style={{ marginLeft: 8 }}>
            {uploading ? "Đang upload..." : "Upload"}
          </button>
          {imageUrl && <img src={imageUrl} alt="preview" style={{ width: 80, marginLeft: 10, verticalAlign: "middle" }} />}
          {errors.imageUrl && <div style={{ color: "red" }}>{errors.imageUrl}</div>}
        </div>
        <button
          onClick={handleAdd}
          style={{
            background: "#1976d2",
            color: "#fff",
            padding: "8px 20px",
            border: "none",
            borderRadius: 4,
          }}
        >
          Thêm sản phẩm
        </button>
      </div>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        {products.map((p) => (
          <div key={p.id} style={{ width: 250, background: "#fff", borderRadius: 12, boxShadow: "0 2px 8px #eee", marginBottom: 20 }}>
            <img src={p.imageUrl} alt={p.name} style={{ width: "100%", height: 180, objectFit: "cover", borderTopLeftRadius: 12, borderTopRightRadius: 12 }} />
            <div style={{ padding: 16 }}>
              <b style={{ fontSize: 18 }}>{p.name} - {p.price.toLocaleString()} đ</b>
              <div style={{ color: "#555", margin: "8px 0" }}>{p.description}</div>
              <button onClick={() => handleDelete(p.id)} style={{ color: "red", border: "none", background: "none", cursor: "pointer" }}>Xóa</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}