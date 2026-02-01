//import React, { useRef, useState } from "react";

//1. FileUpload with drag & drop, image previews, and per-file upload progress using XMLHttpRequest.
///*
// FileUpload.jsx
// - Drag & drop and input file selection
// - Image previews
// - Per-file upload progress using XMLHttpRequest
// - Props:
//    - uploadUrl: string (endpoint to receive FormData with key "file")
//    - multiple: boolean
//    - accept: string (file input accept)
//    - maxSize: number (bytes)
//    - onUploadComplete: function(fileItem, response)
//*/

//export default function FileUpload({
//  uploadUrl = "/api/upload",
//  multiple = true,
//  accept = "*/*",
//  maxSize = Infinity,
//  onUploadComplete = () => {},
//}) {
//  const inputRef = useRef(null);
//  const [files, setFiles] = useState([]); // { id, file, preview, progress, status, error }
//  const [dragging, setDragging] = useState(false);

//  function createFileItems(fileList) {
//    const arr = Array.from(fileList).map((file, i) => {
//      const id = `${Date.now()}-${i}-${file.name}`;
//      const isImage = file.type.startsWith("image/");
//      return {
//        id,
//        file,
//        preview: isImage ? URL.createObjectURL(file) : null,
//        progress: 0,
//        status: "ready", // ready | uploading | done | error
//        error: null,
//      };
//    });
//    return arr;
//  }

//  function handleInputChange(e) {
//    const selected = e.target.files;
//    if (!selected || selected.length === 0) return;
//    addFiles(selected);
//    e.target.value = null;
//  }

//  function addFiles(fileList) {
//    const items = createFileItems(fileList).filter((it) => {
//      if (it.file.size > maxSize) {
//        it.status = "error";
//        it.error = "File exceeds maximum size";
//      }
//      return true;
//    });
//    setFiles((prev) => (multiple ? [...prev, ...items] : items));
//  }

//  function handleDrop(e) {
//    e.preventDefault();
//    setDragging(false);
//    if (!e.dataTransfer) return;
//    addFiles(e.dataTransfer.files);
//  }

//  function startUploadAll() {
//    files.forEach((item) => {
//      if (item.status === "ready") uploadFile(item.id);
//    });
//  }

//  function uploadFile(id) {
//    setFiles((prev) =>
//      prev.map((it) => (it.id === id ? { ...it, status: "uploading", progress: 0, error: null } : it))
//    );
//    const item = files.find((f) => f.id === id);
//    if (!item) return;

//    const form = new FormData();
//    form.append("file", item.file);

//    const xhr = new XMLHttpRequest();
//    xhr.open("POST", uploadUrl, true);

//    xhr.upload.onprogress = (e) => {
//      if (!e.lengthComputable) return;
//      const percent = Math.round((e.loaded / e.total) * 100);
//      setFiles((prev) => prev.map((it) => (it.id === id ? { ...it, progress: percent } : it)));
//    };

//    xhr.onload = () => {
//      if (xhr.status >= 200 && xhr.status < 300) {
//        setFiles((prev) =>
//          prev.map((it) => (it.id === id ? { ...it, status: "done", progress: 100 } : it))
//        );
//        let response = null;
//        try {
//          response = JSON.parse(xhr.responseText);
//        } catch {
//          response = xhr.responseText;
//        }
//        onUploadComplete(item, response);
//      } else {
//        setFiles((prev) =>
//          prev.map((it) =>
//            it.id === id ? { ...it, status: "error", error: `Upload failed (${xhr.status})` } : it
//          )
//        );
//      }
//    };

//    xhr.onerror = () => {
//      setFiles((prev) => prev.map((it) => (it.id === id ? { ...it, status: "error", error: "Network error" } : it)));
//    };

//    xhr.send(form);
//  }

//  function removeFile(id) {
//    setFiles((prev) => {
//      const item = prev.find((p) => p.id === id);
//      if (item && item.preview) URL.revokeObjectURL(item.preview);
//      return prev.filter((p) => p.id !== id);
//    });
//  }

//  function clearAll() {
//    files.forEach((f) => f.preview && URL.revokeObjectURL(f.preview));
//    setFiles([]);
//  }

//  return (
//    <div>
//      <div
//        onDragOver={(e) => {
//          e.preventDefault();
//          setDragging(true);
//        }}
//        onDragLeave={() => setDragging(false)}
//        onDrop={handleDrop}
//        style={{
//          border: "2px dashed #888",
//          padding: 16,
//          borderRadius: 6,
//          background: dragging ? "#f7fbff" : "transparent",
//          textAlign: "center",
//          cursor: "pointer",
//        }}
//        onClick={() => inputRef.current && inputRef.current.click()}
//        role="button"
//        tabIndex={0}
//        onKeyDown={(e) => e.key === "Enter" && inputRef.current && inputRef.current.click()}
//      >
//        <input
//          ref={inputRef}
//          type="file"
//          multiple={multiple}
//          accept={accept}
//          onChange={handleInputChange}
//          style={{ display: "none" }}
//        />
//        <div style={{ fontSize: 14, color: "#333" }}>
//          Drag & drop files here, or click to select
//          <div style={{ fontSize: 12, color: "#666", marginTop: 6 }}>{accept}</div>
//        </div>
//      </div>

//      {files.length > 0 && (
//        <div style={{ marginTop: 12 }}>
//          <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
//            <button type="button" onClick={startUploadAll}>
//              Upload All
//            </button>
//            <button type="button" onClick={clearAll}>
//              Clear
//            </button>
//          </div>

//          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
//            {files.map((f) => (
//              <li
//                key={f.id}
//                style={{
//                  display: "flex",
//                  gap: 12,
//                  alignItems: "center",
//                  padding: 8,
//                  borderBottom: "1px solid #eee",
//                }}
//              >
//                {f.preview ? (
//                  <img src={f.preview} alt={f.file.name} style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 4 }} />
//                ) : (
//                  <div style={{ width: 64, height: 64, display: "flex", alignItems: "center", justifyContent: "center", background: "#fafafa", borderRadius: 4, color: "#666" }}>
//                    {f.file.name.split(".").pop() || "file"}
//                  </div>
//                )}

//                <div style={{ flex: 1 }}>
//                  <div style={{ fontSize: 14, fontWeight: 500 }}>{f.file.name}</div>
//                  <div style={{ fontSize: 12, color: "#666" }}>{Math.round(f.file.size / 1024)} KB</div>
//                  <div style={{ height: 8, background: "#f0f0f0", borderRadius: 4, marginTop: 8, overflow: "hidden" }}>
//                    <div
//                      style={{
//                        width: `${f.progress}%`,
//                        height: "100%",
//                        background: f.status === "error" ? "#e74c3c" : "#36a2eb",
//                        transition: "width 0.2s linear",
//                      }}
//                    />
//                  </div>
//                  <div style={{ fontSize: 12, color: f.status === "error" ? "#e74c3c" : "#333", marginTop: 6 }}>
//                    {f.status === "ready" && "Ready"}
//                    {f.status === "uploading" && `Uploading — ${f.progress}%`}
//                    {f.status === "done" && "Done"}
//                    {f.status === "error" && `Error: ${f.error}`}
//                  </div>
//                </div>

//                <div style={{ display: "flex", gap: 6 }}>
//                  {f.status === "ready" && (
//                    <button type="button" onClick={() => uploadFile(f.id)}>
//                      Upload
//                    </button>
//                  )}
//                  <button type="button" onClick={() => removeFile(f.id)}>
//                    Remove
//                  </button>
//                </div>
//              </li>
//            ))}
//          </ul>
//        </div>
//      )}
//    </div>
//  );
//}

//2. FileUpload with Custom Logic

import React, { useState } from "react";
import axios from "axios"; 

function FileUpload() {
    const [file, setFile] = useState(null);
    const [progress, setProgress] = useState(0);
    const [message, setMessage] = useState("");

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const uploadFile = async () => {
        if (!file) {
            setMessage("Please select a file");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            await axios.post("http://localhost:5173/", formData,
                {
                headers: { "Content-Type": "multipart/form-data" },
                    onUploadProgress: (e) =>
                    {
                    const percent = Math.round((e.loaded * 100) / e.total);
                    setProgress(percent);
                },
            });

            setMessage("File uploaded successfully ✅");
        } catch (err) {
            setMessage("Upload failed ❌");
            alert(formData);
            alert(file.name);
            alert(file.path);
            alert(err.message);
        }
    };

    return (
        <div  style={{ width: "400px", margin: "50px auto" }}>
            <h2>React File Upload</h2>

            <input type="file" onChange={handleFileChange} />
            <br /><br />

            <button onClick={uploadFile}>Upload</button>

            {progress > 0 && <p>Uploading: {progress}%</p>}
            {message && <p>{message}</p>}
        </div>
    );
}


export default FileUpload;

//3. 

//import axios from "axios";
//import React, { useState } from "react";

//const FileUpload = () => {
//	const [selectedFile, setSelectedFile] = useState(null);
//	const onFileChange = (event) => {
//		setSelectedFile(event.target.files[0]);
//	};
//	const onFileUpload = () => {
//		const formData = new FormData();
//		formData.append(
//			"myFile",
//			selectedFile,
//			selectedFile.name
//		);
//		console.log(selectedFile);
//		//axios.post("api/uploadfile", formData);

//		axios.post("http://localhost:5173/", formData,
//		                {
//		                headers: { "Content-Type": "multipart/form-data" },
//		                    onUploadProgress: (e) =>
//		                    {
//		                    const percent = Math.round((e.loaded * 100) / e.total);
//		                    setProgress(percent);
//		                },
//			});
//        alert(selectedFile.path);
//	};
//	const fileData = () => {
//		if (selectedFile) {
//			return (
//				<div>
//					<h2>File Details:</h2>
//					<p>File Name: {selectedFile.name}</p>
//					<p>File Type: {selectedFile.type}</p>
//					<p>
//						Last Modified: {selectedFile.lastModifiedDate.toDateString()}
//					</p>
//				</div>
//			);
//		} else {
//			return (
//				<div>
//					<br />
//					<h4>Choose before Pressing the Upload button</h4>
//				</div>
//			);
//		}
//	};

//	return (
//		<div>
//			<h1>GeeksforGeeks</h1>
//			<h3>File Upload using React!</h3>
//			<div>
//				<input type="file" onChange={onFileChange} />
//				<button onClick={onFileUpload}>Upload!</button>
//			</div>
//			{fileData()}
//		</div>
//	);
//};

//export default FileUpload;