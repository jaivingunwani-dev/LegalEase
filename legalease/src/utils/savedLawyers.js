const STORAGE_KEY = "savedLawyers";

export function getSavedLawyers() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(saved)
      ? saved
          .filter((item) => item != null)
          .map((item) =>
            typeof item === "object" ? item.id : item
          )
      : [];
  } catch {
    return [];
  }
}

export function isLawyerSaved(lawyerId) {
  return getSavedLawyers().some(
    (id) => String(id) === String(lawyerId)
  );
}

export function toggleSavedLawyer(lawyerId) {
  const saved = getSavedLawyers();

  const exists = saved.some(
    (id) => String(id) === String(lawyerId)
  );

  const updated = exists
    ? saved.filter(
        (id) => String(id) !== String(lawyerId)
      )
    : [...saved, lawyerId];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );

  return !exists;
}