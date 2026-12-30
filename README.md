<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-zh-light.svg" />
    <img alt="modelscope-compute — 魔搭免费 CPU 创空间零依赖调度技能" src="docs/assets/cover-zh-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://yuxuan6426.github.io/modelscope-compute/">在线产品页</a> · <a href="SKILL.md">技能入口 (SKILL.md)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="ASC 2.0 Ecosystem" src="https://img.shields.io/badge/Ecosystem-ASC%202.0%20v2.2-C2410C?style=flat-square" />
  <img alt="Zero Third-Party Deps" src="https://img.shields.io/badge/Python-Stdlib%20Zero--Dep-1E3A5F?style=flat-square" />
  <img alt="Free 2vCPU/8GB" src="https://img.shields.io/badge/Target-Free%202vCPU%2F8GB%20Studio-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **「纯 Python 标准库无浏览器调度魔搭免费 `2vCPU/8GB` 私有创空间，0 元跑通任务并自动停机。」**
>
> **魔搭的免费 CPU 创空间非常适合零成本跑基线实验与离线校验，但手动开网页、建空间、传代码、刷日志再记着关停，琐碎到让人宁可把算力闲置。**

**`modelscope-compute`** 零第三方依赖，仅凭 `MODELSCOPE_API_TOKEN` 即可全自动完成「账号探测 → 创建私有创空间 → 上传代码部署 → 轮询日志与结果回收 → 自动停机确认 `Stopped`」，实测 0 元跑通插值 Trigram LM（云端与本机误差 `0.0`），可与 **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** 无缝配合编排。

## 为什么要用它？你能直接获得的 4 个好处

| 你正在被折磨的问题 | `modelscope-compute` 怎么解决 | 用了之后带来的实际好处 |
| :--- | :--- | :--- |
| **1. 每次实验都要手动点魔搭网页开/关空间** | `studio.py` + `runner.py` 走官方接口全自动建私有空间、部署、拉结果并停机 | **零浏览器交互**：一句话把远程实验变成标准 CLI 闭环 |
| **2. Python 依赖地狱，装个调度器还得配虚拟环境** | 全部调度逻辑严格仅用 Python 3.10+ 标准库，**零 `pip install`** | **克隆即跑、跨平台零摩擦**：Windows / macOS / Linux 行为一致 |
| **3. 不确定账号有没有受权 GPU 额度** | 内置 `gpu_probe.py` 与离线 `test.py` 自检，先只读探测再决定是否启动 | **先测后用、零误消费**：离线自检不触碰任何云端配额 |
| **4. 跑完忘记停空间占满并发额度** | 产物回收后自动调用停机并校验终态为 `Stopped` | **干净释资源**：与 `inkstone-compute`、`moark-compute` 同源串联三云实训 |

## AI-Native 一键接入（复制给任意 Coding Agent）

```text
请帮我接入并离线自检 modelscope-compute（魔搭免费 CPU 创空间零依赖调度技能）。

【参考来源】
- 仓库主页：https://github.com/yuxuan6426/modelscope-compute
- 技能入口：https://github.com/yuxuan6426/modelscope-compute/blob/main/SKILL.md
- 操作手册：https://github.com/yuxuan6426/modelscope-compute/blob/main/docs/index.md

【执行步骤】
1. 克隆仓库到固定永久目录（Windows 推荐 D:\skills\modelscope-compute，macOS/Linux 推荐 ~/skills/modelscope-compute）。
2. 阅读 SKILL.md，先运行离线自检 `python test.py`，再只读检查环境变量 `MODELSCOPE_API_TOKEN` 是否就绪（严禁将 Token 写入任何文件）。
3. 获我明确授权后，再创建私有 `2vCPU/8GB` 创空间运行任务、拉回结果并确认终态 `Stopped`。
```

## 它是怎么运转的？（零依赖私有创空间闭环）

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-zh-light.svg" />
    <img alt="魔搭私有创空间创建、上传运行、结果回收与自动停机闭环" src="docs/assets/workflow-zh-light.svg" width="90%" />
  </picture>
</p>

1. **离线自检与账号探测**：零依赖跑通 `test.py` 并核验 `MODELSCOPE_API_TOKEN` 及可用算力档位。
2. **私有空间自动部署**：创建私有创空间、上传业务脚本并流式轮询日志与产物。
3. **回收与自动停机**：拉回结果并核对一致性，确认远端空间回到 `Stopped`。

## 3 分钟亲自上手

```bash
git clone https://github.com/yuxuan6426/modelscope-compute.git ~/skills/modelscope-compute
cd ~/skills/modelscope-compute
python test.py
```

## 文档导航与生态联动

| 路径 / 仓库 | 说明 |
| :--- | :--- |
| [SKILL.md](SKILL.md) · [docs/index.md](docs/index.md) | 技能触发规范、鉴权、CPU/GPU 档位、上传与回收手册 |
| [studio.py](studio.py) · [runner.py](runner.py) · [server.py](server.py) | 零依赖私有创空间核心调度脚本 |
| [gpu_probe.py](gpu_probe.py) · [sample.py](sample.py) · [test.py](test.py) | 硬件探测、最小样例与离线自检 |
| **同系列三云算力仓库** | [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) · [inkstone-compute](https://github.com/yuxuan6426/inkstone-compute) · [moark-compute](https://github.com/yuxuan6426/moark-compute) |
| **ASC 2.0 技能细胞生态** | [生生 · Eve of RSI (v2.2)](https://github.com/yuxuan6426/eve-of-rsi)（支持封装为独立隔离细胞与同源编排） |

## 开源协议

基于 **[MIT License](LICENSE)** 开源。
