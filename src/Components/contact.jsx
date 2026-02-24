import "../styles/contact.css";
import React, { useState, useRef } from "react";

function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");

  const [submittedData, setSubmittedData] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const emailRef = useRef();

  const handleSubmit = async () => {   
    const emailValue = emailRef.current.value;

    // Validation
    if (!firstName) { 
      alert("First Name is required");
      return; 
    }

    if (!lastName) {
      alert("Last Name is required");
      return; 
    }

    if (!emailValue) { 
      alert("Email is required"); 
      return;
    }

    const emailPattern = /^[^@]+@[^@]+\.[^@]+$/;

    if (!emailPattern.test(emailValue)) { 
      alert("Enter a valid email address"); 
      return; 
    }

    if (password.length < 6) { 
      alert("Password must be at least 6 characters"); 
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (phone.length !== 10) { 
      alert("Phone must be 10 digits");
      return; 
    }

    if (Number(age) < 18) {
      alert("Age must be 18 or above"); 
      return;
    }

   
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
        
          firstName,
          lastName,
          email: emailValue,
          password,
          phone,
          age
        })
      });

      const data = await response.json();
      console.log("Server Response:", data);

    } catch (error) {
      console.log("Error:", error);
      alert("Server error");
      return;
    }

   
    setSubmittedData({
      firstName,
      lastName,
      email: emailValue,
      phone,
      age
    });

    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setSubmittedData(null);
  };

  return (
    <div>
      <h2>Registration Form</h2>

      {!showPopup && (
        <table>
          <tbody>
            <tr>
              <td>First Name</td>
              <td>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </td>
            </tr>

            <tr>
              <td>Last Name</td>
              <td>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </td>
            </tr>

            <tr>
              <td>Email</td>
              <td>
                <input type="email" ref={emailRef} />
              </td>
            </tr>

            <tr>
              <td>Password</td>
              <td>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </td>
            </tr>

            <tr>
              <td>Confirm Password</td>
              <td>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </td>
            </tr>

            <tr>
              <td>Phone</td>
              <td>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </td>
            </tr>

            <tr>
              <td>Age</td>
              <td>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </td>
            </tr>

            <tr>
              <td colSpan="2" align="center">
                <input type="button" value="Submit" onClick={handleSubmit} />
              </td>
            </tr>
          </tbody>
        </table>
      )}

      {showPopup && submittedData && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3>Submitted Details</h3>
            <p><strong>First Name:</strong> {submittedData.firstName}</p>
            <p><strong>Last Name:</strong> {submittedData.lastName}</p>
            <p><strong>Email:</strong> {submittedData.email}</p>
            <p><strong>Phone:</strong> {submittedData.phone}</p>
            <p><strong>Age:</strong> {submittedData.age}</p>
            <button onClick={closePopup}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Contact;
