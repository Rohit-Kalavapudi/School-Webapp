import React from 'react';
import { useMachine } from '@xstate/react';
import { schoolPlatformMachine } from './machine';
import { Home } from '../Home';
import { TeacherPortal } from '../TeacherPortal';
import { StudentPortal } from '../StudentPortal';
import { AdminPortal } from '../AdminPortal';
import logo from '../../assets/logo.png';

export const SchoolPlatform: React.FC = () => {
    const [state, send] = useMachine(schoolPlatformMachine);

    return (
        <div className="school-platform">
            <nav className="nav-bar">
                <div className="nav-brand" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src={logo} alt="Logo" style={{ height: '40px' }} />
                    <span>Aurora Academy</span>
                </div>
                <div className="nav-links">
                    <button
                        className={`nav-link ${state.matches('home') ? 'active' : ''}`}
                        onClick={() => send({ type: 'NAVIGATE.HOME' })}
                    >
                        Home
                    </button>
                    <button
                        className={`nav-link ${state.matches('teacherPortal') ? 'active' : ''}`}
                        onClick={() => send({ type: 'NAVIGATE.TEACHER' })}
                    >
                        Teacher Portal
                    </button>
                    <button
                        className={`nav-link ${state.matches('studentPortal') ? 'active' : ''}`}
                        onClick={() => send({ type: 'NAVIGATE.STUDENT' })}
                    >
                        Student Portal
                    </button>
                    <button
                        className={`nav-link ${state.matches('adminPortal') ? 'active' : ''}`}
                        onClick={() => send({ type: 'NAVIGATE.ADMIN' })}
                    >
                        Admin Portal
                    </button>
                </div>
            </nav>

            <main className="main-content">
                {state.matches('home') && <Home />}
                {state.matches('teacherPortal') && <TeacherPortal />}
                {state.matches('studentPortal') && <StudentPortal />}
                {state.matches('adminPortal') && <AdminPortal />}
            </main>
        </div>
    );
};
