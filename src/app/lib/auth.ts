

const ADMIN_PASSWORD = "admin123";
const ADMIN_KEY = "isAdmin";

export const loginAdmin = (password: string): boolean => {
  if (password === ADMIN_PASSWORD) {
    localStorage.setItem(ADMIN_KEY, "true");
    return true;
  }
  return false;
};

export const isAdminLoggedIn = (): boolean => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(ADMIN_KEY) === "true";
};

export const logoutAdmin = () => {
  localStorage.removeItem(ADMIN_KEY);
};
