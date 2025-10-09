import React, { useEffect, useState } from "react";
const ProfilePage = () => {
  const [user, setUser] = useState({ name: "", email: "" });
  const [newEmail, setNewEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // 'success' or 'error'
  // :small_blue_diamond: Fetch user on load
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/user/1"); // :white_tick: Correct URL
        if (!res.ok) throw new Error("Failed to fetch user");
        const data = await res.json();
        setUser(data);
        setNewEmail(data.email);
      } catch (err) {
        console.error(err);
        setMessage(":x: Failed to load user");
        setMessageType("error");
        setTimeout(() => setMessage(""), 3000);
      }
    };
    fetchUser();
  }, []);
  // :small_blue_diamond: Update email
  const updateEmail = async () => {
    try {
      const res = await fetch("/api/user/1", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newEmail }),
      });
      const data = await res.json();
      if (data.success) {
        setUser({ ...user, email: newEmail });
        setMessage(":white_tick: Email updated successfully!");
        setMessageType("success");
      } else {
        setMessage(":x: Error updating email!");
        setMessageType("error");
      }
    } catch (err) {
      console.error("Update error:", err);
      setMessage(":x: Server error while updating email!");
      setMessageType("error");
    }
    setTimeout(() => setMessage(""), 3000);
  };
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>:silhouette: Profile Page</h2>
      <div style={styles.card}>
        <p><b>Name:</b> {user.name}</p>
        <p>
          <b>Email:</b>{" "}
          <input
            type="email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            style={styles.input}
          />
        </p>
        <button onClick={updateEmail} style={styles.button}>
          Update Email
        </button>
        {message && (
          <div
            style={{
              ...styles.message,
              backgroundColor: messageType === "success" ? "#4CAF50" : "#F44336",
            }}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
};
const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Poppins, sans-serif",
  },
  heading: {
    fontSize: "28px",
    marginBottom: "20px",
  },
  card: {
    display: "inline-block",
    padding: "25px 40px",
    borderRadius: "20px",
    background: "white",
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
  },
  input: {
    padding: "8px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    marginTop: "15px",
    padding: "10px 20px",
    backgroundColor: "#FF7F50",
    border: "none",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    transition: "0.3s",
  },
  message: {
    marginTop: "20px",
    padding: "10px",
    borderRadius: "10px",
    color: "white",
    fontWeight: "500",
    animation: "fadeIn 0.3s ease",
  },
};
export default ProfilePage;

React

Reply







