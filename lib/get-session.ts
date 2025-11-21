import { getServerSession as nextAuthGetServerSession } from "next-auth";
import { authOptions } from "./auth";

/**
 * Wrapper cho getServerSession với error handling
 */
export async function getServerSession() {
  try {
    return await nextAuthGetServerSession(authOptions);
  } catch (error) {
    console.error("Error getting server session:", error);
    return null;
  }
}

