import { useState } from "react";
import "./FormComponent.css"

const FormComponent = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleFormSubmit = () => {
    const formData = {
      name: name,
      email: email,
      message: message,
    };

    localStorage.setItem("formData", JSON.stringify(formData));
  };

  return (
    <div className="form-section">
      <h2 className="form-title">Contact Form</h2>

      <div className="form-container">
        <input
          value={name}
          type="text"
          placeholder="Enter Name.."
          onChange={(e) => setName(e.target.value)}
          className="input"
        />
        <input
          value={email}
          type="email"
          placeholder="Enter Email.."
          onChange={(e) => setEmail(e.target.value)}
          className="input"
        />
        <input
          value={message}
          type="text"
          placeholder="Enter Message.."
          onChange={(e) => setMessage(e.target.value)}
          className="input"
        />

        <button
          type="submit"
          onClick={handleFormSubmit}
          className="submit-button"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default FormComponent;
