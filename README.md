# modelscope-compute

[English](README.en.md) · [产品与用法](https://yuxuan6426.github.io/modelscope-compute/) · [技能入口](SKILL.md) · [配套主仓](https://github.com/yuxuan6426/wish-llm-train)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-zh-dark.svg">
  <img src="docs/assets/cover-zh-light.svg" width="100%" alt="modelscope-compute · 魔搭免费 CPU 创空间无浏览器调度技能">
</picture>

## 用纯 Python 标准库调度魔搭免费 CPU 创空间

魔搭社区为注册用户提供免费的 `2vCPU / 8GB` CPU 创空间，但手动在网页端创建空间、传脚本、盯日志、再点停止很耗时间。`modelscope-compute` 把整条创空间生命周期收敛为一个零第三方依赖的 Python CLI 与 AI Agent 技能：只需配置 `MODELSCOPE_API_TOKEN`，就能自动建私有空间、提交脚本、回收带 SHA-256 的数值结果并停机。

**查看交互演示与完整案例**：访问 [独立产品页](https://yuxuan6426.github.io/modelscope-compute/) 了解命令与故障保护机制；想看它与书生·端砚、模力方舟串联跑完 8 次隔离训练，请前往 [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) 与 [实战文章](https://letters.yuxuan.wiki/posts/wish-mode-llm-train-three-clouds/)。

<details><summary>展开一句话 AI Agent 接入提示词与本机命令</summary>

> 请把 `https://github.com/yuxuan6426/modelscope-compute.git` 克隆到我的固定目录（Windows 用 `D:\skills\modelscope-compute`，macOS/Linux 用 `~/skills/modelscope-compute`），阅读 `SKILL.md` 后先运行 `python test.py` 与 `python studio.py me` 检查 `MODELSCOPE_API_TOKEN` 是否就绪；若缺少 Token 请停下指导我配置，切勿把密钥写入仓库文件。

```bash
git clone https://github.com/yuxuan6426/modelscope-compute.git ~/skills/modelscope-compute
cd ~/skills/modelscope-compute
python test.py
python studio.py me
```

</details>

## 运行机制

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-zh-dark.svg">
  <img src="docs/assets/workflow-zh-light.svg" width="100%" alt="魔搭私有免费 CPU 创空间无浏览器调度闭环">
</picture>

1. **只读身份与额度探测**：读取环境变量 `MODELSCOPE_API_TOKEN`，确认当前账号与可用硬件档位。
2. **私有创空间提交**：自动创建私有空间、上传脚本与数据并触发部署，避免手工点网页按钮。
3. **日志回收与自动停机**：拉取运行日志和结果 JSON 并做 SHA-256 核验，完成后自动调用 `stop` 释放实例。

## 核心文件与配套生态

- **studio.py / runner.py / server.py** · 创空间核心调度脚本  
  零第三方依赖，覆盖账号核验、私有空间创建、上传部署、日志轮询、结果回收与自动停机。
- **gpu_probe.py / sample.py / test.py** · 硬件探测与离线自检  
  无需消耗云端额度即可先做本机自检，也可探测账号是否具备受权 GPU 额度。
- **docs/** · [接口与操作手册](docs/index.md)  
  按步骤拆分的鉴权、生命周期、CPU/GPU 与回收文档。
- **同系列配套仓库** · [wish-llm-train](https://github.com/yuxuan6426/wish-llm-train) · [inkstone-compute](https://github.com/yuxuan6426/inkstone-compute) · [moark-compute](https://github.com/yuxuan6426/moark-compute)  
  三套算力技能共同组成三平台一句话训练与微调闭环。

- **ASC 2.0 技能细胞生态** · [生生 · Eve of RSI](https://github.com/yuxuan6426/eve-of-rsi)  
  可按 ASC 2.0 协议封装为独立隔离细胞并与 `inkstone-compute` / `moark-compute` 同源编排。

## 许可协议

基于 [MIT License](LICENSE) 开源。
