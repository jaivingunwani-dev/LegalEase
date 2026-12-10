import { useContext } from "react";
import { render, screen } from "@testing-library/react";

import {
  LawyerContext,
  LawyerProvider,
} from "../context/LawyerContext.jsx";

function TestComponent() {
  const { lawyers, loading, error } = useContext(LawyerContext);

  if (loading) {
    return <p>Loading lawyers...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      {lawyers.map((lawyer) => (
        <p key={lawyer.id}>{lawyer.name}</p>
      ))}
    </div>
  );
}

describe("REST API Integration Tests", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  test("Successfully fetches and renders lawyer data", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { id: "1", name: "Amit Sharma" },
        { id: "2", name: "Priya Verma" },
      ],
    });

    render(
      <LawyerProvider>
        <TestComponent />
      </LawyerProvider>
    );

    expect(
      screen.getByText("Loading lawyers...")
    ).toBeInTheDocument();

    expect(
      await screen.findByText("Amit Sharma")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Priya Verma")
    ).toBeInTheDocument();

    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  test("Handles API failure and displays an error message", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    render(
      <LawyerProvider>
        <TestComponent />
      </LawyerProvider>
    );

    expect(
      await screen.findByText("Failed to fetch lawyers")
    ).toBeInTheDocument();

    expect(
      screen.queryByText("Loading lawyers...")
    ).not.toBeInTheDocument();
  });
});
                                                    