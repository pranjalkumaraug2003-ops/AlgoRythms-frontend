// fetch() for routes that need a login.
//
// Sends the saved token, which is how the API knows who is calling. If the API
// answers 401 the login has expired, so the saved session is cleared and the
// user goes back to the login page.
//
// Some calls still send a userId. The API ignores it and uses the token.

export async function authFetch(url, options = {}, { logoutOn401 = true } = {}) {
  const token = localStorage.getItem("token");
  const response = await fetch(url, {
    ...options,
    headers: { ...(options.headers || {}), Authorization: `Bearer ${token}` },
  });

  if (response.status === 401 && logoutOn401) {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    window.location.href = "/login";
  }

  return response;
}
