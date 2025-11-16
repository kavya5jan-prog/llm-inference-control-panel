import { ExperimentConfig, APIResponse } from '../types';

interface ResultBoxProps {
  sectionLabel: string;
  config: ExperimentConfig;
  response: APIResponse;
  loading: boolean;
}

export function ResultBox({ sectionLabel, config, response, loading }: ResultBoxProps) {
  return (
    <div className="result-box">
      <div className="result-header">
        <h3>Section {sectionLabel}</h3>
        <div className="result-config">
          <span className="config-badge">Temp: {config.temperature}</span>
          <span className="config-badge">Top-p: {config.topP}</span>
          <span className="config-badge">Persona: {config.persona}</span>
          <span className="config-badge">Reasoning: {config.reasoningStyle}</span>
        </div>
      </div>
      <div className="result-content">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : response.error ? (
          <div className="error">Error: {response.error}</div>
        ) : (
          <div className="response-text">{response.content}</div>
        )}
      </div>
    </div>
  );
}
