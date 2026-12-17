import type { SessionUser } from "@/api/auth";
import type { SessionState } from "@/stores/session";

export type ConfirmedSession = SessionState & { user: SessionUser };
