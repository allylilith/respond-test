import { useEffect, useState } from 'react';
import { Button } from '../components';

/**
 * Tiny hash router: #/improved-step, #/second-screen.
 * Hash routes survive a refresh on GitHub Pages (no server rewrites needed).
 */
const routes: Record<string, { label: string; render: () => React.ReactNode }> = {
  '/improved-step': { label: 'Task 2 · Improved step', render: () => <p>Coming soon.</p> },
  '/second-screen': { label: 'Task 3 · Second screen', render: () => <p>Coming soon.</p> },
};

function useHashRoute() {
  const read = () => window.location.hash.replace(/^#/, '') || '/';
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export function App() {
  const route = useHashRoute();
  const match = routes[route];
  if (match) return <>{match.render()}</>;

  return (
    <main style={{ padding: 'var(--space-8)' }}>
      <h1>respond.io onboarding prototype</h1>
      <nav style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
        {Object.entries(routes).map(([path, { label }]) => (
          <Button key={path} variant="secondary" onClick={() => (window.location.hash = path)}>
            {label}
          </Button>
        ))}
      </nav>
    </main>
  );
}
