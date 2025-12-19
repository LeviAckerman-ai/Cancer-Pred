type user = {
  userName: string;
};

type tokens = {
  refresh: string;
  access: string;
};

export type authStore = {
  User: user | null;
  Tokens: tokens | null;
  setUserDetails: ({ userName }: user) => void;
  setTokens: ({ access, refresh }: tokens) => void;
  logout: () => void;
};
