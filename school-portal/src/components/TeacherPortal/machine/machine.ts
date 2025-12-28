import { setup, assign } from 'xstate';
import type { TeacherPortalContext, TeacherPortalEvent } from './types';

export const teacherPortalMachine = setup({
    types: {
        context: {} as TeacherPortalContext,
        events: {} as TeacherPortalEvent,
    },
    actions: {
        addFile: assign({
            files: ({ context, event }) => {
                if (event.type === 'UPLOAD_FILE') {
                    return [...context.files, event.fileName];
                }
                return context.files;
            }
        }),
    },
}).createMachine({
    id: 'teacherPortal',
    initial: 'idle',
    context: {
        teacherName: 'Mr. Smith',
        files: ['Syllabus.pdf', 'Worksheet_1.docx'],
    },
    states: {
        idle: {
            on: {
                UPLOAD_FILE: {
                    target: 'idle',
                    actions: 'addFile'
                },
            },
        },
    },
});
