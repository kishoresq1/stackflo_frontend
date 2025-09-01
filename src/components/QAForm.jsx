import { useState } from "react";
import { askQuestion } from "../api";

export default function QAForm() {
  const [companyId, setCompanyId] = useState("");
  const [question, setQuestion] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResults([]);
    setOpenIndex(null);

    try {
      // Send both company_id and question to backend
      const res = await askQuestion({
        company_id: companyId,
        question: question,
      });

      // Expecting QAResponse object from backend
      setResults([res.data]);
    } catch (err) {
      setResults([
        { question: "Error", answer: "" + err.message, sources: [] },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const toggleSource = (resultIndex, sourceIndex) => {
    const key = `${resultIndex}-${sourceIndex}`;
    setOpenIndex(openIndex === key ? null : key);
  };

  return (
    <div>
      <h2>Vendor Q&A</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Company ID"
          value={companyId}
          onChange={(e) => setCompanyId(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Enter your question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Ask Question"}
        </button>
      </form>

      {results.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          {results.map((item, resIndex) => (
            <div
              key={resIndex}
              style={{
                border: "1px solid #ccc",
                padding: "12px",
                marginBottom: "16px",
                borderRadius: "8px",
              }}
            >
              <p>
                <b>Q:</b> {item.question}
              </p>
              <p>
                <b>Answer:</b> {item.answer || "No relevant information found."}
              </p>

              {item.sources?.length > 0 && (
                <div>
                  <h4>Sources</h4>
                  <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                    {item.sources.map((src, srcIndex) => {
                      const key = `${resIndex}-${srcIndex}`;
                      return (
                        <li key={srcIndex} style={{ marginBottom: "10px" }}>
                          <div
                            onClick={() => toggleSource(resIndex, srcIndex)}
                            style={{
                              cursor: "pointer",
                              background: "#d45a5aff",
                              padding: "8px",
                              borderRadius: "6px",
                              fontWeight: "bold",
                            }}
                          >
                            {src.filename} (Chunk {src.chunk_index})
                            <span style={{ float: "right" }}>
                              {openIndex === key ? "▲" : "▼"}
                            </span>
                          </div>

                          {openIndex === key && (
                            <pre
                              style={{
                                background: "#1e1e1e",
                                color: "#ffffff",
                                padding: "12px",
                                borderRadius: "8px",
                                whiteSpace: "pre-wrap",
                                fontSize: "14px",
                                lineHeight: "1.5",
                                overflowX: "auto",
                                marginTop: "4px",
                              }}
                            >
                              {src.text}
                            </pre>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
