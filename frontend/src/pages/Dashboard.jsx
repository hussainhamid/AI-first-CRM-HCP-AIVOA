import StatCard from "../components/StatCard";
import {
  getInteractions,
  editInteraction,
  getInteractionInsights,
  generateFollowup,
  recommendProduct,
} from "../api/interactionApi";

import { useEffect, useState } from "react";

function truncate(text, length = 30) {
  if (!text) return "-";

  return text.length > length ? text.substring(0, length) + "..." : text;
}

export default function Dashboard() {
  const [interactions, setInteractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInteraction, setSelectedInteraction] = useState(null);
  const [editing, setEditing] = useState(false);
  const [insights, setInsights] = useState(null);

  const [loadingInsights, setLoadingInsights] = useState(false);

  const [instruction, setInstruction] = useState("");

  const [loadingEdit, setLoadingEdit] = useState(false);
  const [followup, setFollowup] = useState(null);
  const [loadingFollowup, setLoadingFollowup] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const [loadingRecommendations, setLoadingRecommendations] = useState(false);

  useEffect(() => {
    loadInteractions();
  }, []);

  async function handleRecommendations() {
    try {
      setLoadingRecommendations(true);
      setRecommendations(null);

      const data = await recommendProduct(
        selectedInteraction.interaction_summary,
      );

      setRecommendations(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingRecommendations(false);
    }
  }

  async function handleFollowup() {
    try {
      setLoadingFollowup(true);
      setFollowup(null);

      const data = await generateFollowup(
        selectedInteraction.interaction_summary,
      );

      setFollowup(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingFollowup(false);
    }
  }

  async function loadInteractions() {
    try {
      setLoading(true);

      const data = await getInteractions();

      setInteractions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleEdit() {
    try {
      setLoadingEdit(true);

      const updated = await editInteraction(
        selectedInteraction.id,

        instruction,
      );

      setSelectedInteraction(updated);

      loadInteractions();

      setInstruction("");

      setEditing(false);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingEdit(false);
    }
  }

  async function handleInsights() {
    try {
      setLoadingInsights(true);

      const data = await getInteractionInsights(
        selectedInteraction.interaction_summary,
      );

      setInsights(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingInsights(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="mt-6 text-gray-600 text-lg">Loading interactions...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-4 gap-6">
        <StatCard
          title="Total Interactions"
          value={interactions.length}
          color="text-blue-600"
        />

        <StatCard
          title="Positive"
          value={interactions.filter((i) => i.sentiment === "positive").length}
          color="text-green-600"
        />

        <StatCard
          title="Neutral"
          value={interactions.filter((i) => i.sentiment === "neutral").length}
          color="text-yellow-500"
        />

        <StatCard
          title="Negative"
          value={interactions.filter((i) => i.sentiment === "negative").length}
          color="text-red-600"
        />
      </div>

      <div className="bg-white rounded-xl shadow mt-10 p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Interactions</h2>

        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4">HCP Name</th>

              <th className="text-left p-4">Type</th>

              <th className="text-left p-4">Topics</th>

              <th className="text-left p-4">Attendees</th>

              <th className="text-left p-4">Sentiment</th>

              <th className="text-left p-4">Date</th>
              <th className="text-left p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {interactions.map((interaction) => (
              <tr
                key={interaction.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-4 font-medium">{interaction.hcp_name}</td>

                <td className="p-4">
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                    {interaction.interaction_type}
                  </span>
                </td>

                <td className="p-4">
                  {truncate(interaction.topics_discussed?.join(", "), 30)}
                </td>

                <td className="p-4">
                  {truncate(interaction.attendees?.join(", "), 30)}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium

${
  interaction.sentiment === "positive"
    ? "bg-green-100 text-green-700"
    : interaction.sentiment === "negative"
      ? "bg-red-100 text-red-700"
      : "bg-yellow-100 text-yellow-700"
}`}
                  >
                    {interaction.sentiment || "-"}
                  </span>
                </td>

                <td className="p-4">{interaction.date || "-"}</td>
                <td className="p-4">
                  <button
                    onClick={() => setSelectedInteraction(interaction)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 hover:scale-105 transition-all duration-200 cursor-pointer"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedInteraction && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl w-[800px] max-h-[90vh] overflow-y-auto p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Interaction Details</h2>

              {editing && (
                <div className="mt-8 border-t pt-6">
                  <h3 className="text-xl font-semibold mb-4">
                    AI Edit Interaction
                  </h3>

                  <textarea
                    rows={4}
                    value={instruction}
                    onChange={(e) => setInstruction(e.target.value)}
                    placeholder="Example:

Change the doctor's name to Dr. Rahul Sharma.

Add that the doctor requested product samples."
                    className="w-full border rounded-lg p-3"
                  />

                  <button
                    onClick={handleEdit}
                    disabled={loadingEdit}
                    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg cursor-pointer"
                  >
                    {loadingEdit ? "Updating..." : "Update Interaction"}
                  </button>
                </div>
              )}

              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setEditing(true)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg cursor-pointer"
                >
                  Edit Interaction
                </button>
                <button
                  onClick={handleInsights}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg cursor-pointer"
                >
                  AI Insights
                </button>

                <button
                  onClick={handleFollowup}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg cursor-pointer"
                >
                  Generate Follow-up
                </button>
                <button
                  onClick={handleRecommendations}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg cursor-pointer"
                >
                  Recommend Products
                </button>
              </div>

              <button
                onClick={() => setSelectedInteraction(null)}
                className="text-3xl"
              >
                ×
              </button>
            </div>

            {loadingFollowup && (
              <div className="mt-6 bg-green-50 border rounded-xl p-6">
                <h2 className="font-bold text-lg">
                  AI is generating a follow-up...
                </h2>

                <p className="mt-3 text-gray-600">
                  Creating a personalized follow-up plan.
                </p>
              </div>
            )}

            {!loadingFollowup && followup && (
              <div className="mt-8 bg-green-50 border rounded-xl p-6 relative">
                <button
                  onClick={() => setFollowup(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-green-200 cursor-pointer"
                >
                  ×
                </button>

                <h2 className="text-xl font-bold mb-5">AI Follow-up</h2>

                <Info label="Suggested Follow-up">{followup.follow_up}</Info>
              </div>
            )}

            {loadingInsights && (
              <div className="mt-8 border rounded-xl p-8 bg-purple-50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>

                  <div>
                    <h2 className="text-xl font-bold">
                      AI is analyzing this interaction...
                    </h2>

                    <p className="text-gray-600 mt-1">
                      Please wait while we generate insights.
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-5">
                  <div>
                    <p className="font-medium">Reading interaction...</p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2 overflow-hidden">
                      <div className="h-full bg-purple-600 animate-pulse w-full"></div>
                    </div>
                  </div>

                  <div>
                    <p className="font-medium">Calculating engagement...</p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2 overflow-hidden">
                      <div className="h-full bg-purple-600 animate-pulse w-full"></div>
                    </div>
                  </div>

                  <div>
                    <p className="font-medium">Finding next best action...</p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2 overflow-hidden">
                      <div className="h-full bg-purple-600 animate-pulse w-full"></div>
                    </div>
                  </div>

                  <div>
                    <p className="font-medium">Finalizing AI insights...</p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2 overflow-hidden">
                      <div className="h-full bg-purple-600 animate-pulse w-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!loadingInsights && insights && (
              <div className="mt-8 border rounded-xl p-6 bg-purple-50 relative">
                <button
                  onClick={() => setInsights(null)}
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-purple-200 transition cursor-pointer text-gray-600 hover:text-black text-xl font-bold"
                >
                  ×
                </button>
                <h2 className="text-xl font-bold mb-5">AI Insights</h2>

                <Info label="Engagement Level">
                  {insights.engagement_level}
                </Info>

                <Info label="Risk Level">{insights.risk_level}</Info>

                <Info label="Next Best Action">
                  {insights.next_best_action}
                </Info>
              </div>
            )}

            {loadingRecommendations && (
              <div className="mt-6 bg-orange-50 border rounded-xl p-6">
                <h2 className="text-lg font-bold">
                  AI is finding suitable products...
                </h2>

                <p className="text-gray-600 mt-2">
                  Analyzing interaction and matching products.
                </p>
              </div>
            )}

            {!loadingRecommendations && recommendations && (
              <div className="mt-8 bg-orange-50 border rounded-xl p-6 relative">
                <button
                  onClick={() => setRecommendations(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-orange-200 cursor-pointer"
                >
                  ×
                </button>

                <h2 className="text-xl font-bold mb-5">
                  AI Product Recommendations
                </h2>
                <div className="space-y-4">
                  {recommendations.recommended_products?.map(
                    (product, index) => (
                      <div
                        key={index}
                        className="bg-white rounded-lg border p-5"
                      >
                        <h3 className="text-lg font-bold text-blue-700">
                          {product.product_name}
                        </h3>

                        <p className="text-gray-600 mt-2">
                          {product.description}
                        </p>

                        <p className="mt-3">
                          <span className="font-semibold">Dosage Form:</span>{" "}
                          {product.dosage_form}
                        </p>

                        <div className="mt-4">
                          <p className="font-semibold mb-2">Key Benefits</p>

                          <ul className="list-disc ml-6 space-y-1">
                            {product.key_benefits?.map((benefit, i) => (
                              <li key={i}>{benefit}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>
            )}

            <Info label="HCP Name">{selectedInteraction.hcp_name}</Info>

            <Info label="Interaction Type">
              {selectedInteraction.interaction_type}
            </Info>

            <Info label="Date">{selectedInteraction.date}</Info>

            <Info label="Time">{selectedInteraction.time}</Info>

            <Info label="Attendees">
              {selectedInteraction.attendees?.join(", ") || "-"}
            </Info>

            <Info label="Topics Discussed">
              {selectedInteraction.topics_discussed?.join(", ") || "-"}
            </Info>

            <Info label="Products">
              {selectedInteraction.products_discussed?.join(", ") || "-"}
            </Info>

            <Info label="Sentiment">{selectedInteraction.sentiment}</Info>

            <Info label="Summary">
              {selectedInteraction.interaction_summary}
            </Info>

            <Info label="Follow-up">
              {selectedInteraction.follow_up_action}
            </Info>
          </div>
        </div>
      )}
    </div>
  );
}

function Info({ label, children }) {
  return (
    <div className="mb-5">
      <h3 className="font-semibold text-gray-600 mb-2">{label}</h3>

      <div className="bg-gray-100 rounded-lg p-4">{children || "-"}</div>
    </div>
  );
}
