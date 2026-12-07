"use strict";

// UI language dictionary for the settings page.
// All values are plain text. Rich text (links, <br>, <span class="strong">) is
// kept as real markup in index.html; only the text nodes are translated here.
// Product names, URLs and email addresses are intentionally kept as-is.
const DICT = {
    en: {
        "header.settings": "Settings",
        "header.donate": "🤍 Donate",
        "dialog.title": "Choose your donation method",
        "dialog.paypal": "Donate via PayPal",
        "dialog.patreon": "Become a Patreon",

        "nav.blockedChannels": "Blocked Channels",
        "nav.blockedTitles": "Blocked Titles",
        "nav.blockedNames": "Blocked Names",
        "nav.blockedComments": "Blocked Comments",
        "nav.excludedChannels": "Excluded Channels",
        "nav.hideShorts": "Hide Shorts",
        "nav.appearance": "Appearance",
        "nav.importExport": "Import/Export",
        "nav.about": "About Channel Blocker",
        "nav.faq": "FAQ",

        "rules.add": "add",
        "rules.caseInsensitive": "case-insensitive",
        "rules.remove": "remove",
        "rules.heading.blockedChannels": "Blocked Users/Channels",
        "rules.heading.blockedTitles": "Blocked Video Titles by Regular Expressions",
        "rules.heading.blockedNames": "Blocked User/Channel Names by Regular Expressions",
        "rules.heading.blockedComments": "Blocked Comments by Regular Expressions",
        "rules.heading.excludedChannels": "Excluded Users/Channels from Regular Expressions",
        "rules.placeholder.blockedChannels": "User/Channel Name",
        "rules.placeholder.blockedTitles": "Video Title Regular Expression",
        "rules.placeholder.blockedComments": "Comment Regular Expression",
        "rules.placeholder.blockedNames": "User/Channel Name Regular Expression",

        "appearance.design": "Design",
        "appearance.pageDesign": "Configuration page design",
        "appearance.device": "Device",
        "appearance.dark": "Dark",
        "appearance.light": "Light",
        "appearance.btnColor": "Color of block-buttons",
        "appearance.btnSize": "Size of block-buttons",
        "appearance.popup": "Open quick popup when pressing toolbar-button",
        "appearance.visibility": "Visibility",
        "appearance.showBtn": "Show block-buttons",
        "appearance.animSpeed": "Speed of block-animation",
        "appearance.reset": "reset",

        "hideShorts.heading": "Hide Shorts",
        "hideShorts.label": "Hide \"Shorts\" sections in search results",
        "hideShorts.desc": "When enabled, the generic \"Shorts\" shelf shown in search results is hidden. \"Latest Shorts from a blocked channel\" shelves are always filtered by your blocklist.",

        "importExport.heading": "Import/Export Your Configuration",
        "importExport.import": "Import",
        "importExport.export": "Export",

        "about.heading": "About Channel Blocker",
        "about.intro": "Channel Blocker empowers you to block channels effortlessly with just one click. It also supports regular expressions for unparalleled customization, allowing you to tailor your YouTube™ experience to your preferences. And another thing: Our commitment to privacy means no user information is collected.",
        "about.support": "Support Us and Our Work:",
        "about.supportBody": "Do you like what we do? Do you want to support us and our work? A subscription on Patreon would help a lot at developing this tool as well as realizing our future projects.",
        "about.email.prefix": "Email: Contact us at ",
        "about.github.prefix": "GitHub: Find the source code on ",

        "faq.heading": "FAQ",
        "faq.permission.q": "Why does this add-on require permissions?",
        "faq.permission.data": "Access to Your Data on www.youtube.com:",
        "faq.permission.dataBody": "- This permission is necessary for functionalities such as removing users/channels you have blocked on YouTube™ and adding the 'x'-button. It allows the add-on to interact with and modify your YouTube™ data as needed.",
        "faq.permission.tabs": "Access to Browser Tabs:",
        "faq.permission.tabsBody": "- This permission is essential for keeping track of your active YouTube™ tabs and managing the Add-on setting page tab.",
        "faq.permission.storage": "Storage of Unlimited Client-Side Data:",
        "faq.permission.storageBody": "- This permission is required to store an unlimited amount of client-side data, enabling the add-on to effectively block any number of users or channels.",
        "faq.contact.q": "Encountered a Bug, Have a Feature Idea, or Need Assistance?",
        "faq.contact.body1": "If you've encountered a bug, have a feature idea, or need assistance with our product, we're here to help! Please don't hesitate to reach out to us through our ",
        "faq.contact.link": "GitHub Issues page",
        "faq.contact.body2": ".",
        "faq.contact.body3": "Before submitting a new issue, we recommend checking if a similar issue has already been reported to avoid duplicates.",
        "faq.contact.howto": "How to Get in Touch:",
        "faq.contact.email.prefix": "For direct assistance, you can also contact us via email at ",
        "faq.privacy.q": "Do you collect any data?",
        "faq.privacy.body1": "We want to assure you that we ",
        "faq.privacy.strong": "do not",
        "faq.privacy.body2": " collect any data from you in any form. Your privacy is important to us, and our commitment is to ensure that your usage remains secure and confidential.",
        "faq.trouble.q": "Troubleshooting Guide: Add-on Not Functioning",
        "faq.trouble.updates": "Check for Updates",
        "faq.trouble.updatesBody": "Ensure that you have the latest version of Channel Blocker installed. If not, update to the newest version for optimal performance.",
        "faq.trouble.mobile": "Mobile Compatibility",
        "faq.trouble.mobileBody": "If you are using a phone, we are sorry but this add-on doesn't work on mobile browsers.",
        "faq.trouble.bug": "Reporting a Bug",
        "faq.trouble.bug1": "If you encounter any issues, even after updating to the latest version, please help us improve by reporting them. You can submit bug reports through our ",
        "faq.trouble.bug2": ".",
        "faq.trouble.bug3": "Before opening a new issue, we kindly ask you to check if a similar issue has already been reported. Duplicate issues can clutter the tracker and delay resolution.",
    },
    zh: {
        "header.settings": "设置",
        "header.donate": "🤍 捐赠",
        "dialog.title": "选择捐赠方式",
        "dialog.paypal": "通过 PayPal 捐赠",
        "dialog.patreon": "成为 Patreon 支持者",

        "nav.blockedChannels": "屏蔽频道",
        "nav.blockedTitles": "屏蔽标题",
        "nav.blockedNames": "屏蔽名称",
        "nav.blockedComments": "屏蔽评论",
        "nav.excludedChannels": "白名单",
        "nav.hideShorts": "隐藏 Shorts",
        "nav.appearance": "外观",
        "nav.importExport": "导入/导出",
        "nav.about": "关于 Channel Blocker",
        "nav.faq": "常见问题",

        "rules.add": "添加",
        "rules.caseInsensitive": "不区分大小写",
        "rules.remove": "移除",
        "rules.heading.blockedChannels": "屏蔽用户/频道",
        "rules.heading.blockedTitles": "按正则表达式屏蔽的视频标题",
        "rules.heading.blockedNames": "按正则表达式屏蔽的用户/频道名称",
        "rules.heading.blockedComments": "按正则表达式屏蔽的评论",
        "rules.heading.excludedChannels": "白名单 - 正则表达式排除的用户/频道",
        "rules.placeholder.blockedChannels": "用户/频道名称",
        "rules.placeholder.blockedTitles": "视频标题正则表达式",
        "rules.placeholder.blockedComments": "评论正则表达式",
        "rules.placeholder.blockedNames": "用户/频道名称正则表达式",

        "appearance.design": "设计",
        "appearance.pageDesign": "配置页面设计",
        "appearance.device": "跟随系统",
        "appearance.dark": "深色",
        "appearance.light": "浅色",
        "appearance.btnColor": "屏蔽按钮颜色",
        "appearance.btnSize": "屏蔽按钮大小",
        "appearance.popup": "点击工具栏按钮时打开快捷弹窗",
        "appearance.visibility": "可见性",
        "appearance.showBtn": "显示屏蔽按钮",
        "appearance.animSpeed": "屏蔽动画速度",
        "appearance.reset": "重置",

        "hideShorts.heading": "隐藏 Shorts",
        "hideShorts.label": "隐藏搜索结果中的 \"Shorts\" 区块",
        "hideShorts.desc": "开启后，搜索结果中通用的 Shorts 区块将被隐藏；来自屏蔽频道的 Latest Shorts 区块会始终按你的屏蔽名单过滤。",

        "importExport.heading": "导入/导出配置",
        "importExport.import": "导入",
        "importExport.export": "导出",

        "about.heading": "关于 Channel Blocker",
        "about.intro": "Channel Blocker 让你只需轻轻一点就能屏蔽频道。它还支持正则表达式，提供无与伦比的自定义能力，让你可以按喜好定制 YouTube™ 体验。还有一点：我们承诺不收集任何用户信息。",
        "about.support": "支持我们和我们的工作：",
        "about.supportBody": "喜欢我们做的事吗？想支持我们的工作吗？在 Patreon 上订阅能极大地帮助我们开发这个工具，并实现我们未来的项目。",
        "about.email.prefix": "邮箱：联系我们 ",
        "about.github.prefix": "GitHub：源码见 ",

        "faq.heading": "常见问题",
        "faq.permission.q": "为什么这个插件需要权限？",
        "faq.permission.data": "访问 www.youtube.com 上的数据：",
        "faq.permission.dataBody": "- 此权限是实现某些功能所必需的，例如移除你在 YouTube™ 上屏蔽的用户/频道，以及添加 'x' 按钮。它允许插件按需与你的 YouTube™ 数据交互并修改。",
        "faq.permission.tabs": "访问浏览器标签页：",
        "faq.permission.tabsBody": "- 此权限用于跟踪你当前打开的 YouTube™ 标签页，并管理插件设置页标签页。",
        "faq.permission.storage": "存储不限量的客户端数据：",
        "faq.permission.storageBody": "- 此权限用于存储不限量的客户端数据，使插件能够有效地屏蔽任意数量的用户或频道。",
        "faq.contact.q": "遇到 Bug、有功能建议或需要帮助？",
        "faq.contact.body1": "如果你遇到 Bug、有功能建议，或需要产品使用帮助，我们随时乐意协助！请通过我们的",
        "faq.contact.link": "GitHub Issues 页面",
        "faq.contact.body2": "联系我们。",
        "faq.contact.body3": "提交新问题前，我们建议先查看是否有类似问题，避免重复提交。",
        "faq.contact.howto": "如何联系我们：",
        "faq.contact.email.prefix": "如需直接协助，你也可以通过邮箱联系我们：",
        "faq.privacy.q": "你们会收集任何数据吗？",
        "faq.privacy.body1": "我们向你保证，我们",
        "faq.privacy.strong": "不会",
        "faq.privacy.body2": "以任何形式收集你的任何数据。你的隐私对我们很重要，我们承诺确保你的使用保持安全和保密。",
        "faq.trouble.q": "故障排除指南：插件无法正常工作",
        "faq.trouble.updates": "检查更新",
        "faq.trouble.updatesBody": "确保你安装了最新版本的 Channel Blocker。如果没有，请更新到最新版本以获得最佳性能。",
        "faq.trouble.mobile": "移动端兼容性",
        "faq.trouble.mobileBody": "如果你正在使用手机，很抱歉，此插件不支持移动浏览器。",
        "faq.trouble.bug": "报告 Bug",
        "faq.trouble.bug1": "如果你遇到任何问题，即使更新到最新版本，也请帮助我们改进并报告问题。你可以通过我们的",
        "faq.trouble.bug2": "提交 Bug 报告。",
        "faq.trouble.bug3": "在提交新问题之前，我们请你先检查是否有类似问题。重复的问题会使跟踪器杂乱，并延误解决。",
    },
};

let currentLang = "en";
const listeners = new Set();

export function t(key) {
    if (DICT[currentLang] && DICT[currentLang][key] !== undefined) return DICT[currentLang][key];
    if (DICT.en[key] !== undefined) return DICT.en[key];
    return key;
}

export function getLanguage() {
    return currentLang;
}

function detectLanguage() {
    try {
        if (navigator.language && navigator.language.toLowerCase().startsWith("zh")) return "zh";
    } catch {
        // ignore
    }
    return "en";
}

export function applyLanguage() {
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        const value = t(key);
        if (value !== undefined) el.textContent = value;
    });
    const btn = document.getElementById("language-switch-btn");
    if (btn) {
        btn.textContent = currentLang === "zh" ? "EN" : "中";
        btn.title = currentLang === "zh" ? "Switch to English" : "切换到中文";
    }
}

function notifyListeners() {
    listeners.forEach(fn => {
        try { fn(); } catch { /* ignore listener errors */ }
    });
}

async function toggleLanguage() {
    currentLang = currentLang === "zh" ? "en" : "zh";
    try {
        await chrome.storage.local.set({ uiLanguage: currentLang });
    } catch {
        // ignore storage errors
    }
    applyLanguage();
    notifyListeners();
}

export function onLanguageChange(fn) {
    listeners.add(fn);
}

export async function initI18n(onReady) {
    if (onReady) listeners.add(onReady);

    try {
        chrome.storage.onChanged.addListener((changes, area) => {
            if (area === "local" && changes.uiLanguage) {
                currentLang = changes.uiLanguage.newValue || detectLanguage();
                applyLanguage();
                notifyListeners();
            }
        });
    } catch {
        // ignore
    }

    let lang;
    try {
        const result = await chrome.storage.local.get("uiLanguage");
        lang = result.uiLanguage || detectLanguage();
    } catch {
        lang = detectLanguage();
    }
    currentLang = lang === "zh" ? "zh" : "en";
    applyLanguage();
    if (onReady) onReady();

    const btn = document.getElementById("language-switch-btn");
    if (btn) btn.addEventListener("click", toggleLanguage);
}
