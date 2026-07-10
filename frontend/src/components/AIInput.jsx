import { useState } from "react";
import { logInteraction } from "../api/interactionApi";

export default function AIInput({ setInteraction }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState("");

  async function generateInteraction() {
    if (!text.trim()) return;

    setLoading(true);

    try {
      setStep("Understanding conversation...");
      await new Promise((resolve) => setTimeout(resolve, 600));

      setStep("Identifying HCP...");
      await new Promise((resolve) => setTimeout(resolve, 500));

      setStep("Extracting attendees...");
      await new Promise((resolve) => setTimeout(resolve, 500));

      setStep("Finding products and topics...");
      await new Promise((resolve) => setTimeout(resolve, 500));

      setStep("Creating structured summary...");

      const data = await logInteraction(text);

      setInteraction(data.interaction);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setStep("");
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold mb-6">AI Assistant</h2>

      <textarea
        rows={15}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Describe your meeting with the doctor..."
        className="w-full border rounded-lg p-4 resize-none"
      />

      <button
        onClick={generateInteraction}
        disabled={loading}
        className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition cursor-pointer disabled:opacity-70 hover:bg-blue-700 hover:scale-105 transition-all duration-200 cursor-pointer"
      >
        {loading ? step : "Generate Interaction"}
      </button>
    </div>
  );
}
