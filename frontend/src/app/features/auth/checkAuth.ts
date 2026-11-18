export const checkAuth = async (): Promise<boolean> => {
  try {
    const response = await fetch("/api/auth/me", {
      credentials: "include",
    });

    return response.ok;
  } catch (error) {
    console.error("Authentication check failed:", error);
    return false;
  }
};
