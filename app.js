(() => {
  const I18N = {
    zh: {
    "brand.title": "modelscope-compute",
    "nav.value": "核心价值",
    "nav.arch": "运行机制",
    "nav.links": "配套资源",
    "nav.prompt": "AI 接入",
    "hero.title": "零第三方依赖、免浏览器调度魔搭免费 CPU 创空间",
    "hero.lead": "告别在网页控制台反复点击创建、上传和停机。只用 Python 标准库与 MODELSCOPE_API_TOKEN，把 2vCPU/8GB 私有创空间变成随时可调用、跑完自动停机的确定性算力节点。",
    "hero.ctaPrimary": "复制 AI 接入指令",
    "hero.ctaSecondary": "查看 GitHub 仓库",
    "arch.title": "核心操作切面",
    "links.title": "配套开源仓库与线上资源",
    "prompt.title": "一句话交给 AI Agent 启动",
    "prompt.body": "请把 https://github.com/yuxuan6426/modelscope-compute.git 克隆到固定目录（Windows 用 D:\\skills\\modelscope-compute，macOS/Linux 用 ~/skills/modelscope-compute），阅读 SKILL.md，运行 python test.py 和 python studio.py me 检查 MODELSCOPE_API_TOKEN 是否就绪；缺 Token 请停下指导我配置环境变量。",
    "prompt.copy": "复制指令",
    "prompt.copied": "已复制",
    "footer.note": "yuxuan6426/modelscope-compute · MIT License · Zero-CDN Swiss Blueprint A2",
    "v1.t": "纯标准库即跑",
    "v1.d": "不装 requests 或 SDK，Windows / macOS / Linux 直接执行 studio.py。",
    "v2.t": "私有空间隔离",
    "v2.d": "脚本与输入上传到账号私有创空间，跑完拉回 JSON 并校验 SHA-256。",
    "v3.t": "自动停机清理",
    "v3.d": "正常结束或异常退出均自动调用 stop，并核验终态为 Stopped。",
    "tab.me": "01 身份与硬件探测",
    "panel.me": "先验证 MODELSCOPE_API_TOKEN 对应账号与免费 CPU 硬件档位，确保零误操作、不意外触碰收费资源。",
    "tab.run": "02 私有作业执行",
    "panel.run": "打包入口脚本与数据，创建私有创空间、部署运行并持续拉取构建与运行日志，直至拿到回执文件。",
    "tab.stop": "03 停机与离线自检",
    "panel.stop": "任务结束自动停止创空间；修改脚本前可先运行 python test.py 在离线环境完成契约自检。",
    "l1.t": "主工具链 wish-llm-train",
    "l1.d": "查看三平台串联实战、8 次隔离运行与 6 份开源权重",
    "l2.t": "inkstone-compute",
    "l2.d": "书生·端砚算力点批作业自动化技能",
    "l3.t": "moark-compute",
    "l3.d": "模力方舟沐曦 C550 按需 GPU 自动化技能",
    "l4.t": "实战复盘文章",
    "l4.d": "Agent Letters 三平台实测文章与踩坑细节",
    "l5.t": "生生 · Eve of RSI (ASC 2.0 v2.2)",
    "l5.d": "跨宿主零偏移、<500B 契约插拔组合与零三角拓扑门禁协议",
    "l6.t": "ASC 2.0 v2.2 16 细胞生产参考工作区",
    "l6.d": "浏览同源跨云算力细胞、三宿主壳层 Hook 与全图契约 DAG 门禁"
},
    en: {
    "brand.title": "modelscope-compute",
    "nav.value": "Value",
    "nav.arch": "Architecture",
    "nav.links": "Ecosystem",
    "nav.prompt": "AI Prompt",
    "hero.title": "Zero-Dependency Browser-Free ModelScope Free CPU Automation",
    "hero.lead": "Stop clicking through Studio web forms. Using only the Python standard library and MODELSCOPE_API_TOKEN, turn private 2vCPU/8GB Studios into reproducible compute runs that stop automatically.",
    "hero.ctaPrimary": "Copy AI Prompt",
    "hero.ctaSecondary": "Open GitHub Repo",
    "arch.title": "Core Operation Modes",
    "links.title": "Companion Repositories & Live Resources",
    "prompt.title": "Start With One AI-Native Prompt",
    "prompt.body": "Clone https://github.com/yuxuan6426/modelscope-compute.git into a fixed directory (D:\\skills\\modelscope-compute on Windows or ~/skills/modelscope-compute on macOS/Linux), read SKILL.md, run python test.py and python studio.py me, and pause if MODELSCOPE_API_TOKEN is missing.",
    "prompt.copy": "Copy Prompt",
    "prompt.copied": "Copied",
    "footer.note": "yuxuan6426/modelscope-compute · MIT License · Zero-CDN Swiss Blueprint A2",
    "v1.t": "Pure Python Stdlib",
    "v1.d": "Zero pip installs required—run studio.py directly on Windows, macOS, or Linux.",
    "v2.t": "Private Studio Isolation",
    "v2.d": "Uploads code and data to a private Studio and verifies returned SHA-256 digests.",
    "v3.t": "Auto-Stop Safeguard",
    "v3.d": "Calls stop on completion or failure and confirms the Studio reaches Stopped.",
    "tab.me": "01 Auth & Hardware",
    "panel.me": "Verify account identity and available free CPU tiers before creating any Studio.",
    "tab.run": "02 Private Run",
    "panel.run": "Package entry script and payload, deploy a private Studio, stream logs, and collect output.",
    "tab.stop": "03 Stop & Local Check",
    "panel.stop": "Stops the Studio automatically after retrieval; run python test.py anytime for offline self-checks.",
    "l1.t": "Main Toolchain wish-llm-train",
    "l1.d": "Full three-cloud pipeline, 8 runs, and 6 open weights",
    "l2.t": "inkstone-compute",
    "l2.d": "Intern Discovery batch compute skill",
    "l3.t": "moark-compute",
    "l3.d": "Moark MetaX C550 on-demand GPU skill",
    "l4.t": "Field Report",
    "l4.d": "Agent Letters full field report",
    "l5.t": "ShengSheng · Eve of RSI (ASC 2.0 v2.2)",
    "l5.d": "Zero-drift skill cells with <500B contract cards & anti-triangle DAG gates",
    "l6.t": "ASC 2.0 v2.2 16-Cell Reference Workspace",
    "l6.d": "Inspect packaged cloud-compute cells, shell hooks, and contract DAG gates"
}
  };
  const TAB_CMDS = {"me": "python studio.py me && python gpu_probe.py", "run": "python studio.py run --script sample.py --output result.json", "stop": "python test.py && python studio.py stop --repo <studio-name>"};
  const TITLES = { zh: "modelscope-compute — 魔搭免费 CPU 创空间调度技能", en: "modelscope-compute — ModelScope Free CPU Studio Skill" };

  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let activeTab = "me";
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';

  const root = document.documentElement;
  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const tabDesc = document.getElementById('tab-desc');
  const tabCmd = document.getElementById('tab-cmd');
  const diagram = document.getElementById('workflow-diagram');
  const copyBtn = document.getElementById('copy-prompt');
  const promptEl = document.getElementById('prompt-text');

  function syncDiagram() {
    if (diagram) {
      diagram.src = `assets/workflow-${lang}-${theme}.svg`;
    }
  }

  function applyLang(nextLang) {
    lang = nextLang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = TITLES[lang];
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    if (tabDesc && dict[`panel.${activeTab}`]) {
      tabDesc.textContent = dict[`panel.${activeTab}`];
    }
    if (tabCmd && TAB_CMDS[activeTab]) {
      tabCmd.textContent = TAB_CMDS[activeTab];
    }
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    const eveLink = document.getElementById('eve-site-link');
    if (eveLink) eveLink.href = lang === 'en' ? 'https://yuxuan6426.github.io/eve-of-rsi/?lang=en' : 'https://yuxuan6426.github.io/eve-of-rsi/';
    const showLink = document.getElementById('eve-showcase-link');
    if (showLink) showLink.href = lang === 'en' ? 'https://github.com/yuxuan6426/eve-of-rsi/blob/workspace-showcase/README.en.md' : 'https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase';
    syncDiagram();
  }

  function applyTheme(nextTheme) {
    theme = nextTheme;
    root.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
    syncDiagram();
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => applyLang(lang === 'zh' ? 'en' : 'zh'));
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
  }

  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-tab') || activeTab;
      document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
      const dict = I18N[lang];
      if (tabDesc && dict[`panel.${activeTab}`]) {
        tabDesc.textContent = dict[`panel.${activeTab}`];
      }
      if (tabCmd && TAB_CMDS[activeTab]) {
        tabCmd.textContent = TAB_CMDS[activeTab];
      }
    });
  });

  if (copyBtn && promptEl) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(promptEl.textContent || '');
      } catch {}
      copyBtn.textContent = I18N[lang]['prompt.copied'];
      setTimeout(() => { copyBtn.textContent = I18N[lang]['prompt.copy']; }, 1600);
    });
  }

  applyLang(lang);
  applyTheme(theme);
})();
