import React, { useState, useRef, useEffect } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const emailRef = useRef();

  useEffect(() => {
    const saved = localStorage.getItem("name");
    if (saved) {
      setName(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("name", name);
  }, [name]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name === "") {
      alert("Enter Name");
      return;
    }
    if (message === "") {
      alert("Enter Message");
      return;
    }

    alert("Message Sent successfully!");

    // Clear all states and the uncontrolled email input ref
    setName("");
    setMessage("");
    if (emailRef.current) {
      emailRef.current.value = "";
    }
  };

  return (
    <section className="contact">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
        <input 
          type="email" 
          placeholder="Email" 
          ref={emailRef} 
        />
        <textarea
          value={message}
          placeholder="Message"
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
        <button type="submit">Send</button>
      </form>
    </section>
  );
}

export default Contact;