// Proxy of the development server (`ng serve`): the French site forwards /en/ to the English one.
// A dev server builds a single locale, so loading this file starts a second one for the English
// site (port 4201) and waits until it answers. Waiting also matters because both servers share
// Vite's dependency cache: started together, they rebuild it under each other's feet.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { setTimeout as delay } from 'node:timers/promises';

const ENGLISH = 'http://localhost:4201';
const answers = () =>
  fetch(`${ENGLISH}/en/`).then(
    (response) => response.ok,
    () => false,
  );

// An English server left running by a previous `ng serve` is reused.
if (!(await answers())) {
  const ng = createRequire(import.meta.url).resolve('@angular/cli/bin/ng.js');
  const server = spawn(process.execPath, [ng, 'serve', '--configuration', 'en', '--port', '4201'], {
    stdio: 'inherit',
  });
  process.on('exit', () => server.kill());
  while (server.exitCode === null && !(await answers())) {
    await delay(500);
  }
}

export default {
  '^/en(/|$)': { target: ENGLISH, ws: true },
};
