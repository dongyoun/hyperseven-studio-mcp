"""Takes the Linux install commands, the example and the write commands out of the guide."""
import re, sys
from pathlib import Path

blocks = re.findall(r"```(bash|json)\n(.*?)```", Path(sys.argv[1]).read_text(encoding="utf-8"), re.S)
pick = lambda kind, word: next(b for k, b in blocks if k == kind and word in b)
Path("install.sh").write_text("set -e\n" + pick("bash", "sha256sum"))
Path("ops.json").write_text(pick("json", '"op":"song"'))
write = pick("bash", '" write first.madi')
Path("write.sh").write_text("set -e\n" + pick("bash", '" guide') + "\n".join(l for l in write.splitlines() if '" open ' not in l) + "\n")
