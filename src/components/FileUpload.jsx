import { useState } from "react";
import { uploadTextFiles } from "../api";

export default function FileUpload() {
  const [companyId, setCompanyId] = useState("");
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await uploadTextFiles(companyId, Array.from(files));
      setMessage(`Uploaded ${res.data.total_chunks_stored} chunks for ${companyId}`);
    } catch (err) {
      setMessage("Upload failed: " + err.message);
    }
  };

  return (
    <div>
      <h2>Upload Text Files</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Company ID"
          value={companyId}
          onChange={(e) => setCompanyId(e.target.value)}
          required
        />
        <input
          type="file"
          accept=".txt"
          multiple
          onChange={(e) => setFiles(e.target.files)}
          required
        />
        <button type="submit">Upload</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
