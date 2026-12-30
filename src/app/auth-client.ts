import { createAuthClient } from "better-auth/client";

export const authClient = createAuthClient({
  baseURL: "https://auth-devboard.antenehrocha.xyz",
});
