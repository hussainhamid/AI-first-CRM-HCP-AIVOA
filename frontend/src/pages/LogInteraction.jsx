import AIInput from "../components/AIInput";
import ExtractedForm from "../components/ExtractedForm";
import { useState } from "react";

export default function LogInteraction() {
  const [interaction, setInteraction] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8">Log Interaction</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AIInput setInteraction={setInteraction} />

        <ExtractedForm interaction={interaction} />
      </div>
    </div>
  );
}
