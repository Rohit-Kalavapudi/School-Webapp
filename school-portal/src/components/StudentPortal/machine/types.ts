export interface StudentPortalContext {
    studentName: string;
    courses: string[];
}

export type StudentPortalEvent =
    | { type: 'ENROLL', courseName: string };
