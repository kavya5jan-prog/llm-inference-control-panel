import { useState } from 'react';
import { Temperature, TopP, Persona, ReasoningStyle, ExperimentConfig, APIResponse } from '../types';
import { callOpenAI } from '../api/openai';
import { ResultBox } from './ResultBox';

const TEMPERATURE_OPTIONS: Temperature[] = [0, 0.2, 0.5, 0.7, 1.0, 1.5, 2.0];
const TOP_P_OPTIONS: TopP[] = [0.2, 0.5, 0.7, 1.0];
const PERSONA_OPTIONS: Persona[] = ['Neutral', 'Friendly', 'Formal', 'Critical', 'Engineer'];
const REASONING_OPTIONS: ReasoningStyle[] = ['None', 'Short-thought', 'Full CoT'];

const DEFAULT_CONFIG: ExperimentConfig = {
  temperature: 0.7,
  topP: 0.7,
  persona: 'Neutral',
  reasoningStyle: 'None'
};

export function ControlPanel() {
  const [prompt, setPrompt] = useState('');

  // Section A state
  const [sectionAConfig, setSectionAConfig] = useState<ExperimentConfig>({ ...DEFAULT_CONFIG });
  const [sectionAResult, setSectionAResult] = useState<{ response: APIResponse; loading: boolean }>({
    response: { content: '' },
    loading: false
  });

  // Section B state
  const [sectionBConfig, setSectionBConfig] = useState<ExperimentConfig>({ ...DEFAULT_CONFIG });
  const [sectionBResult, setSectionBResult] = useState<{ response: APIResponse; loading: boolean }>({
    response: { content: '' },
    loading: false
  });

  const handleRunSectionA = async () => {
    if (!prompt.trim()) {
      alert('Please enter a prompt');
      return;
    }

    setSectionAResult({ response: { content: '' }, loading: true });

    try {
      const content = await callOpenAI({
        prompt,
        temperature: sectionAConfig.temperature,
        topP: sectionAConfig.topP,
        persona: sectionAConfig.persona,
        reasoningStyle: sectionAConfig.reasoningStyle
      });
      setSectionAResult({ response: { content }, loading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
      setSectionAResult({ response: { content: '', error: errorMessage }, loading: false });
    }
  };

  const handleRunSectionB = async () => {
    if (!prompt.trim()) {
      alert('Please enter a prompt');
      return;
    }

    setSectionBResult({ response: { content: '' }, loading: true });

    try {
      const content = await callOpenAI({
        prompt,
        temperature: sectionBConfig.temperature,
        topP: sectionBConfig.topP,
        persona: sectionBConfig.persona,
        reasoningStyle: sectionBConfig.reasoningStyle
      });
      setSectionBResult({ response: { content }, loading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
      setSectionBResult({ response: { content: '', error: errorMessage }, loading: false });
    }
  };

  const updateSectionAConfig = (field: keyof ExperimentConfig, value: Temperature | TopP | Persona | ReasoningStyle) => {
    setSectionAConfig(prev => ({ ...prev, [field]: value }));
  };

  const updateSectionBConfig = (field: keyof ExperimentConfig, value: Temperature | TopP | Persona | ReasoningStyle) => {
    setSectionBConfig(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="control-panel">
      <div className="shared-prompt">
        <div className="input-group">
          <label htmlFor="prompt">Enter prompt</label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            rows={3}
          />
        </div>
      </div>

      <div className="sections-container">
        {/* Section A */}
        <div className="section">
          <div className="section-header">
            <h2>Section A</h2>
          </div>
          
          <div className="section-controls">
            <div className="parameter-group">
              <div className="parameter">
                <label htmlFor="sectionA-temperature">Temperature</label>
                <select
                  id="sectionA-temperature"
                  value={sectionAConfig.temperature}
                  onChange={(e) => updateSectionAConfig('temperature', Number(e.target.value) as Temperature)}
                >
                  {TEMPERATURE_OPTIONS.map((temp) => (
                    <option key={temp} value={temp}>
                      {temp}
                    </option>
                  ))}
                </select>
              </div>

              <div className="parameter">
                <label htmlFor="sectionA-topP">Top-p</label>
                <select
                  id="sectionA-topP"
                  value={sectionAConfig.topP}
                  onChange={(e) => updateSectionAConfig('topP', Number(e.target.value) as TopP)}
                >
                  {TOP_P_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="parameter">
                <label htmlFor="sectionA-persona">Persona</label>
                <select
                  id="sectionA-persona"
                  value={sectionAConfig.persona}
                  onChange={(e) => updateSectionAConfig('persona', e.target.value as Persona)}
                >
                  {PERSONA_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="parameter">
                <label htmlFor="sectionA-reasoning">Reasoning Style</label>
                <select
                  id="sectionA-reasoning"
                  value={sectionAConfig.reasoningStyle}
                  onChange={(e) => updateSectionAConfig('reasoningStyle', e.target.value as ReasoningStyle)}
                >
                  {REASONING_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button className="run-button section-button" onClick={handleRunSectionA}>
              Run Section A
            </button>
          </div>

          <ResultBox
            sectionLabel="A"
            config={sectionAConfig}
            response={sectionAResult.response}
            loading={sectionAResult.loading}
          />
        </div>

        {/* Section B */}
        <div className="section">
          <div className="section-header">
            <h2>Section B</h2>
          </div>
          
          <div className="section-controls">
            <div className="parameter-group">
              <div className="parameter">
                <label htmlFor="sectionB-temperature">Temperature</label>
                <select
                  id="sectionB-temperature"
                  value={sectionBConfig.temperature}
                  onChange={(e) => updateSectionBConfig('temperature', Number(e.target.value) as Temperature)}
                >
                  {TEMPERATURE_OPTIONS.map((temp) => (
                    <option key={temp} value={temp}>
                      {temp}
                    </option>
                  ))}
                </select>
              </div>

              <div className="parameter">
                <label htmlFor="sectionB-topP">Top-p</label>
                <select
                  id="sectionB-topP"
                  value={sectionBConfig.topP}
                  onChange={(e) => updateSectionBConfig('topP', Number(e.target.value) as TopP)}
                >
                  {TOP_P_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="parameter">
                <label htmlFor="sectionB-persona">Persona</label>
                <select
                  id="sectionB-persona"
                  value={sectionBConfig.persona}
                  onChange={(e) => updateSectionBConfig('persona', e.target.value as Persona)}
                >
                  {PERSONA_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="parameter">
                <label htmlFor="sectionB-reasoning">Reasoning Style</label>
                <select
                  id="sectionB-reasoning"
                  value={sectionBConfig.reasoningStyle}
                  onChange={(e) => updateSectionBConfig('reasoningStyle', e.target.value as ReasoningStyle)}
                >
                  {REASONING_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button className="run-button section-button" onClick={handleRunSectionB}>
              Run Section B
            </button>
          </div>

          <ResultBox
            sectionLabel="B"
            config={sectionBConfig}
            response={sectionBResult.response}
            loading={sectionBResult.loading}
          />
        </div>
      </div>
    </div>
  );
}
