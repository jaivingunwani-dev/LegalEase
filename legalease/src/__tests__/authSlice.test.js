import authReducer, {
  loginSuccess,
  logout,
} from "../redux/authSlice.js";

describe("Redux Authentication Tests", () => {
  const user = {
    name: "Test User",
    email: "test@example.com",
    role: "client",
  };

  test("Login successfully updates authentication state", () => {
    const state = authReducer(
      undefined,
      loginSuccess(user)
    );

    expect(state.isLoggedIn).toBe(true);
    expect(state.user).toEqual(user);
    expect(state.userRole).toBe("client");
  });

  test("Logout successfully clears authentication state", () => {
    const loggedInState = {
      user: user,
      isLoggedIn: true,
      userRole: "client",
    };

    const state = authReducer(
      loggedInState,
      logout()
    );

    expect(state.isLoggedIn).toBe(false);
    expect(state.user).toBeNull();
    expect(state.userRole).toBeNull();
  });
});