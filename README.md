# Mascotball

Street basketball played by people in mascot costumes. Solo, two players on one keyboard, or online against real people (1v1, 2v2, 3v3).

- **Three.js** draws the game in the browser.
- **Node.js + Express** serve it.
- **Socket.IO** runs the online rooms. The server referees every match, so players cannot fake a score.

## Run it on your computer

Needs Node.js 18 or newer.

```
npm install
npm start
```

Open http://localhost:3000. Friends on the same Wi-Fi can join at `http://YOUR-COMPUTER-IP:3000`.

## Put it on the internet

Use any host that runs a Node.js server and supports WebSockets. Static hosts cannot run the online mode.

1. Put this folder in a GitHub repository.
2. Create a web service from it on your host. Build command `npm install`, start command `npm start`. `render.yaml` sets this up for Render, and `Dockerfile` works on hosts that take containers.
3. Share the address the host gives you.

Run one copy of the server. Rooms live in its memory, so a restart ends the games in progress and a second copy would not share rooms.

## Playing online

- **Find a game** puts you with anyone else looking for the same size. It starts 10 seconds after a second person joins, or 3 seconds after it fills.
- **Make a private room** gives you a 4-letter code to send to friends.
- Computer players fill empty spots, and take over if someone disconnects.
- Everyone plays at level 3 online so it stays fair.

## Change things

| File | What it holds |
| --- | --- |
| `src/roster.js` | Mascot names, stats, powers, rarity |
| `src/logic.js` | All the rules. The browser and the server share it |
| `src/costumes.js` | How each costume looks |
| `src/person.js` | The human body, jerseys and movement |
| `src/park.js` | Court, trees, hoops, crowd, crates |
| `src/main.js` | Screens, controls, online client |
| `server.js` | Rooms and online matches |

After changing anything in `src`, run `npm run build`, then restart the server. `npm test` plays real online matches against the server (about 4 minutes).
