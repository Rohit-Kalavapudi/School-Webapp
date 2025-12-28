export interface TeacherPortalContext {
    teacherName: string;
    files: string[];
}

export type TeacherPortalEvent =
    | { type: 'UPLOAD_FILE', fileName: string }
    | { type: 'REQUEST_PAYMENT', amount: number, reason: string };
