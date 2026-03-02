import "../styles/contact.css";
import React, { useState, useRef } from "react";

function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");

  const [showPopup, setShowPopup] = useState(false);
  const [showDetailsPage, setShowDetailsPage] = useState(false);
  const [statusCode, setStatusCode] = useState(null);
  const [submittedData, setSubmittedData] = useState([]);

  const emailRef = useRef();

  // 🔹 STEP 1: POST when Submit is clicked
  const handleSubmit = async () => {
    const emailValue = emailRef.current.value;

    if (
      !firstName ||
      !lastName ||
      !emailValue ||
      !password ||
      !confirmPassword ||
      !phone ||
      !age
    ) {
      alert("All fields must be filled before submitting.");
      return;
    }

    if (phone && !/^\d{10}$/.test(phone)) {
      alert("Phone number must be exactly 10 digits.");
      return;
    }

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName,
            lastName,
            email: emailValue,
            password,
            phone,
            age,
          }), // ✅ No id passed here
        }
      );

      const data = await response.json(); // ✅ convert to JSON

    console.log("Returned ID:", data.id); // ✅ dummy id (101)

    setStatusCode(data.id);
  
    setShowPopup(true);


    } catch (error) {
      alert("Server error");
    }
  };

  // 🔹 STEP 2: GET all data when OK is clicked
  const handleOk = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "GET",
        }
      );

      const data = await response.json();

      setSubmittedData(data); // store full array

      setShowPopup(false);
      setShowDetailsPage(true);

    } catch (error) {
      alert("Error fetching data");
    }
  };

  const handleBack = () => {
    setShowDetailsPage(false);
  };

  return (
    <div>
      {!showDetailsPage ? (
        <>
          <h2>Registration Form</h2>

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
                    maxLength="10"
                    pattern="\d{10}"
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

          {/* Popup */}
          {showPopup && (
            <div className="popup-overlay">
              <div className="popup-content">
                <h3>POST Successful</h3>
                <p><strong>Status Code:</strong> {statusCode}</p>
                <button onClick={handleOk}>OK</button>
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <h2>GET Response Data</h2>

          {submittedData.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid black",
                margin: "10px",
                padding: "10px",
              }}
            >
              <p><strong>ID:</strong> {item.id}</p>
              <p><strong>Title:</strong> {item.title}</p>
              <p><strong>Body:</strong> {item.body}</p>
            </div>
          ))}

          <button onClick={handleBack}>Back</button>
        </>
      )}
    </div>
  );
}

export default Contact;