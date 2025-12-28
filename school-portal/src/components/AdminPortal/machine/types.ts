export interface AdminPortalContext {
    adminName: string;
    logs: string[];
}

export type AdminPortalEvent =
    | { type: 'LOG_ACTION', action: string };
