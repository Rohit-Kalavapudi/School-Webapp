import { setup, assign } from 'xstate';
import type { AdminPortalContext, AdminPortalEvent } from './types';

export const adminPortalMachine = setup({
    types: {
        context: {} as AdminPortalContext,
        events: {} as AdminPortalEvent,
    },
    actions: {
        logAction: assign({
            logs: ({ context, event }) => {
                if (event.type === 'LOG_ACTION') {
                    return [...context.logs, `${new Date().toLocaleTimeString()}: ${event.action}`];
                }
                return context.logs;
            }
        }),
    },
}).createMachine({
    id: 'adminPortal',
    initial: 'idle',
    context: {
        adminName: 'Super Admin',
        logs: ['System initialized.'],
    },
    states: {
        idle: {
            on: {
                LOG_ACTION: {
                    target: 'idle',
                    actions: 'logAction'
                },
            },
        },
    },
});
