import api from "./api";

export const getInteractions = async () => {
  const response = await api.get("/ai/interactions");
  return response.data;
};

export const logInteraction = async (interaction) => {
  const response = await api.post("/ai/log-interaction", {
    interaction,
  });

  return response.data;
};

export const generateFollowup = async (interaction_summary) => {
  const response = await api.post("/ai/generate-followup", {
    interaction_summary,
  });

  return response.data;
};

export const recommendProduct = async (interaction_summary) => {
  const response = await api.post("/ai/recommend-product", {
    interaction_summary,
  });

  return response.data;
};

export async function editInteraction(interaction_id, instruction) {
  const response = await api.put(
    "/ai/edit-interaction",

    {
      interaction_id,

      instruction,
    },
  );

  return response.data;
}

export async function getInteractionInsights(interaction_summary) {
  const response = await api.post("/ai/interaction-insights", {
    interaction_summary,
  });

  return response.data;
}
