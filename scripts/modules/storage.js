// Practical 11: Modular JavaScript with localStorage helpers
export function savePlan(plan) {
  const stored = JSON.parse(localStorage.getItem("wellnessPlans") || "[]");
  stored.push(plan);
  localStorage.setItem("wellnessPlans", JSON.stringify(stored));
}

export function listPlans() {
  return JSON.parse(localStorage.getItem("wellnessPlans") || "[]");
}

export function clearPlans() {
  localStorage.removeItem("wellnessPlans");
}

