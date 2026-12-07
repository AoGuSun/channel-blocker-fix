# Channel Blocker (Fixed)

![version](https://img.shields.io/badge/version-v3.0.5.1-blue)
![license](https://img.shields.io/badge/license-BSD--3--Clause-green)
![platform](https://img.shields.io/badge/platform-Chrome%20Extension-4285F4?logo=googlechrome&logoColor=white)
![manifest](https://img.shields.io/badge/manifest-V3-orange)
![language](https://img.shields.io/badge/language-EN%20%7C%20%E4%B8%AD%E6%96%87-blueviolet)
![status](https://img.shields.io/badge/status-community%20fix-lightgrey)

[English](#english) | [中文](#中文)

---

<a name="english"></a>

## English

This is a modified build of [Channel Blocker](https://github.com/Time-Machine-Development/Channel-Blocker-Manifest-v3)
(Chrome Web Store ID `nfkmalbckemmklibjddenhnofgnfcdfp`, originally v3.0.5 by Time Machine Development).

It is a community fix for YouTube's 2026 DOM changes and is **not** affiliated with the original author.

### What is fixed

- **2026 search DOM**: YouTube replaced `ytd-video-renderer` with `yt-lockup-view-model`. Search results are now matched against the blocklist again, and the native "X" block button is restored next to each channel name.
- **Shelf sections**: "Latest from ...", "Latest posts from ..." and "Latest Shorts from ..." shelves are filtered by the blocklist.
- **Generic Shorts shelf**: mixed-channel "Shorts" shelves (which carry no channel identity) can be hidden from a dedicated **Hide Shorts** settings page — toggle, on by default.
- **Translation extensions**: works alongside tools like 沉浸式翻译 — channel names are read from `title`/`alt` attributes so translated visible text cannot break blocklist matching.
- **Bilingual settings UI**: full English/Chinese translation of the settings page with a language switch button (follows browser language by default, remembers your choice).

### Installation

1. Open `chrome://extensions` and enable **Developer mode**.
2. Choose **Load unpacked** and select this directory.
3. Disable the Chrome Web Store version to avoid duplicate buttons.

The original 1138-channel blocklist is bundled in `service-worker/builtinChannels.js`, so it works out of the box.

### License

New BSD (3-clause). See [LICENSE.txt](./LICENSE.txt). Original copyright (c) 2024 Time Machine Development.

---

<a name="中文"></a>

## 中文

这是 [Channel Blocker](https://github.com/Time-Machine-Development/Channel-Blocker-Manifest-v3) 的修改版
（Chrome 应用商店 ID `nfkmalbckemmklibjddenhnofgnfcdfp`，原作者 Time Machine Development，原版本 3.0.5）。

这是针对 YouTube 2026 年页面结构变化的社区修复版，**与原作者无关**。

### 修复内容

- **2026 搜索页 DOM**：YouTube 把 `ytd-video-renderer` 换成了 `yt-lockup-view-model`。现在搜索结果重新能按屏蔽名单过滤，频道名旁的原生 "X" 屏蔽按钮也恢复了。
- **区块标题**："Latest from ..."、"Latest posts from ..."、"Latest Shorts from ..." 这些区块会按屏蔽名单过滤。
- **通用 Shorts 区块**：混合多个频道、没有频道身份信息的 "Shorts" 区块，可以在独立的 **隐藏 Shorts** 设置页里开关是否隐藏（默认隐藏）。
- **兼容翻译插件**：可与「沉浸式翻译」等工具共存——频道名从 `title`/`alt` 属性读取，显示文字被翻译也不会影响名单匹配。
- **中英双语设置界面**：设置页全量中英翻译，右上角有语言切换按钮（默认跟随浏览器语言，切换后记住选择）。

### 安装方法

1. 打开 `chrome://extensions`，开启**开发者模式**。
2. 点击**加载已解压的扩展程序**，选择本目录。
3. 建议停用 Chrome 应用商店版，避免按钮重复。

原有的 1138 个屏蔽频道已内置在 `service-worker/builtinChannels.js`，装好即可直接使用。

### 许可协议

New BSD（3 条款）。见 [LICENSE.txt](./LICENSE.txt)。原始版权所有 (c) 2024 Time Machine Development。
