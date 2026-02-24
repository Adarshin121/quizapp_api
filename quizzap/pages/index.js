import { useState } from "react"

export default function Home() {
  const [topic, setTopic] = useState("")
  const [difficulty, setDifficulty] = useState("easy")
  const [numQuestions, setNumQuestions] = useState(5)
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    if (!topic) {
      alert("Please enter a topic")
      return
    }

    setLoading(true)

    try {
      const response = await fetch("http://localhost:8000/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          topic: topic,
          difficulty: difficulty,
          num_questions: numQuestions
        })
      })

      const data = await response.json()
      setQuestions(data.questions)

    } catch (error) {
      console.error(error)
      alert("Error generating questions")
    }

    setLoading(false)
  }

  const handleDelete = (index) => {
    const updated = questions.filter((_, i) => i !== index)
    setQuestions(updated)
  }

  return (
    <div style={{ padding: "40px", maxWidth: "700px", margin: "auto" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        AI Question Generator
      </h1>

      <input
        type="text"
        placeholder="Enter Topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
      />

      <select
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
      >
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>

      <input
        type="number"
        value={numQuestions}
        onChange={(e) => setNumQuestions(Number(e.target.value))}
        style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
      />

      <button
        onClick={handleGenerate}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#0070f3",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        {loading ? "Generating..." : "Generate Questions"}
      </button>

      <div style={{ marginTop: "30px" }}>
        {questions.map((q, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "12px",
              marginBottom: "10px",
              display: "flex",
              justifyContent: "space-between"
            }}
          >
            <span>{q}</span>
            <button
              onClick={() => handleDelete(index)}
              style={{ color: "red", border: "none", background: "none" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}