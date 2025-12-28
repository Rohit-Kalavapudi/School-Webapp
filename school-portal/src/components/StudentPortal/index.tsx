import React from 'react';
import { useMachine } from '@xstate/react';
import { studentPortalMachine } from './machine';

export const StudentPortal: React.FC = () => {
  const [state] = useMachine(studentPortalMachine);

  return (
    <div className="content-section">
      <div className="portal-header">
        <h2>Student Learning Hub</h2>
        <p>Welcome back, {state.context.studentName}. Your academic journey at a glance.</p>
      </div>

      <div className="dashboard-grid">
        <section className="card dashboard-card">
          <h3>My Courses</h3>
          <ul style={{ listStyle: 'none' }}>
            {state.context.courses.map((course, i) => (
              <li key={i} style={{ padding: '12px 0', borderBottom: '1px solid #eee', fontWeight: 500 }}>
                📚 {course}
              </li>
            ))}
          </ul>
        </section>

        <section className="card dashboard-card">
          <h3>Upcoming Assessments</h3>
          <div style={{ padding: '20px', textAlign: 'center', opacity: 0.6 }}>
            <p>No exams scheduled for this week.</p>
          </div>
        </section>
      </div>
    </div>
  );
};
