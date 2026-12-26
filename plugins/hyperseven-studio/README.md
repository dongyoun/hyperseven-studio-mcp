# HyperSeven Studio plugin

This plugin connects Claude to HyperSeven Studio, a music production app for macOS. Claude writes a song as notes, measures it and saves audio or MIDI. You open the same song in the app and change any note, sound or level.

## What you need

- HyperSeven Studio on this computer: macOS 15 or later, or the command line on Linux. Get it at https://hypersevenlabs.com/en/studio
- Node.js 18 or later, which starts the connection

## Install

```bash
claude plugin marketplace add dongyoun/hyperseven-studio-mcp
claude plugin install hyperseven-studio@hyperseven-studio
```

## What it runs

`scripts/launch.mjs` looks for the app in its usual folder and starts the MCP server that is built into it. The script downloads nothing and sends nothing. If the app is missing, it says where to get it. The server runs on your computer and reads and writes the songs you ask Claude to work on.

## Try it

- "Write a slow 84 BPM song for late at night: electric piano, bass and drums, 16 bars."
- "비 오는 날에 어울리는 피아노와 첼로 곡을 3/4박자로 16마디 써 줘."
- "Add a bass line to the chorus of first.madi and lay the drums back a little."

## Licence

The files in this plugin are under the MIT licence. The HyperSeven Studio app is a separate product with its own terms. Privacy: https://hypersevenlabs.com/en/privacy
