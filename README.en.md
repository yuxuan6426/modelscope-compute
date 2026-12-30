<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-en-light.svg" />
    <img alt="modelscope-compute — Zero-Dependency ModelScope Free CPU Studio Skill & CLI" src="docs/assets/cover-en-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://yuxuan6426.github.io/modelscope-compute/?lang=en">Interactive Product Site</a> · <a href="SKILL.md">Skill Entry (SKILL.md)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="ASC 2.0 Ecosystem" src="https://img.shields.io/badge/Ecosystem-ASC%202.0%20v2.2-C2410C?style=flat-square" />
  <img alt="Zero Third-Party Deps" src="https://img.shields.io/badge/Python-Stdlib%20Zero--Dep-1E3A5F?style=flat-square" />
  <img alt="Free 2vCPU/8GB" src="https://img.shields.io/badge/Target-Free%202vCPU%2F8GB%20Studio-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **"Automate free ModelScope `2vCPU/8GB` private Studios with pure Python stdlib—zero pip installs, guaranteed `Stopped` cleanup."**
>
> **Free CPU tiers are ideal for baseline experiments and reproducible checks, but clicking through web consoles to spin up, upload, poll logs, and remember to shut down kills momentum—`modelscope-compute` reduces the loop to one portable CLI.**

**`modelscope-compute`** uses zero third-party packages and `MODELSCOPE_API_TOKEN` to probe accounts, launch private Studios, deploy code, stream logs, retrieve results, and shut down cleanly (`Stopped`)—verified at 0 CNY on interpolated Trigram LMs with `Δ=0.0` against local replay. Designed to pair smoothly with **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)**.

## Why Use It? Four Concrete Benefits

| The Pain You Hit Today | How `modelscope-compute` Solves It | What You Gain Immediately |
| :--- | :--- | :--- |
| **1. Repetitive web console Studio clicks** | `studio.py` + `runner.py` automate create, upload, deploy, log polling, and stop over official APIs | **Headless CLI loop**: run remote experiments from any coding agent without opening a browser |
| **2. Dependency bloat just to schedule a job** | Strictly Python 3.10+ standard library—**zero third-party packages** | **Clone and run anywhere**: identical behavior across Windows, macOS, and Linux |
| **3. Unsure whether GPU tiers are available** | Ships offline `test.py` and read-only `gpu_probe.py` before touching cloud quota | **Safe preflight**: verify CLI and credentials before creating any Studio |
| **4. Forgotten running Studios blocking slots** | Stops the Studio immediately after artifact retrieval and verifies `Stopped` | **Clean teardown**: composes cleanly alongside `inkstone-compute` & `moark-compute` |

## AI-Native One-Click Entry (Paste into Any Coding Agent)

```text
Set up and run an offline self-check for modelscope-compute (zero-dependency ModelScope CPU Studio skill).

[Reference Paths]
- Repository: https://github.com/yuxuan6426/modelscope-compute
- Skill Entry: https://github.com/yuxuan6426/modelscope-compute/blob/main/SKILL.md
- Reference Guides: https://github.com/yuxuan6426/modelscope-compute/blob/main/docs/index.md

[Steps]
1. Clone into a permanent local directory (Windows: D:\skills\modelscope-compute; macOS/Linux: ~/skills/modelscope-compute).
2. Read SKILL.md, run offline `python test.py`, and check whether `MODELSCOPE_API_TOKEN` is set (never write tokens to disk).
3. Wait for my approval before creating a private `2vCPU/8GB` Studio; always pull artifacts and confirm `Stopped` after completion.
```

## How It Works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-en-light.svg" />
    <img alt="Private ModelScope Studio Provision, Run, Retrieval, and Auto-Stop Loop" src="docs/assets/workflow-en-light.svg" width="90%" />
  </picture>
</p>

1. **Offline Self-Check & Probe**: Run `test.py` with zero cloud calls and verify `MODELSCOPE_API_TOKEN`.
2. **Private Studio Deploy**: Create a private Studio, upload scripts, and poll logs/outputs automatically.
3. **Verify & Auto-Stop**: Retrieve outputs, verify parity, and confirm final state `Stopped`.

## 3-Minute Quickstart

```bash
git clone https://github.com/yuxuan6426/modelscope-compute.git ~/skills/modelscope-compute
cd ~/skills/modelscope-compute
python test.py
```

## Documentation & Ecosystem

| Path / Repo | Scope |
| :--- | :--- |
| [SKILL.md](SKILL.md) · [docs/index.md](docs/index.md) | Skill contract and auth / CPU-GPU / upload / retrieval guides |
| [studio.py](studio.py) · [runner.py](runner.py) · [server.py](server.py) | Zero-dependency Studio lifecycle scripts |
| [gpu_probe.py](gpu_probe.py) · [sample.py](sample.py) · [test.py](test.py) | Hardware probe, minimal example & offline self-check |
| **Companion Suite** | [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) · [inkstone-compute](https://github.com/yuxuan6426/inkstone-compute) · [moark-compute](https://github.com/yuxuan6426/moark-compute) |
| **ASC 2.0 Ecosystem** | [ShengSheng · Eve of RSI (v2.2)](https://github.com/yuxuan6426/eve-of-rsi) |

## License

Released under the **[MIT License](LICENSE)**.
