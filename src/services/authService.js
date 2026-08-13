const USER_KEY = "data_uangcu_user";

const users = [
  {
    id: 1,
    name: "Admin",
    email: "admin@gmail.com",
    password: "123456",
    role: "admin",
  },
  {
    id: 2,
    name: "User",
    email: "user@gmail.com",
    password: "123456",
    role: "user",
  },
];

export const loginUser = (email, password) => {
  const user = users.find(
    (item) =>
      item.email === email &&
      item.password === password
  );

  if (!user) {
    throw new Error("Email atau password salah.");
  }

  const userData = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  localStorage.setItem(
    USER_KEY,
    JSON.stringify(userData)
  );

  return userData;
};

export const getCurrentUser = () => {
  const user = localStorage.getItem(USER_KEY);

  if (!user) {
    return null;
  }

  try {
    return JSON.parse(user);
  } catch (error) {
    console.error("Gagal membaca data user:", error);
    return null;
  }
};

export const logoutUser = () => {
  localStorage.removeItem(USER_KEY);
};

export const isLoggedIn = () => {
  return getCurrentUser() !== null;
};

export const isAdmin = () => {
  const user = getCurrentUser();

  return user?.role === "admin";
};