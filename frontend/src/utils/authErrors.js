// Turn the backend's auth messages into ones that say what to do next.
export const friendlyAuthError = (message) => {
  if (!message) return null;
  if (/invalid credentials/i.test(message)) {
    return { text: "That email and password don't match an account. Check both and try again." };
  }
  if (/already exist/i.test(message)) {
    return { text: "There's already an account with this email.", action: "login" };
  }
  if (/network|reach/i.test(message)) {
    return { text: "The store couldn't be reached. Check your connection and try again." };
  }
  return { text: message };
};

export const EMAIL_PATTERN = /.+@.+\..+/; // same rule as the User model
export const PASSWORD_MIN = 6; // same rule as the User model
