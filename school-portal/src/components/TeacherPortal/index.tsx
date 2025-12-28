import React, { useState } from 'react';
import { useMachine } from '@xstate/react';
import { teacherPortalMachine } from './machine';

export const TeacherPortal: React.FC = () => {
    const [state, send] = useMachine(teacherPortalMachine);
    const [newFile, setNewFile] = useState('');

    return (
        <div className="content-section">
            <div className="portal-header">
                <h2>Teacher Dashboard</h2>
                <p>Manage your classroom materials and requests.</p>
            </div>

            <div className="dashboard-grid">
                <section className="card dashboard-card">
                    <h3>Classroom Materials</h3>
                    <ul style={{ listStyle: 'none', marginBottom: '1rem' }}>
                        {state.context.files.map((file, i) => (
                            <li key={i} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>📄 {file}</li>
                        ))}
                    </ul>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <input
                            type="text"
                            className="input-field"
                            value={newFile}
                            onChange={(e) => setNewFile(e.target.value)}
                            placeholder="Material name..."
                            style={{ marginBottom: 0 }}
                        />
                        <button className="primary-btn" onClick={() => {
                            if (newFile) {
                                send({ type: 'UPLOAD_FILE', fileName: newFile });
                                setNewFile('');
                            }
                        }}>
                            Upload
                        </button>
                    </div>
                </section>

                <section className="card dashboard-card">
                    <h3>Financial Requests</h3>
                    <p>Request funds for school events, competitions, or materials.</p>
                    <button className="secondary-btn" onClick={() => alert('Payment request dialog')}>
                        Create New Request
                    </button>
                </section>
            </div>
        </div>
    );
};
