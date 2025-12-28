import React from 'react';
import { useMachine } from '@xstate/react';
import { adminPortalMachine } from './machine';

export const AdminPortal: React.FC = () => {
    const [state, send] = useMachine(adminPortalMachine);

    return (
        <div className="content-section">
            <div className="portal-header">
                <h2>Administrator Control</h2>
                <p>System monitoring and administrative actions.</p>
            </div>

            <div className="card">
                <h3>System Logs</h3>
                <ul style={{
                    background: '#1a1a1a',
                    color: '#00ff00',
                    padding: '20px',
                    borderRadius: '8px',
                    fontFamily: 'monospace',
                    height: '300px',
                    overflowY: 'auto',
                    listStyle: 'none'
                }}>
                    {state.context.logs.map((log, i) => (
                        <li key={i} style={{ marginBottom: '8px', opacity: 0.9 }}>{log}</li>
                    ))}
                </ul>
                <div style={{ marginTop: '20px' }}>
                    <button className="primary-btn" onClick={() => send({ type: 'LOG_ACTION', action: 'Manual health check performed' })}>
                        Run Diagnostics
                    </button>
                </div>
            </div>
        </div>
    );
};
