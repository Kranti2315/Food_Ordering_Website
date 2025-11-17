import React, { useState, useEffect } from "react";
import "./FeedbackForm.css";
import Footer from './Footer';


const FeedbackForm = () => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [submittedFeedback, setSubmittedFeedback] = useState([]);
  const [email, setEmail] = useState(null);

  useEffect(() => {
    const storedEmail = localStorage.getItem("emailid");
    if (storedEmail) {
      setEmail(storedEmail);
    }
  }, []);

  const handleRatingChange = (ratingValue) => {
    setRating(ratingValue);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("You must be logged in to submit feedback.");
      return;
    }

    const newFeedback = { rating, feedback, email };

    try {
      const res = await fetch("http://localhost:9000/addfeedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newFeedback),
      });

      if (res.ok) {
        setSubmittedFeedback([...submittedFeedback, newFeedback]);
        setRating(0);
        setFeedback("");
      } else {
        alert("Error submitting feedback.");
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert("Server error while submitting feedback.");
    }
  };
const Block = {
    backgroundColor: '#ffffff',
    height: "auto",
    width: "600px",
    borderRadius: '16px',
    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.2)',
    padding: '30px',
    marginTop: '30px',
    marginBottom:'40px'
  };
  return (
    <div style={{ backgroundColor: "#fef7ec" ,paddingTop:"10px"}}>
      <div className='container' style={Block}>
      <h2 className="title" style={{color:"#5a2a0c"}}>We Value Your Feedback</h2>

      {!email ? (
        <p style={{ color: "red" }}>Please login to submit feedback.</p>
      ) : (
        <form onSubmit={handleSubmit} className="feedback-form">
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`star ${rating >= star ? "selected" : ""}`}
                onClick={() => handleRatingChange(star)}
              >
                ★
              </span>
            ))}
          </div>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Write your feedback..."
            className="feedback-input"
            required
          />
          <button type="submit" className="btn btn-success w-100 mt-3 py-2">Submit Feedback</button>
        </form>
      )}

      <div className="submitted-feedback">
        <h3>Previous Feedback</h3>
        {submittedFeedback.length === 0 ? (
          <p className="no-feedback">No feedback submitted yet.</p>
        ) : (
          <ul>
            {submittedFeedback.map((feedback, index) => (
              <li key={index} className="feedback-item">
                <div><strong>Email:</strong> {feedback.email}</div>
                <div><strong>Rating:</strong> {feedback.rating} Stars</div>
                <div><strong>Comment:</strong> {feedback.feedback}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
      </div>
      <Footer/>
    </div>
  );
};

export default FeedbackForm;
