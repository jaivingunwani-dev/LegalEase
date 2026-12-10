import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import authReducer from "../redux/authSlice.js";
import ProtectedRoute from "../components/common/ProtectedRoute.jsx";

function renderProtectedRoute(isLoggedIn) {
  const store = configureStore({
    reducer: {
      auth: authReducer,
    },
    preloadedState: {
      auth: {
        isLoggedIn,
        user: isLoggedIn
          ? {
              name: "Test User",
              email: "test@example.com",
              role: "client",
            }
          : null,
        userRole: isLoggedIn ? "client" : null,
      },
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter
        initialEntries={["/dashboard"]}
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Routes>
          <Route
            path="/login"
            element={<h1>Login Page</h1>}
          />

          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={<h1>Dashboard Page</h1>}
            />
          </Route>
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("Protected Route Tests", () => {
  test("Unauthenticated user is redirected to login", () => {
    renderProtectedRoute(false);

    expect(
      screen.getByText("Login Page")
    ).toBeInTheDocument();

    expect(
      screen.queryByText("Dashboard Page")
    ).not.toBeInTheDocument();
  });

  test("Authenticated user can access protected dashboard", () => {
    renderProtectedRoute(true);

    expect(
      screen.getByText("Dashboard Page")
    ).toBeInTheDocument();

    expect(
      screen.queryByText("Login Page")
    ).not.toBeInTheDocument();
  });
});