import React, { useState } from "react";
import axios from "axios";

const AddPost = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); // clear previous message

    try {
      const response = await axios.post("https://jsonplaceholder.typicode.com/posts", {
        title,
        body,
        userId: 1, // optional, for demo
      });

      console.log("Response:", response.data);
      setMessage("✅ Post added successfully!");
      setTitle("");
      setBody("");
    } catch (error) {
      console.error("Error:", error);
      setMessage("❌ Failed to add post. Please try again.");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "2rem auto", textAlign: "center" }}>
      <h2>Add New Post</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <textarea
            placeholder="Enter body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            rows="4"
            style={{ width: "100%", padding: "8px" }}
          ></textarea>
        </div>
        <button type="submit" style={{ padding: "8px 16px" }}>
          Submit
        </button>
      </form>
      {message && <p style={{ marginTop: "1rem" }}>{message}</p>}
    </div>
  );
};

export default AddPost;
