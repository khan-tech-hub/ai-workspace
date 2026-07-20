import { appConfig } from '@ai-workspace/config';
import { platformInfo } from '@ai-workspace/shared';
import { Panel } from '@ai-workspace/ui';

export default function HomePage() {
  return (
    <main
      style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '960px', margin: '0 auto' }}
    >
      <h1>AI Workspace Platform</h1>
      <p>Monorepo foundation for web, API, and AI services is now in place.</p>

      <div style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>
        <Panel title="Platform Status">
          <p>
            <strong>Name:</strong> {platformInfo.name}
          </p>
          <p>
            <strong>Version:</strong> {platformInfo.version}
          </p>
          <p>
            <strong>Status:</strong> {platformInfo.status}
          </p>
        </Panel>

        <Panel title="Shared Configuration">
          <p>
            <strong>API Base URL:</strong> {appConfig.apiBaseUrl}
          </p>
          <p>
            <strong>AI Service URL:</strong> {appConfig.aiServiceUrl}
          </p>
        </Panel>
      </div>
    </main>
  );
}
