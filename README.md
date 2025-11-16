# LLM Inference Control Panel

An interactive web application for experimenting with LLM inference parameters. Observe how temperature, top-p, persona, and reasoning style affect model outputs through side-by-side comparison.

## Features

- **Parameter Control**: Adjust temperature, top-p, persona, and reasoning style via dropdown menus
- **Side-by-Side Comparison**: Run 3 simultaneous experiments comparing different parameter variations
- **Real-time Results**: See how different configurations affect the same prompt in real-time

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure API Key**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Add your OpenAI API key to `.env`:
     ```
     VITE_OPENAI_API_KEY=your_openai_api_key_here
     ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## Usage

1. Enter a prompt in the text input field
2. Select desired parameters from the dropdowns:
   - **Temperature**: Controls randomness (0 = deterministic, 2.0 = very creative)
   - **Top-p**: Nucleus sampling threshold
   - **Persona**: System prompt style (Neutral, Friendly, Formal, Critical, Engineer)
   - **Reasoning Style**: Chain-of-thought options (None, Short-thought, Full CoT)
3. Click "Run Experiment" to execute 3 simultaneous API calls:
   - One with your selected temperature (other params default)
   - One with your selected persona (other params default)
   - One with your selected reasoning style (other params default)
4. Compare the three results side-by-side

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── ControlPanel.tsx    # Main control panel UI
│   │   └── ResultBox.tsx        # Individual result display
│   ├── api/
│   │   └── openai.ts           # OpenAI API integration
│   ├── types.ts                 # TypeScript type definitions
│   ├── styles/
│   │   └── App.css             # Styling
│   ├── App.tsx                  # Main app component
│   └── main.tsx                 # React entry point
├── .env.example                 # Environment variables template
└── package.json
```

## Technologies

- React 18
- TypeScript
- Vite
- OpenAI API

