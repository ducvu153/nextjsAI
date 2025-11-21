import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name?: string | null;
      roles?: string[];
      permissions?: string[];
      roleDetails?: Array<{
        id: string;
        name: string;
        displayName: string;
      }>;
    };
  }

  interface User {
    id: string;
    email: string;
    name?: string | null;
    roles?: string[];
    permissions?: string[];
    roleDetails?: Array<{
      id: string;
      name: string;
      displayName: string;
    }>;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    roles?: string[];
    permissions?: string[];
    roleDetails?: Array<{
      id: string;
      name: string;
      displayName: string;
    }>;
  }
}

