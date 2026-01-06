import { useState } from "react";
import "./App.css";

const API_URL = "http://localhost:3000/gcm3-backend/submit";

const options = [
  { label: "Very Inaccurate", value: 1 },
  { label: "Moderately Inaccurate", value: 2 },
  { label: "Neither Accurate Nor Inaccurate", value: 3 },
  { label: "Moderately Accurate", value: 4 },
  { label: "Very Accurate", value: 5 },
];

const questions = [
  { id: "Q1", text: "I worry about things." },
  { id: "Q2", text: "I make friends easily." },
  { id: "Q3", text: "I have a vivid imagination." },
];

export default function App() {
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});

  const handleSelect = (qId: string, value: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: value.toString() }));
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });

      if (!res.ok) throw new Error(await res.text());

      alert("Survey submitted successfully!");
      setAnswers({});
    } catch (err) {
      console.error(err);
      alert("Error submitting survey");
    }
  };

  return (
    <div className="container">
      {questions.map((q, i) => (
        <div key={q.id} className="card">
          <p className="question-title">
            {i + 1}. {q.text}
          </p>
          <div className="options">
            {options.map((opt) => (
              <button
                key={opt.value}
                className={`option${
                  answers[q.id] === opt.value.toString() ? " selected" : ""
                }`}
                onClick={() => handleSelect(q.id, opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      ))}

      <button className="submit" onClick={handleSubmit}>
        SUBMIT
      </button>
    </div>
  );
}
