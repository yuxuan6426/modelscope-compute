# modelscope-compute

[中文](README.md) · [Product & Guide](https://yuxuan6426.github.io/modelscope-compute/?lang=en) · [Skill Entry](SKILL.md) · [Main Toolchain](https://github.com/yuxuan6426/wish-llm-train)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-en-dark.svg">
  <img src="docs/assets/cover-en-light.svg" width="100%" alt="modelscope-compute · ModelScope Free CPU Skill">
</picture>

## Automate ModelScope Free CPU Studios Using Pure Python Stdlib

ModelScope offers free `2vCPU / 8GB` CPU Studios, but clicking through browser forms to create a Studio, upload scripts, tail logs, and stop instances breaks automation. `modelscope-compute` provides a zero-dependency Python CLI and AI Agent skill driven solely by `MODELSCOPE_API_TOKEN`—creating private Studios, collecting SHA-256-verified outputs, and stopping cleanly when finished.

**Explore live docs and full pipeline**: visit the [product page](https://yuxuan6426.github.io/modelscope-compute/?lang=en) for interactive command guides, or see this skill orchestrated alongside InkStone and Moark in [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train).

<details><summary>Expand one-sentence AI Agent prompt and local commands</summary>

> Clone `https://github.com/yuxuan6426/modelscope-compute.git` into a permanent local directory (`D:\skills\modelscope-compute` on Windows or `~/skills/modelscope-compute` on macOS/Linux). Read `SKILL.md`, run `python test.py`, and run `python studio.py me` to check `MODELSCOPE_API_TOKEN`. Stop and guide me if the token is unset—never write credentials to disk.

```bash
git clone https://github.com/yuxuan6426/modelscope-compute.git ~/skills/modelscope-compute
cd ~/skills/modelscope-compute
python test.py
python studio.py me
```

</details>

## Operating Loop

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-en-dark.svg">
  <img src="docs/assets/workflow-en-light.svg" width="100%" alt="Browser-Free Private CPU Studio Execution and Cleanup Loop">
</picture>

1. **Identity & hardware probe**: Reads `MODELSCOPE_API_TOKEN` from the environment to confirm user identity and available free CPU hardware.
2. **Private Studio deployment**: Uploads script and payload into a private Studio and triggers execution via API.
3. **Result collection & stop**: Streams logs, verifies output SHA-256, and stops the Studio so no idle instance remains.

## Files & Ecosystem

- **studio.py / runner.py / server.py** · Core Studio Automation  
  Pure Python standard library covering account probe, private Studio creation, upload, deploy, log polling, and stop.
- **gpu_probe.py / sample.py / test.py** · Local Self-Check & Probes  
  Verify CLI behavior offline before touching any cloud quota.
- **docs/** · [API & Lifecycle Guides](docs/index.md)  
  Focused markdown references for auth, CPU/GPU tiers, uploads, and result collection.
- **Companion Repositories** · [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) · [inkstone-compute](https://github.com/yuxuan6426/inkstone-compute) · [moark-compute](https://github.com/yuxuan6426/moark-compute)  
  Part of the three-cloud single-prompt LLM training suite.

- **ASC 2.0 Skill Cell Ecosystem** · [ShengSheng · Eve of RSI](https://github.com/yuxuan6426/eve-of-rsi)  
  Designed to pair with the ASC 2.0 standalone cell runtime alongside `inkstone-compute` and `moark-compute`.

## License

Released under the [MIT License](LICENSE).
