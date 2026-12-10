import {
  getSavedLawyers,
  isLawyerSaved,
  toggleSavedLawyer,
} from "../utils/savedLawyers.js";

describe("Saved Lawyers Tests", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("Lawyer can be saved, persisted and removed", () => {
    const lawyerId = "101";

    // Initially no lawyers are saved
    expect(getSavedLawyers()).toEqual([]);
    expect(isLawyerSaved(lawyerId)).toBe(false);

    // Save lawyer
    expect(toggleSavedLawyer(lawyerId)).toBe(true);
    expect(isLawyerSaved(lawyerId)).toBe(true);

    // Verify localStorage persistence
    expect(
      JSON.parse(localStorage.getItem("savedLawyers"))
    ).toEqual([lawyerId]);

    // Remove lawyer
    expect(toggleSavedLawyer(lawyerId)).toBe(false);
    expect(isLawyerSaved(lawyerId)).toBe(false);
    expect(getSavedLawyers()).toEqual([]);
  });
});