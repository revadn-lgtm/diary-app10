import type { Diary, User } from "./api";

export type RootState = {
  auth: {
    ready: boolean;
    token: string | null;
    user: User | null;
  };
  diary: {
    entries: Diary[];
    busy: boolean;
    error: string;
    requestId: string;
  };
};
