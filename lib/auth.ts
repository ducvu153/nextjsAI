import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "./prisma";
import bcrypt from "bcryptjs";
import { getUserRolesAndPermissions } from "./permissions";
import { logger } from "./logger";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        logger.debug("🔐 Attempting login", { email: credentials?.email });

        if (!credentials?.email || !credentials?.password) {
          logger.warn("❌ Missing credentials");
          return null;
        }

        try {
          const user = await prisma.user.findUnique({
            where: {
              email: credentials.email,
            },
          });

          if (!user) {
            logger.warn("❌ User not found", { email: credentials.email });
            return null;
          }

          if (!user.password) {
            logger.warn("❌ User has no password", { email: credentials.email });
            return null;
          }

          if (!user.isActive) {
            logger.warn("❌ User is not active", { email: credentials.email });
            return null;
          }

          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!isPasswordValid) {
            logger.warn("❌ Invalid password", { email: credentials.email });
            return null;
          }

          logger.info("✅ Password validated", { email: credentials.email });

          // Lấy roles và permissions
          try {
            const { roles, permissions, roleDetails } = await getUserRolesAndPermissions(user.id);

            logger.info("✅ Login successful", {
              email: credentials.email,
              userId: user.id,
              roles: roles.length,
              permissions: permissions.length,
            });

            return {
              id: user.id,
              email: user.email,
              name: user.name,
              roles,
              permissions,
              roleDetails,
            };
          } catch (error) {
            logger.error("❌ Error getting roles/permissions", error);
            // Nếu lỗi khi lấy roles/permissions, vẫn cho đăng nhập nhưng không có roles
            logger.warn("⚠️ Login without roles/permissions", { email: credentials.email });
            return {
              id: user.id,
              email: user.email,
              name: user.name,
              roles: [],
              permissions: [],
              roleDetails: [],
            };
          }
        } catch (error) {
          logger.error("❌ Error in authorize function", error);
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/signin",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.roles = (user as any).roles || [];
        token.permissions = (user as any).permissions || [];
        token.roleDetails = (user as any).roleDetails || [];
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        (session.user as any).roles = token.roles || [];
        (session.user as any).permissions = token.permissions || [];
        (session.user as any).roleDetails = token.roleDetails || [];
      }
      return session;
    },
  },
};
