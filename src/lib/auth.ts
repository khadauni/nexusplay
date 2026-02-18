import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

export const {
  handlers,
  auth,
  signIn,
  signOut,
} = NextAuth({
  providers: [
    Credentials({
      name: 'Admin Login',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const username = credentials?.username as string;
        const password = credentials?.password as string;

        if (
          username === process.env.ADMIN_USERNAME &&
          password === process.env.ADMIN_PASSWORD
        ) {
          return {
            id: '1',
            name: 'Admin',
            email: 'admin@nexusplay.com',
            role: 'admin',
          };
        }
        return null;
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours
  },
  pages: {
    signIn: '/admin/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role;
      }
      return session;
    },
    async authorized({ auth, request }) {
      const isAdmin = auth?.user?.role === 'admin';
      const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');
      const isAdminLogin = request.nextUrl.pathname === '/admin/login';
      const isAdminApi = request.nextUrl.pathname.startsWith('/api/admin');

      // Allow admin login page for everyone
      if (isAdminLogin) {
        if (isAdmin) {
          return Response.redirect(new URL('/admin', request.nextUrl));
        }
        return true;
      }

      // Protect admin routes and API
      if (isAdminRoute || isAdminApi) {
        if (!isAdmin) {
          return Response.redirect(new URL('/admin/login', request.nextUrl));
        }
        return true;
      }

      // Allow all other routes
      return true;
    },
  },
  trustHost: true,
});
