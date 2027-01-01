---
name: writing-songs
description: Writes and changes music as notes with HyperSeven Studio on macOS or Linux, using its MCP tools or the hsstudio command line. Covers songs, beats, loops, chord progressions, bass lines, drum patterns, MIDI import and export, WAV files and .madi songs. Useful when the person wants to move notes, swap instruments or change the mix afterwards. Not for sung vocals or turning one sentence into a finished recording.
---

# Writing songs with HyperSeven Studio

You write notes, and 98 instruments play them. 27 of those are recorded from real ones. The person can open the same song in the app and change every note, sound and level.

## Before you start

- With the MCP tools, call `studio_guide` once. On the command line, run `hsstudio guide`. It is one page with the notation and every operation.
- If the only tool is `installation_status`, the app is not on this computer. Tell the person what it says. The download is large, so ask before you install anything.
- On a Mac the command line is `/Applications/HyperSeven Studio.app/Contents/Helpers/hsstudio`. On Linux it is `~/.local/opt/hyperseven-studio-tool/hsstudio`.

## Steps

1. Choose 3 to 8 sounds with `studio_sounds`. The ones marked RECORDED come from real instruments.
2. Write the tempo, the key, the tracks and one section of 4 or 8 bars with `studio_write`.
3. Measure it with `studio_listen` and fix what it names.
4. Copy and vary the section into a form. Bring one element in or out every four or eight bars.
5. Measure again, then save a WAV, separate tracks or MIDI with `studio_export`.
6. Give the person the `.madi` folder as well as the audio. On a Mac, `studio_open` shows the song in the app. Ask before you open a window.

To change a song, read it first with `studio_read`. `studio_changes` lists what your last write changed. A write stops when the person edited those bars after your last read: read them again and keep the person's version unless they ask you to replace it. When the person has edited it in the app, ask them to export the project folder and go on from that folder.

## Tell the person

- Which sounds you chose and where each section starts.
- That you measured the song and did not hear it. Ask what to change.
- That the songs are theirs to release and sell. The sound files of the app may not be taken out and shared as a sound library.

Do not copy a living artist's melody or lyrics. Describe the feeling and write your own.
