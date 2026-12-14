# AI Datasheet: frontend

Angular 18 interface for the AI Datasheet backend, an interactive datasheet for a two-stage op-amp.

## Features
- Sliders for corner, Vdd, temperature and `wd`
- 17 predicted parameters with readable units
- Plot any parameter against Vdd, temperature or `wd`
- Chat panel showing tool calls, plots and approval buttons

## Run
Requires Node 20 and the backend running on port 5000.

    npm install
    npx ng serve

Open http://localhost:4200.

To run the UI and backend together with Docker, see the backend README.

## Build
    npx ng build

The build fetches Google Fonts, so it needs internet access. Output: `dist/pvt_interface/browser`.

## Layout
    src/app/form.service.ts   API calls
    src/app/form/             sliders and result cards
    src/app/plot/             sweep chart
    src/app/chat.component.*  chat panel

## Limitations
- The backend address is fixed to `http://127.0.0.1:5000` in `form.service.ts`, so this setup is for local use.
- Slider limits are written in `form.component.html`; keep them in step with the backend ranges.
- No browser tests yet.
