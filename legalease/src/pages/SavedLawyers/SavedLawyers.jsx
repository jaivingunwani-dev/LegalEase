import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { LawyerContext } from "../../context/LawyerContext.jsx";
import LawyerCard from "../LawyerSearch/components/LawyerCard.jsx";
import "./SavedLawyer.css";

function SavedLawyers() {
  const { lawyers, loading, error } = useContext(LawyerContext);
  const [savedIds, setSavedIds] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("savedLawyers") || "[]"
      );

      setSavedIds(
        Array.isArray(saved)
          ? saved.map((item) =>
            typeof item === "object" ? item.id : item
          )
          : []
      );
    } catch {
      setSavedIds([]);
    }
  }, []);

  const savedLawyers = lawyers.filter((lawyer) =>
    savedIds.some((id) => String(id) === String(lawyer.id))
  );

  function removeSavedLawyer(lawyerId) {
    const updatedIds = savedIds.filter(
      (id) => String(id) !== String(lawyerId)
    );

    setSavedIds(updatedIds);
    localStorage.setItem("savedLawyers", JSON.stringify(updatedIds));
  }

  if (loading) return <p>Loading saved lawyers...</p>;
  if (error) return <p>Could not load lawyers: {error}</p>;

  return (
    <div className="section saved-lawyers-page">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Your Collection</p>
          <h2>Saved Lawyers</h2>
          <p>Lawyers you have saved for later.</p>
        </div>

        {savedLawyers.length === 0 ? (
          <div className="saved-lawyers-empty">
            <h3>No saved lawyers yet</h3>
            <p>
              Browse lawyers and save the profiles you want to revisit.
            </p>
            <Link to="/search" className="lawyer-view-link">
              Find Lawyers →
            </Link>
          </div>
        ) : (
          <div className="lawyer-grid">
            {savedLawyers.map((lawyer) => (
              <div className="saved-lawyer-item" key={lawyer.id}>
                <LawyerCard
                  lawyer={lawyer}
                  showSaveButton={false}
                />
                <button
                  className="remove-saved-btn"
                  onClick={() => removeSavedLawyer(lawyer.id)}
                >
                  Remove from Saved
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SavedLawyers;