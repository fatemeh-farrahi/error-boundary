import React from 'react';
import { ErrorBoundary } from './errorBoundary';
import { BuggyComponent } from './components/BuggyComponent';
import { EventErrorButton } from './components/EventErrorButton';
import { AsyncErrorButton } from './components/AsyncErrorButton';

export default function App() {
  return (
    <div style={{ padding: 32 }}>
      <h1>React Error Boundary Demo</h1>

       <ErrorBoundary fallback={<div>Oops! An error occurred.............</div>}>
            <BuggyComponent/>
            </ErrorBoundary>

      <div style={{ marginTop: 20 }}>
        <EventErrorButton />
      </div>

      <div style={{ marginTop: 20 }}>
        <AsyncErrorButton />
      </div>


    </div>
  );
}
