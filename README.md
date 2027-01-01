# HyperSeven Studio MCP: songs an AI agent writes as notes, and you can still edit

**[English](#english) | [한국어](#한국어)**

![HyperSeven Studio playing a song, with its tracks, the chord pads and the spectrum](images/studio.png)

## English

An MCP server, a skill and a command line that let AI agents such as Claude Code and Codex write music **as notes on instruments**. You open the same song in the app and move a note, swap an instrument or change the mix. The agent reads what you changed and goes on from there.

- 98 instruments, 27 of them recorded from real ones: pianos, a 1977 electric piano, a pipe organ, basses, a double bass, guitars, strings, a cello, horns, a muted trumpet, a tenor saxophone, a flute, a low voice on "ah", vibraphone, thumb piano, drum kits and hand percussion.
- A six-band EQ, tape and a guitar amplifier on every track. One number takes the amplifier from light breakup to full distortion.
- The agent cannot hear the song, so it measures it: loudness, balance, the level of every track, and what stands out.
- It shows what it changed, note by note, and it stops before writing over bars you edited after its last read.
- Saves a WAV, one WAV for every track, or MIDI. Reads MIDI files too.
- Everything runs on your computer. The tool needs no account and opens no network connection.

The server is inside [HyperSeven Studio](https://hypersevenlabs.com/en/studio?s=gh), our music production app for macOS 15 or later. The command line and the server also run on Linux (x86-64 and arm64) without the app window. This repository holds a small launcher, a Claude Code plugin and a skill. The app itself is at [dongyoun/hyperseven-studio](https://github.com/dongyoun/hyperseven-studio).

### Give it to your agent

Paste this into an agent that can run commands on your computer:

```text
Read https://hypersevenlabs.com/studio/agents.md
and write a slow 84 BPM song for late at night: electric piano, bass and drums, 16 bars.
I want to be able to move the notes afterwards. Ask me before you install anything.
```

### Connect it

**Claude Code plugin**, with the skill. It needs Node.js 18 or later:

```bash
claude plugin marketplace add dongyoun/hyperseven-studio-mcp
claude plugin install hyperseven-studio@hyperseven-studio
```

**Straight to the app**, on a Mac:

```bash
claude mcp add hyperseven-studio -- "/Applications/HyperSeven Studio.app/Contents/Helpers/hsstudio" mcp
codex mcp add hyperseven-studio -- "/Applications/HyperSeven Studio.app/Contents/Helpers/hsstudio" mcp
```

**Claude Desktop**: download `hyperseven-studio-mcp.mcpb` from [Releases](https://github.com/dongyoun/hyperseven-studio-mcp/releases/latest) and open it.

**Other MCP clients**:

```json
{ "mcpServers": { "hyperseven-studio": {
  "command": "/Applications/HyperSeven Studio.app/Contents/Helpers/hsstudio", "args": ["mcp"] } } }
```

On Linux, use the path of `hsstudio` in the folder you unpacked. **Skill only**: `npx skills add dongyoun/hyperseven-studio-mcp`

### What happened when we tried it

On 27 December 2026 we connected version 0.18 to a new Claude Code session and sent the request above, without the last sentence. It read the guide, chose the sounds, wrote the song, measured it, changed it, measured again and made one last small change. After 36 seconds there was a song folder and a WAV file.

### What it does not do

- It does not sing words, and it does not turn one sentence into a finished recording. The agent writes the notes.
- It does not open project files of other music programs. MIDI goes in and out.
- The app where you edit is for macOS only. There is no Windows version.
- The app is large: the download is about 1.3 GB for macOS and 0.7 GB for Linux.
- The measurements find a buried bass or a flat mix. They do not say whether the song is good. That part is yours.

## 한국어

Claude Code, Codex 같은 AI 에이전트가 음악을 **악기의 음표로** 쓰게 하는 MCP 서버와 스킬, 명령줄입니다. 같은 곡을 앱에서 열어 음을 옮기고, 악기를 바꾸고, 소리를 다듬을 수 있습니다. 고친 곡을 내보내면 AI가 거기서부터 이어 씁니다.

- 악기 98종이 들어 있고, 그 가운데 27종은 실제 소리를 녹음했습니다.
- 트랙마다 여섯 대역 EQ와 테이프, 기타 앰프가 있습니다. 앰프는 값 하나로 살짝 거친 소리부터 두꺼운 디스토션까지 바꿉니다.
- AI는 소리를 듣지 못하므로 음량, 균형, 트랙마다의 크기를 재고 튀는 곳을 찾습니다.
- 무엇을 바꿨는지 음 하나까지 보여 주고, 사람이 그 사이에 고친 마디는 덮어쓰기 전에 멈춥니다.
- WAV와 트랙별 파일, MIDI로 저장합니다. MIDI 파일을 읽을 수도 있습니다.
- 모두 이 컴퓨터에서 돕니다. 이 도구는 로그인이 필요 없고 인터넷에 연결하지 않습니다.

[하이퍼세븐 스튜디오](https://hypersevenlabs.com/ko/studio?s=gh)는 macOS 15 이상에서 쓰는 음악 제작 앱입니다. 명령줄과 MCP 서버는 리눅스에서도 됩니다.

### AI에게 맡기기

```text
https://hypersevenlabs.com/studio/agents.md 를 읽고
비 오는 날에 어울리는 피아노와 첼로 곡을 3/4박자로 16마디 써 줘.
나중에 음을 고칠 수 있어야 해. 설치가 필요하면 먼저 나한테 물어봐.
```

### 연결하기

```bash
claude plugin marketplace add dongyoun/hyperseven-studio-mcp
claude plugin install hyperseven-studio@hyperseven-studio
```

플러그인에는 Node.js 18 이상이 필요합니다. 앱에 바로 연결하는 방법은 [위](#connect-it)에 있습니다.

### 안 되는 것

- 가사를 부르거나, 한 문장을 완성된 음원으로 바꾸지는 않습니다. AI가 음표를 씁니다.
- 다른 음악 프로그램의 작업 파일은 열지 않습니다. MIDI로 주고받습니다.
- 곡을 고치는 앱은 맥에서만 됩니다. 윈도우용은 없습니다.
- 앱이 큽니다. 맥용은 약 1.3GB, 리눅스용은 약 0.7GB를 받습니다.

## Who makes this

HyperSeven Labs makes the app and this repository. An AI wrote this page, and we ran what it describes with version 2027.0 on macOS.

The files in this repository are under the MIT licence. The app is a separate, closed-source product with its own [terms](https://hypersevenlabs.com/en/terms). The songs you make are yours to release and sell. The sound files of the instruments, loops and example songs may be used in your music, but not taken out and shared as a sound library.

Contact: hypersevenlabs@gmail.com · [Issues](https://github.com/dongyoun/hyperseven-studio-mcp/issues)
