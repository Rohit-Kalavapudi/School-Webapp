import { setup, assign, fromPromise } from 'xstate';
import type { HomeContext, HomeEvent } from './types';
import { apiService } from '../../../services/api';

export const homeMachine = setup({
    types: {
        context: {} as HomeContext,
        events: {} as HomeEvent,
    },
    actors: {
        fetchData: fromPromise(async () => {
            const announcements = await apiService.fetchAnnouncements();
            return { announcements: announcements.map((a: any) => a.title) };
        }),
    }
}).createMachine({
    id: 'home',
    initial: 'loading',
    context: {
        schoolName: 'Aurora Academy',
        announcements: [],
    },
    states: {
        loading: {
            invoke: {
                src: 'fetchData',
                onDone: {
                    target: 'idle',
                    actions: assign({
                        announcements: ({ event }) => event.output.announcements
                    })
                },
                onError: 'idle'
            }
        },
        idle: {
            on: {
                REFRESH: 'loading',
            },
        }
    },
});
