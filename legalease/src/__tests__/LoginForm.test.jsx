import { render, screen, fireEvent } from "@testing-library/react";

import LoginForm from "../pages/Login/components/LoginForm.jsx";

describe("Login Form Tests", () => {
  test("Login form rejects empty inputs and displays validation errors", () => {
    const handleSubmit = jest.fn();

    render(
      <LoginForm
        onSubmit={handleSubmit}
        loading={false}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Sign In" })
    );

    expect(
      screen.getByText("Please enter your email address.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Please enter your password.")
    ).toBeInTheDocument();

    expect(handleSubmit).not.toHaveBeenCalled();
  });
});