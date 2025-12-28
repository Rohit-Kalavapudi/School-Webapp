export interface HomeContext {
    schoolName: string;
    announcements: string[];
}

export type HomeEvent =
    | { type: 'REFRESH' }
    | { type: 'CHATBOT_QUERY', query: string };
