import GitHub from "next-auth/providers/github";

// GitHub includes this RFC 9207 issuer in OAuth authorization responses.
export const githubProvider = GitHub({ issuer: "https://github.com/login/oauth" });
