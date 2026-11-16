import NextAuth from "next-auth";
import { githubProvider } from "@/lib/github";
import { AUTHOR_BY_GITHUB_ID_QUERY } from "@/sanity/lib/queries";
import { client } from "@/sanity/lib/client";
import { writeClient } from "@/sanity/lib/write-client";
import { cache } from "react";

const nextAuth = NextAuth({
  providers: [githubProvider],
  callbacks: {
    async signIn({ user: { name, image }, profile }) {
      if (!profile || typeof profile.id !== "number" || typeof profile.login !== "string") return false;

      try {
        const existingUser = await client.withConfig({ useCdn: false }).fetch(AUTHOR_BY_GITHUB_ID_QUERY, { id: profile.id });
        if (!existingUser) await writeClient.createIfNotExists({
          _id: `github-${profile.id}`,
          _type: "author",
          id: profile.id,
          name,
          username: profile.login,
          image,
          bio: typeof profile.bio === "string" ? profile.bio : "",
        });
        return true;
      } catch {
        console.error("Could not save the GitHub profile to Sanity. Check SANITY_WRITE_TOKEN permissions.");
        return false;
      }
    },
    async jwt({ token, account, profile }) {
      if (account && profile) {
        const user = await client
          .withConfig({ useCdn: false })
          .fetch(AUTHOR_BY_GITHUB_ID_QUERY, {
            id: profile?.id,
          });

        token.id = user?._id;
      }

      return token;
    },
    async session({ session, token }) {
      Object.assign(session, { id: token.id || "" });
      return session;
    },
  },
});

export const { handlers, signIn, signOut } = nextAuth;
export const auth = cache(() => nextAuth.auth());
