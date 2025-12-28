import { setup, assign } from 'xstate';
import type { StudentPortalContext, StudentPortalEvent } from './types';

export const studentPortalMachine = setup({
    types: {
        context: {} as StudentPortalContext,
        events: {} as StudentPortalEvent,
    },
    actions: {
        enrollCourse: assign({
            courses: ({ context, event }) => {
                if (event.type === 'ENROLL') {
                    return [...context.courses, event.courseName];
                }
                return context.courses;
            }
        }),
    },
}).createMachine({
    id: 'studentPortal',
    initial: 'idle',
    context: {
        studentName: 'Jane Doe',
        courses: ['Mathematics', 'Physics'],
    },
    states: {
        idle: {
            on: {
                ENROLL: {
                    target: 'idle',
                    actions: 'enrollCourse'
                },
            },
        },
    },
});
