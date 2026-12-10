import { useState } from "react";

import {
  isLawyerSaved,
  toggleSavedLawyer,
} from "../../utils/savedLawyers.js";

import "./SaveLawyerButton.css";

function SaveLawyerButton({ lawyerId }) {
  const [saved, setSaved] = useState(() =>
    isLawyerSaved(lawyerId)
  );

  function handleSave() {
    setSaved(toggleSavedLawyer(lawyerId));
  }

  return (
    <button
      type="button"
      className={`save-lawyer-button ${saved ? "is-saved" : ""}`}
      onClick={handleSave}
      aria-pressed={saved}
    >
      {saved ? "♥ Saved" : "♡ Save Lawyer"}
    </button>
  );
}

export default SaveLawyerButton;