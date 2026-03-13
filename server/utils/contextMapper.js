function getProfileValue(profile, keys, fallback = null) {
  for (const key of keys) {
    const value = profile?.[key];
    if (value !== undefined && value !== null && value !== "") {
      return value;
    }
  }

  return fallback;
}

function toStringArray(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => typeof item === "string" && item.trim());
}

function buildChatbotContext(user, sessionId) {
  const profile = user?.profile || {};

  return {
    userId: String(user?._id || ""),
    email: user?.email || null,
    sessionId: sessionId || null,
    currentStage: getProfileValue(profile, ["currentStage"]),
    dueDate: getProfileValue(profile, ["dueDate"]),
    babyBirthday: getProfileValue(profile, ["babyBirthday"]),
    age: getProfileValue(profile, ["age"]),
    symptoms: toStringArray(
      getProfileValue(profile, ["selectedSymptoms", "symptoms"], []),
    ),
    interests: toStringArray(
      getProfileValue(profile, ["selectedInterests", "interests"], []),
    ),
  };
}

module.exports = {
  buildChatbotContext,
};
