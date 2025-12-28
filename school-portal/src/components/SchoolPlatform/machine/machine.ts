import { setup } from 'xstate';
import type { SchoolPlatformContext, SchoolPlatformEvent } from './types';
import { actions } from './actions';
import { guards } from './guards';
import { actors } from './actors';

export const schoolPlatformMachine = setup({
    types: {
        context: {} as SchoolPlatformContext,
        events: {} as SchoolPlatformEvent,
    },
    actions,
    guards,
    actors,
}).createMachine({
    id: 'schoolPlatform',
    initial: 'home',
    context: {
        user: null,
    },
    states: {
        home: {
            invoke: {
                src: 'homeActor',
                id: 'homePage'
            },
            on: {
                'NAVIGATE.TEACHER': 'teacherPortal',
                'NAVIGATE.STUDENT': 'studentPortal',
                'NAVIGATE.ADMIN': 'adminPortal',
            }
        },
        teacherPortal: {
            invoke: {
                src: 'teacherActor',
                id: 'teacherPage'
            },
            on: { 'NAVIGATE.HOME': 'home' }
        },
        studentPortal: {
            invoke: {
                src: 'studentActor',
                id: 'studentPage'
            },
            on: { 'NAVIGATE.HOME': 'home' }
        },
        adminPortal: {
            invoke: {
                src: 'adminActor',
                id: 'adminPage'
            },
            on: { 'NAVIGATE.HOME': 'home' }
        }
    }
});
