import { homeMachine } from '../../Home/machine';
import { teacherPortalMachine } from '../../TeacherPortal/machine';
import { studentPortalMachine } from '../../StudentPortal/machine';
import { adminPortalMachine } from '../../AdminPortal/machine';

export const actors = {
    homeActor: homeMachine,
    teacherActor: teacherPortalMachine,
    studentActor: studentPortalMachine,
    adminActor: adminPortalMachine,
};
