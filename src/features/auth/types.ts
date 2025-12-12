export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponseData = {
  userId: number;
};

export type RegisterRequest = {
  email: string;
  password: string;
  nickname: string;
};

export type RegisterResponseData = {
  userId: number;
};