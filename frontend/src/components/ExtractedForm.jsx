export default function ExtractedForm({ interaction }) {
  function value(field) {
    if (!interaction) return "";

    return field || "";
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold mb-6">Extracted Information</h2>

      <div className="space-y-5">
        <Field label="HCP Name" value={value(interaction?.hcp_name)} />

        <Field
          label="Interaction Type"
          value={value(interaction?.interaction_type)}
        />

        <Field label="Date" value={value(interaction?.date)} />

        <Field label="Time" value={value(interaction?.time)} />

        <Field label="Attendees" value={value(interaction?.attendees)} />

        <Field
          label="Topics Discussed"
          value={interaction?.topics_discussed?.join(", ")}
        />

        <Field
          label="Summary"
          value={value(interaction?.interaction_summary)}
        />

        <Field label="Sentiment" value={value(interaction?.sentiment)} />

        <Field label="Follow Up" value={value(interaction?.follow_up_action)} />
      </div>

      <button className="mt-8 w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 hover:scale-105 transition-all duration-200 cursor-pointer">
        Save Interaction
      </button>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2">{label}</label>

      <input
        disabled
        value={value || ""}
        className="w-full bg-gray-100 border rounded-lg p-3"
      />
    </div>
  );
}
