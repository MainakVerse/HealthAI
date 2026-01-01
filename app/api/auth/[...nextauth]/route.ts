import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  pages: {
    signIn: '/auth/signin', // Optional: Custom error pages
  },
  callbacks: {
    async session({ session, token }) {
      // Pass the user ID to the client session
      if (session?.user) {
        // session.user.id = token.sub; // Uncomment if extending types
      }
      return session
    }
  }
})

export { handler as GET, handler as POST }