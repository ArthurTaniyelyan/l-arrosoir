import type { Principal } from "@icp-sdk/core/principal";
import type { backendInterface, Result, Result__1, UserRole } from "../backend";

export const mockBackend: backendInterface = {
  _initialize_access_control: async (): Promise<void> => {
    return undefined;
  },
  _internet_identity_sign_in_finish: async (): Promise<Result__1> => {
    return { __kind__: "ok", ok: null };
  },
  _internet_identity_sign_in_start: async (): Promise<Uint8Array> => {
    return new Uint8Array();
  },
  assignCallerUserRole: async (_user: Principal, _role: UserRole): Promise<void> => {
    return undefined;
  },
  execute: async (_qJson: string): Promise<Result> => {
    return { hasMore: false, rows: [] };
  },
  getCallerUserRole: async (): Promise<UserRole> => {
    return "guest" as UserRole;
  },
  isCallerAdmin: async (): Promise<boolean> => {
    return false;
  },
  schema: async (): Promise<string> => {
    return JSON.stringify({ entities: [] });
  },
};
