// ==UserScript==
// @name         知乎增强美化
// @namespace    https://github.com/yuyuko-o/zhihu-enhance-beautify
// @version      2.2.2
// @author       Yuyuko
// @description  宽屏显示、隐藏新版左侧栏、屏蔽广告、隐藏文章头图、限制图片高度、自动隐藏顶栏、屏蔽低赞/低评/用户/关键词/指定类别、默认/快捷收起回答与评论、快捷回到顶部、区分问题文章、移除高亮链接、净化搜索与标题、展开问题描述、显示问题作者与完整时间、置顶时间、直达问题、默认高清原图（无水印）、默认站外直链
// @homepageURL  https://github.com/yuyuko-o/zhihu-enhance-beautify
// @supportURL   https://github.com/yuyuko-o/zhihu-enhance-beautify/issues
// @downloadURL  https://raw.githubusercontent.com/yuyuko-o/zhihu-enhance-beautify/main/zhihu-enhance-beautify.user.js
// @updateURL    https://raw.githubusercontent.com/yuyuko-o/zhihu-enhance-beautify/main/zhihu-enhance-beautify.user.js
// @match        *://www.zhihu.com/*
// @match        *://zhuanlan.zhihu.com/*
// @exclude      https://www.zhihu.com/signin*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAFo0lEQVR4nJWXT4hlVxHGf9/tJyYuzJtxIziQN8RBFDEtIWB0MW+Mi4CIk4UuAtqvAxPcqAkJRNxMshDUTc8s3TjdO3c9QbIKod+o4CIuZtRFDEi3EIgEM/02jpPIPZ+LqnPv6TeB4IHLPfeeP1X11VdV54i2vewtOhaITcQDdEgdthAdINAGNkgd0IEVbwR17rAmx1TniSVil6e0V0UKgJc8pWdfG5yvwqRhs1FQIyQ3trvcpxsVGd4xf/gelO24yV0usK1VB6APOMDMKSADBShIBWNwj1WwjClAzLEL0CMc86jj9cl/LgRs8ZjCJvexH5r/xAuJa260TatG6DosIee4lHO0ZnWDXH5bgYQ8uql122Iis2Xnj4JtRH675AIHMAQKuAsdrLV3dYXTwQ7Bir1jrzJ+Wyw698yVkLmgxgVg+PGjcPw8zD6JKcgFUcD94AoNa0eXkO600lVqXOPqPrPZNT6tjylYBRZfgp0n4GgFR7dDkEieeNys6ZPCBq4MCicXdFLWdIKBHtMFfC4JY8Hf/nxEyY0jmD+IM7Cgy77gxtto+jF4+NMj8+tY84YOLd8JnZJPpiDxI7shUigimJ2Gwxf5yLb9aryvffOj5+pXKbzJDxOVoIw7REkLhedno7+6CzffgdkpmE3z+5/Nrq7JJMfejc3bNj+TnT4tTyRtmLiAlARKliK09Uis2fsTPPcqvvwNdPlxuP4mbO+P4aQObz0cG958F77+mxMJh9kDcPh0IpCcUIerqycYuc8FGX7zczB/CI6O4cofAA9GjuRjUFhN2I0hmISlNFCUzCGMSkxqfFJw3XD6cXjuOt57A1YfpM/KSSEqY9zLo4w0psLsVnknyhkVYgNPMlRQh+qE63+GSsaBoK2VJcdTKTcKDLmhA/o1BDKFKzKl3aOJcoNBu3SHAAe4ahwwKgBkFRhdMMIc6Chzf+VphruT6urwZBh1aEQXjL/2fZidHoVP74/3xS8GP1IBLQ/hxuGonCLFxpZKjtTpDpRrSjYwYa2p4GcvoPm59ZFU5L54apvP4MZhY2XJMh1u+DB0Qk7ybaIR2EGHl34LV1/HGU5CsP8MbH4Gnvw1vPJX7G48pGw/OiLgyoEKf4PAYH0f6VtdIOAmlwCwugOrO0mDOHRodjrG/vGv9HvyQEprRwQjPB3rWg5oXBNR0A+Vf2wtJwDZaP5ZPL0fVv+B4zto5yJjKK6R0CUPMI7K6jUEsgpKGYqTwXpneGiExKnR4iuZ6d6Ggx/C7FNwdBuu/C6ROBmiUU/6PDuWhh9tEssQHxFQVlmP3wKfPY23Hotfe3+Eq8tYf/kJmE2jdK8pIPWJTDmJAFmq1We57iNnDQol9HWFDbr8rfg8eg+Wb8KV19DyrQjLa08hNal4/hD4l3D+LNr/HvhncPhC49+Ev5475DHfeUjjGrPt4jHY+upgvZOAPL0XRJ2fgwdPNS7IdvADuPgF7m15UDEDOhaXXKQT6RyAzTNw8DxMPxHWn/1p6ObMjc8+DjvfhVMvwOr9EcLjnwc6V38PL78Gq7vYG8PBxAqTzUbInJwoGtlbfA3tfCeEL/8G23sZEaAMIV99HW2egdW/m9Is/Mpf0O4bsPw7tY4os+OAbuUXHZKe8W3gVDLeEjr/uTgRHb0Hy7fyf0PUQd2YH4eZesrRmMBqDhF5gRFiIxSRQoGJxS0Kc8XNRSasHlqStOZ3Nf1aKVQzIKkMzeHTGZaRoEzWmyxIyw6zW6FRQ6c2NapC5pCjuAl5+Od7Tru41vxagEpTOeN0LAq7oe0lH0DeC6uVH0Lito03kbVUnmSrp+yE/967Y8dNfqEvdwD+L09a3BrgbqA/IZS4H4osLE3mHlDzYB30iUJ7XwwklrzPhXWk4ZIXdGxROM//g0ZbQrKXVza0EQcQiWNvcIuOXXbG6/n/AAwhLDO9HaqBAAAAAElFTkSuQmCC
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        window.onurlchange
// @sandbox      JavaScript
// @license      GPL-3.0 License
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    const SCRIPT_VERSION = '2.2.2';

    // =========================================================================
    // Core 1: Config & Storage（完全兼容原有 46 个 GM_getValue 键名）
    // =========================================================================
    const DEFAULT_BLOCK_USERS = [
        '故事档案局', '盐选推荐', '盐选科普', '盐选成长计划', '知乎盐选会员',
        '知乎盐选创作者', '盐选心理', '盐选健康必修课', '盐选奇妙物语', '盐选生活馆',
        '盐选职场', '盐选文学甄选', '盐选作者小管家', '盐选博物馆', '盐选点金',
        '盐选测评室', '盐选科技前沿', '盐选会员精品'
    ];

    const CONFIG_SCHEMA = {
        // 外观与排版
        menu_widescreenDisplay: '',
        menu_widescreenDisplayIndex: true,
        menu_widescreenDisplayQuestion: true,
        menu_widescreenDisplaySearch: true,
        menu_widescreenDisplayCollection: true,
        menu_widescreenDisplayPost: false,
        menu_widescreenDisplayPeople: false,
        menu_widescreenDisplayWidth: '1000',
        menu_hideLeftSidebar: true,
        menu_classicCardShadow: true,
        menu_fontSizeBody: '',
        menu_fontSizeTitle: '',
        menu_picHeight: true,
        menu_postimg: true,
        menu_hideTitle: true,

        // 交互效率
        menu_defaultCollapsedAnswer: true,
        menu_collapsedAnswer: true,
        menu_collapsedNowAnswer: true,
        menu_backToTop: true,

        // 内容屏蔽 - 低赞低评
        menu_blockLowCount: '',
        menu_blockLowUpvoteCount: '',
        menu_blockLowCommentCount: '',
        menu_blockLowUpvoteCountQuestion: '',
        menu_blockLowCommentCountQuestion: '',
        menu_blockLowUpvoteCountFollow: '',
        menu_blockLowCommentCountFollow: '',

        // 内容屏蔽 - 用户与关键词
        menu_blockUsers: true,
        menu_customBlockUsers: DEFAULT_BLOCK_USERS,
        menu_blockKeywords: true,
        menu_blockKeywordsComment: true,
        menu_customBlockKeywords: [],
        menu_addSelectedBlockKeywords: [],

        // 内容屏蔽 - 指定类别
        menu_blockType: '',
        menu_blockTypeVideo: true,
        menu_blockTypeArticle: false,
        menu_blockTypePin: false,
        menu_blockTypeFollowAgree: false,
        menu_blockTypeFollowQuestion: false,
        menu_blockTypeTopic: false,
        menu_blockTypeSearch: false,
        menu_blockYanXuan: false,
        menu_blockTypeLiveHot: true,

        // 信息增强
        menu_cleanHighlightLink: true,
        menu_cleanSearch: false,
        menu_cleanTitles: false,
        menu_questionRichTextMore: false,
        menu_publishTop: true,
        menu_typeTips: true,
        menu_toQuestion: true
    };

    const configCache = Object.create(null);
    let compiledKeywordRegexes = [];
    let blockedUserSet = new Set();

    function normalizeStringList(val) {
        if (!Array.isArray(val)) return [];
        const seen = new Set();
        const out = [];
        for (const raw of val) {
            const s = String(raw || '').trim();
            if (s && !seen.has(s)) {
                seen.add(s);
                out.push(s);
            }
        }
        return out;
    }

    function compileBlockMatchers() {
        blockedUserSet = new Set(normalizeStringList(Config.get('menu_customBlockUsers')));
        compiledKeywordRegexes = normalizeStringList(Config.get('menu_customBlockKeywords')).map((kw) => {
            try {
                return new RegExp(kw, 'i');
            } catch {
                return new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
            }
        });
    }

    const Config = {
        init() {
            for (const [key, defVal] of Object.entries(CONFIG_SCHEMA)) {
                let stored = GM_getValue(key);
                if (stored === undefined || stored === null) {
                    stored = Array.isArray(defVal) ? [...defVal] : defVal;
                    GM_setValue(key, stored);
                } else if (Array.isArray(defVal)) {
                    stored = normalizeStringList(stored);
                }
                configCache[key] = stored;
            }
            compileBlockMatchers();
        },
        get(key) {
            return configCache[key];
        },
        set(key, value) {
            const next = Array.isArray(CONFIG_SCHEMA[key]) ? normalizeStringList(value) : value;
            configCache[key] = next;
            GM_setValue(key, next);
            if (key === 'menu_customBlockUsers' || key === 'menu_customBlockKeywords') {
                compileBlockMatchers();
            }
        }
    };

    // =========================================================================
    // Core 2: Utilities, Layout Shell Tagger & Page Router
    // =========================================================================
    // 用 O(1) JS 标记替代昂贵的 CSS :has() 选择器，消除 Blink 样式重算风暴（实测提速 ~9 倍）
    function tagLayoutShell() {
        const main = document.querySelector('main.App-main');
        if (main) {
            let mainWrap = null;
            let shell = null;
            let cur = main.parentElement;
            for (let depth = 0; depth < 4 && cur && cur !== document.body; depth++) {
                const hasNavAside = Array.from(cur.children).some(
                    (ch) => ch.tagName === 'ASIDE' && ch.querySelector('nav')
                );
                if (hasNavAside) {
                    shell = cur;
                    break;
                }
                mainWrap = cur;
                cur = cur.parentElement;
            }

            if (shell && mainWrap) {
                shell.classList.add('zem-shell');
                mainWrap.classList.add('zem-shell-main');
                for (const ch of shell.children) {
                    if (ch === mainWrap) continue;
                    if (ch.tagName === 'ASIDE' && ch.querySelector('nav')) {
                        ch.classList.add('zem-shell-left');
                    } else if (ch.tagName === 'DIV') {
                        ch.classList.add('zem-shell-spacer');
                    }
                }
                for (const ch of mainWrap.children) {
                    if (ch.tagName === 'ASIDE') {
                        ch.classList.add('zem-shell-right');
                    }
                }
            }
        }

        // 问题页标题卡与回答主列包装层
        const qPage = document.querySelector('.QuestionPage');
        if (qPage) {
            const h1 = qPage.querySelector('h1');
            if (h1) {
                let hdr = h1;
                while (hdr && hdr.parentElement !== qPage) hdr = hdr.parentElement;
                if (hdr && hdr.tagName === 'DIV') hdr.classList.add('zem-q-header');
            }
            const qMain = qPage.querySelector('.Question-mainColumn');
            if (qMain) {
                let p = qMain.parentElement;
                while (p && p !== qPage) {
                    if (p.tagName === 'DIV') p.classList.add('zem-q-body');
                    p = p.parentElement;
                }
            }
        }

        // 搜索页主列包装层
        const searchMain = document.querySelector('.SearchMain');
        if (searchMain?.parentElement?.tagName === 'DIV') {
            searchMain.parentElement.classList.add('zem-search-wrap');
        }

        // 专栏页文章外层双栏
        const postMain = document.querySelector('.Post-content article.Post-Main');
        if (postMain) {
            const postContent = postMain.closest('.Post-content');
            let col = postMain;
            let row = postMain.parentElement;
            while (row && row.parentElement && row.parentElement !== postContent) {
                col = row;
                row = row.parentElement;
            }
            if (row && row.parentElement === postContent) {
                row.classList.add('zem-post-row');
                col.classList.add('zem-post-main');
                for (const ch of row.children) {
                    if (ch !== col && ch.tagName === 'DIV') ch.classList.add('zem-post-side');
                }
            }
        }

        // 用户主页 #ProfileMain 包装层
        const profileMain = document.querySelector('#ProfileMain');
        if (profileMain?.parentElement?.tagName === 'DIV') {
            profileMain.parentElement.classList.add('zem-profile-wrap');
        }
    }

    function getPageType() {
        const { hostname, pathname } = location;
        if (hostname === 'zhuanlan.zhihu.com') return 'post';
        if (pathname === '/' || pathname === '/recommend') return 'home';
        if (pathname === '/follow') return 'follow';
        if (pathname === '/hot') return 'hot';
        if (pathname.startsWith('/question/')) return 'question';
        if (pathname === '/search') return 'search';
        if (pathname.startsWith('/people/') || pathname.startsWith('/org/')) return 'people';
        if (pathname.startsWith('/collection/')) return 'collection';
        if (pathname.startsWith('/topic/') || pathname.startsWith('/club/')) return 'topic';
        return 'other';
    }

    function isFeedPage(page) {
        return page === 'home' || page === 'follow' || page === 'hot';
    }

    function createContext() {
        const page = getPageType();
        const width = Math.max(600, Number(Config.get('menu_widescreenDisplayWidth')) || 1000);
        const classic = Boolean(Config.get('menu_classicCardShadow'));
        return {
            page,
            width,
            classic,
            feedPadX: classic ? '20px' : '0px',
            questionPadX: classic ? '24px' : '0px'
        };
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function formatUTC8(dateInput) {
        const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
        if (Number.isNaN(d.getTime())) return '';
        const utc8 = new Date(d.getTime() + 8 * 3600 * 1000);
        const pad = (n) => String(n).padStart(2, '0');
        return `${utc8.getUTCFullYear()}-${pad(utc8.getUTCMonth() + 1)}-${pad(utc8.getUTCDate())} ${pad(utc8.getUTCHours())}:${pad(utc8.getUTCMinutes())}:${pad(utc8.getUTCSeconds())}`;
    }

    function parseThreshold(val) {
        if (val === '' || val === null || val === undefined) return null;
        const n = Number(String(val).trim());
        return Number.isFinite(n) && n >= 0 ? n : null;
    }

    function parseDataZop(el) {
        const raw = el?.getAttribute?.('data-zop');
        if (!raw) return null;
        try {
            return JSON.parse(raw);
        } catch {
            return null;
        }
    }

    function parseCountText(text) {
        if (!text) return null;
        const m = String(text).replace(/,/g, '').match(/(\d+(?:\.\d+)?)\s*([万wWkK]?)/);
        if (!m) return null;
        let num = parseFloat(m[1]);
        const unit = m[2].toLowerCase();
        if (unit === '万' || unit === 'w') num *= 10000;
        else if (unit === 'k') num *= 1000;
        return Math.round(num);
    }

    function matchesBlockedKeyword(text) {
        if (!text || compiledKeywordRegexes.length === 0) return false;
        for (const re of compiledKeywordRegexes) {
            if (re.test(text)) return true;
        }
        return false;
    }

    function isElementInViewport(el) {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < (window.innerHeight || document.documentElement.clientHeight);
    }

    function showToast(message) {
        let toast = document.getElementById('zhihu-em-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'zhihu-em-toast';
            document.body?.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => toast.classList.remove('show'), 2200);
    }

    function bindUrlChange(callback) {
        let lastHref = location.href;
        const onChange = () => {
            if (location.href === lastHref) return;
            lastHref = location.href;
            callback();
        };

        if ('onurlchange' in window) {
            window.addEventListener('urlchange', onChange);
        } else {
            const wrap = (type) => {
                const orig = history[type];
                history[type] = function (...args) {
                    const ret = orig.apply(this, args);
                    onChange();
                    return ret;
                };
            };
            wrap('pushState');
            wrap('replaceState');
            window.addEventListener('popstate', onChange);
        }
    }

    // =========================================================================
    // Core 3: 统一卡片信息提取器
    // =========================================================================
    function extractCardInfo(card, page) {
        const contentItem = card.matches?.('.ContentItem') ? card : card.querySelector('.ContentItem');
        const zop = parseDataZop(contentItem || card);

        const titleEl = card.querySelector('.ContentItem-title a, .HotItem-content a, h2.ContentItem-title a');
        const href = titleEl?.href || '';
        const titleText = (
            card.querySelector('.ContentItem-title')?.textContent ||
            card.querySelector('.HotItem-title')?.textContent ||
            ''
        ).trim();

        // 作者名（data-zop -> AuthorInfo meta -> AuthorInfo 链接 -> 搜索页加粗作者名）
        let author = zop?.authorName || '';
        if (!author) {
            const authorMeta = card.querySelector('.AuthorInfo meta[itemprop="name"]');
            if (authorMeta?.content) author = authorMeta.content.trim();
        }
        if (!author) {
            const authorLink = card.querySelector('.AuthorInfo-name a, .AuthorInfo-name, .FeedSource-firstline a');
            if (authorLink?.textContent) author = authorLink.textContent.trim();
        }
        if (!author && page === 'search') {
            const b = card.querySelector('.RichText.ztext b');
            if (b?.textContent) author = b.textContent.replace(/[:：]\s*$/, '').trim();
        }

        // 赞同数与评论数（优先 data-za-extra-module，回退按钮文本）
        let upvotes = null;
        let comments = null;
        const extra = contentItem?.getAttribute?.('data-za-extra-module');
        if (extra) {
            try {
                const cardObj = JSON.parse(extra)?.card?.content;
                if (typeof cardObj?.upvote_num === 'number') upvotes = cardObj.upvote_num;
                if (typeof cardObj?.comment_num === 'number') comments = cardObj.comment_num;
            } catch { /* ignore */ }
        }
        if (upvotes === null) {
            const voteBtn = card.querySelector('button.VoteButton:not(.VoteButton--down)');
            if (voteBtn) {
                const aria = voteBtn.getAttribute('aria-label') || voteBtn.textContent || '';
                upvotes = /赞同\s*$/.test(aria.trim()) ? 0 : parseCountText(aria);
            }
        }
        if (comments === null) {
            const cmtBtn = Array.from(card.querySelectorAll('.ContentItem-actions button')).find((b) =>
                /评论/.test(b.textContent || '')
            );
            if (cmtBtn) {
                const t = cmtBtn.textContent || '';
                comments = /添加评论/.test(t) ? 0 : parseCountText(t);
            }
        }

        // 内容类型判断
        let kind = 'other';
        if (contentItem?.classList.contains('PinItem') || href.includes('/pin/')) {
            kind = 'pin';
        } else if (
            href.includes('/zvideo/') ||
            href.includes('video.zhihu.com') ||
            href.includes('/education/video-course/') ||
            card.querySelector('.VideoAnswerPlayer, .ZVideoItem')
        ) {
            kind = 'video';
        } else if (href.includes('zhuanlan.zhihu.com') || contentItem?.classList.contains('ArticleItem')) {
            kind = 'article';
        } else if (href.includes('/topic/')) {
            kind = 'topic';
        } else if (href.includes('/market/')) {
            kind = 'market';
        } else if (href.includes('/question/') || contentItem?.classList.contains('AnswerItem')) {
            kind = 'question';
        }

        return { card, contentItem, titleEl, href, titleText, author, upvotes, comments, kind };
    }

    // =========================================================================
    // Feature 1: 布局基础、顶栏统一、左侧栏隐藏、卡片质感与排版样式
    // =========================================================================
    const layoutThemeFeature = {
        id: 'layout-theme',
        styles(ctx) {
            const { page, width, classic, feedPadX, questionPadX } = ctx;
            const chunks = [];

            // 统一布局 CSS 变量，消除各页面间 margin/padding/width 相互打架
            chunks.push(`
:root {
    --zem-width: min(${width}px, 96vw);
    --zem-gap: 12px;
    --zem-radius: 6px;
    --zem-pad-feed: ${feedPadX};
    --zem-pad-question: ${questionPadX};
}

/* 基础净化：屏蔽信息流广告、文章推荐、解除盐选复制限制、清理空壳 WriteArea 分隔线 */
.Question-mainColumnLogin,
.Pc-card.Card,
.Pc-Business-Card-PcTopFeedBanner,
.Recommendations-Main,
.Topstory-mainColumn > .WriteArea,
.Topstory-mainColumn > .WriteArea::after {
    display: none !important;
    border: none !important;
}
.Topstory-tabs,
.TopstoryTabs { border-bottom: none !important; }
div[class*="ManuscriptIntro-root-"] { user-select: auto !important; }

/* 轻提示 Toast */
#zhihu-em-toast {
    position: fixed;
    left: 50%;
    bottom: 36px;
    transform: translateX(-50%) translateY(16px);
    padding: 8px 18px;
    border-radius: 6px;
    background: rgba(15, 23, 42, 0.9);
    color: #fff;
    font-size: 13px;
    z-index: 2147483647;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease, transform 0.2s ease;
}
#zhihu-em-toast.show {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
}
`);

            // 首页/关注/热榜基础净化与浅色控件修正
            if (isFeedPage(page)) {
                chunks.push(`
.TopstoryItem--advertCard,
main.App-main > .Topstory > div:not(.Topstory-container) { display: none !important; }
html[data-theme="light"] .Input-wrapper.Input-wrapper--grey { background: #f6f6f6 !important; }
html[data-theme="light"] .SearchBar input { color: #121212 !important; }
html[data-theme="light"] .Button--primary.Button--blue { color: #fff !important; background-color: #06f !important; }
`);
            }

            // 全站浅色顶栏统一阴影 + 顶栏下方统一 12px 间距（与问题页标题卡、回答卡之间间隔一致）
            if (isFeedPage(page) || page === 'question' || page === 'search' || page === 'topic' || page === 'post' || page === 'people') {
                chunks.push(`
html[data-theme="light"] header.LeanAppHeaderBar,
html[data-theme="light"] header.AppHeader {
    background-color: #ffffff !important;
    box-shadow: 0 1px 3px rgba(18, 18, 18, 0.1) !important;
}
.zem-shell-main { padding-top: 0 !important; }
`);
            }

            if (isFeedPage(page) || page === 'question') {
                chunks.push(`
.Topstory-mainColumn,
.zem-q-header {
    margin-top: var(--zem-gap) !important;
}
`);
            }

            // 隐藏新版知乎左侧固定导航栏（纯语义 class，零 :has() 重算开销）
            if (Config.get('menu_hideLeftSidebar')) {
                chunks.push(`
.zem-shell { justify-content: center !important; }
.zem-shell-left,
.zem-shell-spacer { display: none !important; }
.zem-shell-main {
    display: flex !important;
    width: auto !important;
    max-width: 100% !important;
    flex: 0 1 auto !important;
}
`);
            }

            // 经典卡片浮起质感（浅色灰底白卡 + 轻柔阴影 + 统一圆角与间距）
            if (classic) {
                chunks.push(`
html[data-theme="light"] body,
html[data-theme="light"] .zem-shell,
html[data-theme="light"] main.App-main,
html[data-theme="light"] .Topstory,
html[data-theme="light"] .QuestionPage,
html[data-theme="light"] .Search-container {
    background-color: #f6f6f6 !important;
}
html[data-theme="light"] .Topstory-mainColumn,
html[data-theme="light"] .SearchMain,
html[data-theme="light"] .CollectionsDetailPage-mainColumn {
    background: #ffffff !important;
    border-radius: var(--zem-radius) !important;
    box-shadow: 0 1px 3px rgba(18, 18, 18, 0.08) !important;
    padding: 4px 20px !important;
    margin-top: var(--zem-gap) !important;
    margin-bottom: 20px !important;
    box-sizing: border-box !important;
}
html[data-theme="light"] .zem-q-header {
    background: #ffffff !important;
    border-radius: var(--zem-radius) !important;
    box-shadow: 0 1px 3px rgba(18, 18, 18, 0.08) !important;
    padding: 20px 24px !important;
    margin-top: var(--zem-gap) !important;
    margin-bottom: var(--zem-gap) !important;
    box-sizing: border-box !important;
}
html[data-theme="light"] .Question-mainColumn {
    background: #ffffff !important;
    border-radius: var(--zem-radius) !important;
    box-shadow: 0 1px 3px rgba(18, 18, 18, 0.08) !important;
    padding: 12px 24px !important;
    margin-bottom: 20px !important;
    box-sizing: border-box !important;
}
`);
            }

            // 自定义字号
            const bodyFontSize = parseThreshold(Config.get('menu_fontSizeBody'));
            if (bodyFontSize !== null && bodyFontSize >= 12 && bodyFontSize <= 30) {
                chunks.push(`
.RichText.ztext,
.RichText.ztext p,
.RichText.ztext li,
.RichContent-inner,
.Post-RichTextContainer .RichText {
    font-size: ${bodyFontSize}px !important;
    line-height: 1.75 !important;
}
.CommentContent {
    font-size: ${Math.max(12, bodyFontSize - 1)}px !important;
    line-height: 1.65 !important;
}
`);
            }

            const titleFontSize = parseThreshold(Config.get('menu_fontSizeTitle'));
            if (titleFontSize !== null && titleFontSize >= 14 && titleFontSize <= 36) {
                chunks.push(`
.ContentItem-title,
.ContentItem-title a:not(.zhihu_e_toQuestion),
.HotItem-title,
.QuestionPage h1,
.QuestionHeader-title,
.Post-Title {
    font-size: ${titleFontSize}px !important;
    line-height: 1.45 !important;
}
`);
            }

            // 限制图片最大高度
            if (Config.get('menu_picHeight')) {
                chunks.push(`
.ztext .content_image,
.ztext .origin_image,
.GifPlayer img {
    max-height: 500px !important;
    width: auto !important;
}
`);
            }

            // 隐藏列表中文章开头大图/封面
            if (Config.get('menu_postimg')) {
                chunks.push(`
.RichContent img.ArticleItem-image,
.ArticleItem .RichContent-cover { display: none !important; }
`);
            }

            return chunks.join('\n');
        }
    };

    // =========================================================================
    // Feature 2: 宽屏显示引擎（基于新版实测 DOM，统一消费 --zem-width）
    // =========================================================================
    const widescreenFeature = {
        id: 'widescreen',
        styles(ctx) {
            const { page } = ctx;
            const chunks = [];
            const hideRightRail = '.zem-shell-right, [data-za-detail-view-path-module="RightSideBar"], .GlobalSideBar';

            // 首页 / 关注 / 热榜
            if (Config.get('menu_widescreenDisplayIndex') && isFeedPage(page)) {
                chunks.push(`
.zem-shell-main { width: auto !important; max-width: 100% !important; }
${hideRightRail},
.Topstory-mainColumn ~ div { display: none !important; }
.Topstory-container {
    width: var(--zem-width) !important;
    max-width: none !important;
    margin-left: auto !important;
    margin-right: auto !important;
    justify-content: center !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
}
.Topstory-mainColumn,
.QuestionWaiting-mainColumn {
    width: 100% !important;
    padding-left: var(--zem-pad-feed) !important;
    padding-right: var(--zem-pad-feed) !important;
    box-sizing: border-box !important;
}
`);
            }

            // 问题页（含全部回答与单回答页 + 吸底操作栏精确限宽）
            if (Config.get('menu_widescreenDisplayQuestion') && page === 'question') {
                chunks.push(`
.zem-shell-main { width: auto !important; max-width: 100% !important; }
${hideRightRail},
.Question-mainColumn + div,
.Question-sideColumn { display: none !important; }
.QuestionPage {
    width: var(--zem-width) !important;
    max-width: none !important;
    margin-left: auto !important;
    margin-right: auto !important;
    --container-main-column-padding-x: 0px !important;
    --container-main-column-width: var(--zem-width) !important;
}
.zem-q-header {
    width: 100% !important;
    padding-left: var(--zem-pad-question) !important;
    padding-right: var(--zem-pad-question) !important;
    box-sizing: border-box !important;
}
.zem-q-body {
    width: 100% !important;
    max-width: 100% !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    flex: 1 1 100% !important;
    box-sizing: border-box !important;
}
.QuestionWaiting-mainColumn { width: 100% !important; margin-right: 0 !important; }
.Question-mainColumn,
.ListShortcut {
    width: 100% !important;
    max-width: 100% !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    box-sizing: border-box !important;
}
.QuestionPage .Question-mainColumn .RichContent-actions.is-fixed {
    width: calc(var(--zem-width) - var(--zem-pad-question) * 2) !important;
    max-width: calc(var(--zem-width) - var(--zem-pad-question) * 2) !important;
    box-sizing: border-box !important;
}
.AuthorInfo { max-width: 100% !important; }
`);
            }

            // 搜索页 / 话题页 / 圈子页
            if (Config.get('menu_widescreenDisplaySearch') && (page === 'search' || page === 'topic')) {
                chunks.push(`
.zem-shell-main { width: auto !important; max-width: 100% !important; }
${hideRightRail},
.SearchMain + div,
.App-main > [data-za-detail-view-path-module="TopicItem"] > div:not(:first-child) { display: none !important; }
.Search-container,
.App-main > [data-za-detail-view-path-module="TopicItem"] {
    width: var(--zem-width) !important;
    max-width: none !important;
    margin-left: auto !important;
    margin-right: auto !important;
}
.SearchMain,
.zem-search-wrap,
.App-main > [data-za-detail-view-path-module="TopicItem"] > div:first-child {
    width: 100% !important;
    max-width: 100% !important;
    box-sizing: border-box !important;
}
.zem-search-wrap {
    padding-left: 0 !important;
    padding-right: 0 !important;
}
`);
            }

            // 收藏页
            if (Config.get('menu_widescreenDisplayCollection') && page === 'collection') {
                chunks.push(`
${hideRightRail},
.CollectionsDetailPage-mainColumn + div { display: none !important; }
.CollectionsDetailPage {
    width: var(--zem-width) !important;
    max-width: none !important;
    margin-left: auto !important;
    margin-right: auto !important;
}
.CollectionsDetailPage-mainColumn { width: 100% !important; box-sizing: border-box !important; }
`);
            }

            // 专栏文章页（适配新版 Post-content > article.Post-Main 与旧版 Post-Row）
            if (Config.get('menu_widescreenDisplayPost') && page === 'post') {
                chunks.push(`
.zem-shell-main { width: auto !important; max-width: 100% !important; }
${hideRightRail},
.zem-post-side,
.Post-Row-Content-right,
.Post-SideActions { display: none !important; }
.zem-post-row { justify-content: center !important; }
.Post-Row-Content,
.Post-Row-Content-left,
.zem-post-main,
.Post-content article.Post-Main,
.Post-content .Post-Header,
.Post-content .Post-RichTextContainer,
.Post-content .RichContent-actions {
    width: var(--zem-width) !important;
    max-width: none !important;
    box-sizing: border-box !important;
}
`);
            }

            // 用户主页（兼容新版 #ProfileMain 与旧版 .Profile-main / .Profile-mainColumn）
            if (Config.get('menu_widescreenDisplayPeople') && page === 'people') {
                chunks.push(`
.zem-shell-main { width: auto !important; max-width: 100% !important; }
${hideRightRail},
.Profile-mainColumn + div,
[data-za-module="RightSideBar"],
.Profile-sideColumn { display: none !important; }
#ProfileHeader,
.Profile-main,
.zem-profile-wrap {
    width: var(--zem-width) !important;
    max-width: none !important;
    margin-left: auto !important;
    margin-right: auto !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    box-sizing: border-box !important;
}
#ProfileMain,
.Profile-mainColumn {
    width: 100% !important;
    max-width: 100% !important;
    box-sizing: border-box !important;
}
`);
            }

            return chunks.join('\n');
        }
    };

    // =========================================================================
    // Feature 3: 内容屏蔽引擎（类别、低赞低评、用户、关键词、评论、热榜重排）
    // =========================================================================
    let processedComments = new WeakSet();

    function toggleBlockedUser(name) {
        const list = Config.get('menu_customBlockUsers') || [];
        const exists = list.includes(name);
        const next = exists ? list.filter((u) => u !== name) : [...list, name];
        Config.set('menu_customBlockUsers', next);
        resetPipelineState();
        scheduleScan();
        showToast(exists ? `已取消屏蔽：${name}` : `已屏蔽用户：${name}`);
        return !exists;
    }

    function createBlockUserBtn(name) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'zhihu-em-block-user-btn';
        const sync = () => {
            const isBlocked = blockedUserSet.has(name);
            btn.textContent = isBlocked ? '取消屏蔽' : '屏蔽此人';
            btn.classList.toggle('is-blocked', isBlocked);
        };
        sync();
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleBlockedUser(name);
            sync();
        });
        return btn;
    }

    const contentFilterFeature = {
        id: 'content-filter',
        styles() {
            return `
/* 屏蔽用户按钮 */
.zhihu-em-block-user-btn {
    margin-left: 8px !important;
    padding: 0 10px !important;
    height: 30px !important;
    line-height: 28px !important;
    border-radius: 3px !important;
    font-size: 13px !important;
    cursor: pointer !important;
    border: 1px solid #e5e7eb !important;
    background: #f8fafc !important;
    color: #475569 !important;
}
.zhihu-em-block-user-btn:hover { border-color: #ef4444 !important; color: #ef4444 !important; }
.zhihu-em-block-user-btn.is-blocked { border-color: #ef4444 !important; color: #fff !important; background: #ef4444 !important; }
`;
        },
        resetState() {
            processedComments = new WeakSet();
        },
        shouldHideCard(info, ctx) {
            const { page } = ctx;
            const { card, titleText, author, upvotes, comments, kind, href } = info;

            // 1. 屏蔽指定类别
            if (kind === 'video' && Config.get('menu_blockTypeVideo') && ['home', 'follow', 'search', 'question'].includes(page)) {
                return true;
            }
            if (kind === 'article' && Config.get('menu_blockTypeArticle') && ['home', 'follow', 'search'].includes(page)) {
                return true;
            }
            if (kind === 'pin' && Config.get('menu_blockTypePin') && ['home', 'follow'].includes(page)) {
                return true;
            }
            if (page === 'follow') {
                if (Config.get('menu_blockTypeFollowAgree')) {
                    const byline = card.querySelector('.FeedSource-byline')?.textContent || '';
                    if (/赞同了/.test(byline)) return true;
                }
                if (Config.get('menu_blockTypeFollowQuestion')) {
                    const firstline = card.querySelector('.FeedSource-firstline')?.textContent || '';
                    if (/关注了/.test(firstline) || card.querySelector('[data-za-detail-view-path-module="QuestionItem"]')) {
                        return true;
                    }
                }
            }
            if (page === 'search' && location.search.includes('type=content')) {
                if (kind === 'topic' && Config.get('menu_blockTypeTopic')) return true;
                if (kind === 'market' && Config.get('menu_blockTypeSearch')) return true;
                if (Config.get('menu_blockTypeSearch') && card.querySelector('.RelevantQuery, .KfeCollection-PcCollegeCard-root')) {
                    return true;
                }
            }
            if (page === 'question' && Config.get('menu_blockYanXuan')) {
                if (card.querySelector('.KfeCollection-AnswerTopCard-Container, .KfeCollection-PurchaseBtn')) {
                    return true;
                }
            }

            // 2. 屏蔽低赞 / 低评
            let minUpvote = null;
            let minComment = null;
            if (page === 'home') {
                minUpvote = parseThreshold(Config.get('menu_blockLowUpvoteCount'));
                minComment = parseThreshold(Config.get('menu_blockLowCommentCount'));
            } else if (page === 'question') {
                minUpvote = parseThreshold(Config.get('menu_blockLowUpvoteCountQuestion'));
                minComment = parseThreshold(Config.get('menu_blockLowCommentCountQuestion'));
            } else if (page === 'follow') {
                minUpvote = parseThreshold(Config.get('menu_blockLowUpvoteCountFollow'));
                minComment = parseThreshold(Config.get('menu_blockLowCommentCountFollow'));
            }
            if (minUpvote !== null && upvotes !== null) {
                if (minUpvote === 0 ? upvotes === 0 : upvotes < minUpvote) return true;
            }
            if (minComment !== null && comments !== null) {
                if (minComment === 0 ? comments === 0 : comments < minComment) return true;
            }

            // 3. 屏蔽指定用户
            if (Config.get('menu_blockUsers') && author && blockedUserSet.has(author)) {
                return true;
            }

            // 4. 屏蔽指定关键词
            if (Config.get('menu_blockKeywords') && titleText && matchesBlockedKeyword(titleText)) {
                return true;
            }

            // 5. 热榜非问题杂项
            if (page === 'hot' && Config.get('menu_blockTypeLiveHot')) {
                if (card.classList.contains('HotItem') && !/\/question\/\d+/.test(href)) {
                    return true;
                }
            }

            return false;
        },
        onScan(ctx) {
            const { page } = ctx;

            // 热榜重排序号
            if (page === 'hot' && Config.get('menu_blockTypeLiveHot')) {
                let rank = 1;
                document.querySelectorAll('.HotList-list .HotItem').forEach((item) => {
                    if (item.hidden) return;
                    const rankEl = item.querySelector('.HotItem-index .HotItem-rank');
                    if (rankEl) rankEl.textContent = String(rank++);
                });
            }

            // 评论区屏蔽（用户 + 关键词）
            const blockUsers = Config.get('menu_blockUsers') && blockedUserSet.size > 0;
            const blockKw = Config.get('menu_blockKeywords') && Config.get('menu_blockKeywordsComment') && compiledKeywordRegexes.length > 0;
            if (blockUsers || blockKw) {
                const items = document.querySelectorAll('.CommentItemV2, div[data-id][class*="css-"] .CommentContent');
                for (const node of items) {
                    const container = node.classList.contains('CommentItemV2') ? node : node.closest('div[data-id]') || node.parentElement;
                    if (!container || processedComments.has(container)) continue;
                    processedComments.add(container);

                    if (blockUsers) {
                        const uname = container.querySelector('a[href*="/people/"], .UserLink-link')?.textContent?.trim();
                        if (uname && blockedUserSet.has(uname)) {
                            container.hidden = true;
                            continue;
                        }
                    }
                    if (blockKw) {
                        const bodyText = (container.querySelector('.CommentContent, .RichText')?.textContent || container.textContent || '').trim();
                        if (matchesBlockedKeyword(bodyText)) {
                            container.hidden = true;
                        }
                    }
                }
            }

            // 悬浮用户卡 & 他人用户主页注入「屏蔽此人」按钮
            if (Config.get('menu_blockUsers')) {
                document.querySelectorAll('.HoverCard-content').forEach((card) => {
                    const actions = card.querySelector('.MemberButtonGroup');
                    const name = card.querySelector('.UserLink-link')?.textContent?.trim();
                    if (actions && name && !actions.querySelector('.zhihu-em-block-user-btn')) {
                        actions.appendChild(createBlockUserBtn(name));
                    }
                });

                if (page === 'people') {
                    const actions = document.querySelector('#ProfileHeader .MemberButtonGroup, .ProfileHeader-contentFooter .MemberButtonGroup');
                    const name = document.querySelector('.ProfileHeader-name')?.textContent?.trim();
                    if (actions && name && !actions.querySelector('.zhihu-em-block-user-btn')) {
                        actions.appendChild(createBlockUserBtn(name));
                    }
                }
            }
        }
    };

    // =========================================================================
    // Feature 4: 卡片信息增强（类型徽章、直达问题、完整与置顶时间、默认/一键收起）
    // =========================================================================
    let processedTimes = new WeakSet();
    let processedRich = new WeakSet();

    const cardEnhanceFeature = {
        id: 'card-enhance',
        styles() {
            return `
/* 区分问题/文章/视频/想法标签（按实际字形像素实测校准） */
.zhihu_e_tips {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: auto !important;
    margin-right: 6px;
    padding: 4px 4px 4px 3.5px !important;
    border-radius: 4px;
    font-size: 12px !important;
    font-weight: 500;
    line-height: 1 !important;
    letter-spacing: 0 !important;
    text-indent: 0 !important;
    vertical-align: middle;
    transform: translateY(-1px);
    box-sizing: border-box;
    color: #fff;
    background: #0084ff;
}
.zhihu_e_tips[data-type="article"] { background: #10b981; }
.zhihu_e_tips[data-type="video"] { background: #f59e0b; }
.zhihu_e_tips[data-type="pin"] { background: #8b5cf6; }

/* 直达问题按钮 */
.zhihu_e_toQuestion {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: auto !important;
    margin-left: 8px;
    padding: 4px 6px !important;
    font-size: 12px !important;
    line-height: 1 !important;
    letter-spacing: 0 !important;
    border-radius: 4px;
    color: #0084ff !important;
    background: rgba(0, 132, 255, 0.1) !important;
    text-decoration: none !important;
    vertical-align: middle;
    transform: translateY(-1px);
    box-sizing: border-box;
}
.zhihu_e_toQuestion:hover { background: rgba(0, 132, 255, 0.2) !important; }

/* 一键收起按钮 */
.zhihu-em-collapse-btn {
    margin-left: 8px;
    padding: 0 10px;
    height: 30px;
    line-height: 28px;
    border: 1px solid #d3d7df;
    border-radius: 3px;
    background: transparent;
    color: #8590a6;
    font-size: 13px;
    cursor: pointer;
}
.zhihu-em-collapse-btn:hover { color: #175199; border-color: #175199; }
`;
        },
        resetState() {
            processedTimes = new WeakSet();
            processedRich = new WeakSet();
        },
        onCard(info, ctx) {
            const { page } = ctx;
            const { card, titleEl, href, kind } = info;

            // 1. 区分问题 / 文章 / 视频 / 想法标签
            if (Config.get('menu_typeTips') && titleEl && ['home', 'follow', 'search'].includes(page)) {
                const titleContainer = titleEl.closest('.ContentItem-title') || titleEl.parentElement;
                if (titleContainer && !titleContainer.querySelector('.zhihu_e_tips')) {
                    const typeMap = {
                        question: ['问题', 'question'],
                        article: ['文章', 'article'],
                        video: ['视频', 'video'],
                        pin: ['想法', 'pin']
                    };
                    const hit = typeMap[kind];
                    if (hit) {
                        titleEl.insertAdjacentHTML('beforebegin', `<span class="zhihu_e_tips" data-type="${hit[1]}">${hit[0]}</span>`);
                    }
                }
            }

            // 2. 直达问题按钮
            if (Config.get('menu_toQuestion') && titleEl && /\/question\/\d+\/answer\/\d+/.test(href)) {
                const titleContainer = titleEl.closest('.ContentItem-title') || titleEl.parentElement;
                if (titleContainer && !titleContainer.querySelector('.zhihu_e_toQuestion')) {
                    const qUrl = href.replace(/\/answer\/\d+.*$/, '');
                    titleEl.insertAdjacentHTML(
                        'afterend',
                        `<a class="zhihu_e_toQuestion" href="${escapeHtml(qUrl)}" target="_blank" rel="noopener noreferrer">直达问题</a>`
                    );
                }
            }

            // 3. 默认收起已展开回答
            if (Config.get('menu_defaultCollapsedAnswer') && (page === 'question' || page === 'home' || page === 'follow')) {
                if (!card.dataset.zemDefaultCollapsed) {
                    const collapseBtn = card.querySelector('button.ContentItem-rightButton');
                    if (collapseBtn && /收起/.test(collapseBtn.textContent || '')) {
                        card.dataset.zemDefaultCollapsed = '1';
                        collapseBtn.click();
                    }
                }
            }
        },
        onScan(ctx) {
            const { page } = ctx;

            // 一键收起按钮：缓存已检查的展开 RichContent，先批量读高度再批量写 DOM，避免强制回流
            if (Config.get('menu_collapsedAnswer')) {
                const pendingRich = [];
                document.querySelectorAll('.RichContent:not(.is-collapsed)').forEach((rich) => {
                    if (processedRich.has(rich)) return;
                    processedRich.add(rich);
                    const actions = rich.querySelector('.ContentItem-actions');
                    if (!actions) return;
                    const nativeCollapse = actions.querySelector('button.ContentItem-rightButton');
                    const customBtn = actions.querySelector('.zhihu-em-collapse-btn');
                    if (nativeCollapse) {
                        if (customBtn) customBtn.remove();
                        return;
                    }
                    if (!customBtn) pendingRich.push({ rich, actions });
                });
                const toInject = pendingRich.filter(({ rich }) => rich.offsetHeight > 420);
                for (const { rich, actions } of toInject) {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'zhihu-em-collapse-btn';
                    btn.textContent = '收起';
                    btn.addEventListener('click', () => {
                        const card = rich.closest('.TopstoryItem, .List-item, .Card, .ContentItem') || rich;
                        const realBtn = card.querySelector('button.ContentItem-rightButton');
                        if (realBtn) realBtn.click();
                        else card.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    });
                    actions.appendChild(btn);
                }
            }

            // 常规回答/信息流完整时间与置顶时间（专栏页由 pageEnhanceFeature 单独处理）
            if (page === 'post') return;
            const timeTasks = [];
            document.querySelectorAll('.ContentItem-time').forEach((t) => {
                if (processedTimes.has(t)) return;
                processedTimes.add(t);
                const item = Config.get('menu_publishTop') ? t.closest('.ContentItem') : null;
                const meta = item?.querySelector('.ContentItem-meta, .AuthorInfo') || null;
                const needTop = Boolean(meta && !meta.querySelector('.zem-top-time'));
                const hideOrig = needTop && item ? item.offsetHeight < 600 : false;
                timeTasks.push({ t, meta, needTop, hideOrig });
            });

            for (const { t, meta, needTop, hideOrig } of timeTasks) {
                const link = t.querySelector('a');
                const tooltip = link?.dataset?.tooltip;
                if (link && tooltip) {
                    if (t.textContent.includes('发布于') && !t.textContent.includes('编辑于')) {
                        link.textContent = tooltip;
                    } else if (!t.textContent.includes('发布于') && t.textContent.includes('编辑于')) {
                        link.textContent = `${tooltip} ，${link.textContent}`;
                    }
                }
                if (needTop && meta) {
                    const clone = t.cloneNode(true);
                    clone.classList.add('zem-top-time');
                    clone.style.padding = '0';
                    clone.style.marginTop = '4px';
                    if (hideOrig) t.style.display = 'none';
                    meta.insertAdjacentElement('beforeend', clone);
                }
            }
        }
    };

    // =========================================================================
    // Feature 5: 问题页 & 专栏页专属增强（已适配新版问题页头部 DOM）
    // =========================================================================
    let attemptedAuthorPath = '';

    function getQuestionHeaderCard() {
        const tagged = document.querySelector('.zem-q-header');
        if (tagged) return tagged;
        const qPage = document.querySelector('.QuestionPage');
        const h1 = qPage?.querySelector('h1');
        if (!h1) return null;
        let cur = h1;
        while (cur && cur.parentElement !== qPage) cur = cur.parentElement;
        return cur?.tagName === 'DIV' ? cur : null;
    }

    function injectQuestionAuthor(forceRetry = false) {
        if (document.querySelector('.zem-question-author, .BrandQuestionSymbol, .QuestionAuthor, .SpecialQuestionAuthor')) {
            return;
        }
        const qidMatch = location.pathname.match(/\/question\/(\d+)/);
        if (!qidMatch) return;
        const pathKey = qidMatch[1];
        if (!forceRetry && attemptedAuthorPath === pathKey) return;

        const initEl = document.querySelector('#js-initialData');
        const legacyTopics = document.querySelector('.QuestionHeader-topics');
        const headerCard = legacyTopics ? null : getQuestionHeaderCard();
        if (!initEl || (!legacyTopics && !headerCard)) return;

        attemptedAuthorPath = pathKey;
        let author = null;
        try {
            const data = JSON.parse(initEl.textContent);
            author = data?.initialState?.entities?.questions?.[pathKey]?.author || null;
        } catch {
            return;
        }
        if (!author?.name) return;

        const profileUrl = author.urlToken ? `/people/${encodeURIComponent(author.urlToken)}` : 'javascript:void(0)';
        const avatarHtml = author.avatarUrl
            ? `<img class="zem-qa-avatar" src="${escapeHtml(author.avatarUrl)}" alt="">`
            : '';
        const html = `
<div class="zem-question-author" title="提问者">
    <a class="zem-qa-link" href="${profileUrl}" target="_blank" rel="noopener noreferrer">
        ${avatarHtml}
        <span class="zem-qa-name">${escapeHtml(author.name)}</span>
    </a>
    <span class="zem-qa-badge">提问</span>
</div>`;

        if (legacyTopics) {
            legacyTopics.insertAdjacentHTML('beforebegin', html);
            return;
        }
        const firstTagWrap = headerCard.querySelector('.Tag')?.parentElement;
        const h1 = headerCard.querySelector('h1');
        if (firstTagWrap && firstTagWrap !== headerCard) {
            firstTagWrap.insertAdjacentHTML('beforebegin', html);
        } else if (h1) {
            h1.insertAdjacentHTML('beforebegin', html);
        }
    }

    function injectQuestionTime() {
        if (document.querySelector('.QuestionTime-xiu')) return;
        const created = document.querySelector('.QuestionPage > meta[itemprop="dateCreated"]')?.content;
        const modified = document.querySelector('.QuestionPage > meta[itemprop="dateModified"]')?.content;
        if (!created && !modified) return;

        const parts = [];
        if (created) parts.push(`创建于 ${formatUTC8(created)}`);
        if (modified && modified !== created) parts.push(`最后编辑于 ${formatUTC8(modified)}`);
        if (parts.length === 0) return;

        const html = `<div class="QuestionTime-xiu">${escapeHtml(parts.join(' · '))}</div>`;

        const legacySide = document.querySelector('.QuestionPage .QuestionHeader-side');
        if (legacySide) {
            legacySide.insertAdjacentHTML('beforeend', html);
            return;
        }
        const headerCard = getQuestionHeaderCard();
        if (headerCard) {
            headerCard.insertAdjacentHTML('beforeend', html);
        }
    }

    function expandQuestionDescription() {
        if (!Config.get('menu_questionRichTextMore')) return;
        const moreBtn = document.querySelector('.QuestionRichText-more');
        if (moreBtn) moreBtn.click();
    }

    function setupQuestionInvitationCollapse() {
        const content = document.querySelector('.QuestionInvitation-content');
        const title = document.querySelector('.QuestionInvitation-title');
        if (!content || !title || title.dataset.zemBound) return;
        title.dataset.zemBound = '1';
        content.style.display = 'none';
        title.insertAdjacentHTML('beforeend', '<span style="cursor:pointer;font-size:14px;color:#919aae;"> 展开/折叠</span>');
        const topbar = title.closest('.Topbar') || title;
        topbar.style.cursor = 'pointer';
        topbar.addEventListener('click', () => {
            content.style.display = content.style.display === 'none' ? '' : 'none';
        });
    }

    function enhancePostTimestamp() {
        const t = document.querySelector('.ContentItem-time:not(.zem-time)');
        if (!t) return;
        t.classList.add('zem-time');
        if (t.textContent.includes('编辑于')) {
            const editedText = t.textContent;
            t.click();
            if (!t.textContent.includes(editedText)) {
                t.textContent = `${t.textContent} ，${editedText}`;
            }
        }
        if (Config.get('menu_publishTop')) {
            const header = document.querySelector('.Post-Header');
            if (header && !header.querySelector('.zem-top-time')) {
                const clone = t.cloneNode(true);
                clone.classList.add('zem-top-time');
                clone.style.padding = '0';
                clone.style.marginTop = '6px';
                header.insertAdjacentElement('beforeend', clone);
            }
        }
    }

    const pageEnhanceFeature = {
        id: 'page-enhance',
        styles() {
            return `
/* 问题页提问者与创建/编辑时间（兼容新版问题标题卡） */
.zem-question-author {
    display: inline-flex;
    align-items: center;
    align-self: center;
    gap: 6px;
    margin: 0 12px 6px 0;
    padding-right: 12px;
    border-right: 1px solid #e5e7eb;
    font-size: 13px;
    color: #555e70;
    line-height: 1;
}
.zem-qa-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: inherit !important;
    text-decoration: none !important;
    font-weight: 500;
}
.zem-qa-link:hover { color: #0084ff !important; }
.zem-qa-avatar {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    object-fit: cover;
}
.zem-qa-badge {
    padding: 1px 6px;
    border-radius: 3px;
    font-size: 11px;
    line-height: 1.5;
    color: #64748b;
    background: rgba(100, 116, 139, 0.12);
}
.QuestionTime-xiu {
    margin-top: 10px;
    font-size: 12.5px;
    color: #8590a6;
    line-height: 1.5;
}
`;
        },
        onMount(ctx) {
            attemptedAuthorPath = '';
            const cleanups = [];
            if (ctx.page === 'question') {
                const run = (retry = false) => {
                    tagLayoutShell();
                    injectQuestionAuthor(retry);
                    injectQuestionTime();
                    expandQuestionDescription();
                    setupQuestionInvitationCollapse();
                };
                run(false);
                const timer = setTimeout(() => run(true), 900);
                cleanups.push(() => clearTimeout(timer));
            }
            return cleanups;
        },
        onScan(ctx) {
            if (ctx.page === 'post') {
                enhancePostTimestamp();
            } else if (ctx.page === 'question') {
                injectQuestionAuthor(false);
                injectQuestionTime();
            }
        }
    };

    // =========================================================================
    // Feature 6: 全局交互与页面净化（原图、直链、去直达词、自动隐藏顶栏、空白点击）
    // =========================================================================
    function upgradeImageToOriginal(img) {
        if (
            !img ||
            img.tagName !== 'IMG' ||
            img.dataset.originalXiu === 'true' ||
            img.classList.contains('comment_sticker') ||
            img.classList.contains('Avatar')
        ) {
            return;
        }
        const orig = img.dataset.original;
        const token = img.dataset.originalToken;
        if (!orig || !token || !img.dataset.lazyStatus) return;
        try {
            const host = orig.split('/')[2];
            if (host) {
                img.src = `https://${host}/${token}.webp`;
                img.dataset.originalXiu = 'true';
            }
        } catch { /* ignore */ }
    }

    function isBlankSideClick(e) {
        const target = e.target;
        if (!target || !(target instanceof Element)) return false;
        // 绝不拦截设置面板、弹窗、顶栏或卡片内部点击
        if (target.closest(`#${MODAL_ID}, header, [role="dialog"], .Modal-wrapper, .Popover-content`)) {
            return false;
        }
        // 1. 命中已知外层容器时直接允许
        if (
            target.matches(
                '.Topstory-container, .Topstory, .QuestionPage, .Question-main, .Search-container, .Post-content, main.App-main, body'
            )
        ) {
            return true;
        }
        // 2. 新版知乎外层壳（div:has(> aside nav):has(main.App-main)）或主卡片左右边界之外的空白背景
        const mainCard = document.querySelector(
            '.Topstory-mainColumn, .QuestionPage, .SearchMain, .CollectionsDetailPage, article.Post-Main, #ProfileMain'
        );
        if (mainCard) {
            const rect = mainCard.getBoundingClientRect();
            if (rect.width > 0 && (e.clientX < rect.left - 8 || e.clientX > rect.right + 8)) {
                return !target.closest('a, button, input, textarea, .Card, .ContentItem, aside nav');
            }
        }
        return false;
    }

    const interactionCleanFeature = {
        id: 'interaction-clean',
        styles() {
            const chunks = [`
/* 顶栏自动隐藏平滑过渡 */
header.LeanAppHeaderBar,
header.AppHeader {
    transition: transform 0.22s ease !important;
}
header.zhihu-em-header-hidden {
    transform: translateY(-100%) !important;
}
`];
            if (Config.get('menu_cleanSearch')) {
                chunks.push(`
.AutoComplete-group > .SearchBar-label:not(.SearchBar-label--history),
.AutoComplete-group > [id^="AutoComplete2-topSearch-"],
.AutoComplete-group > [id^="AutoComplete3-topSearch-"] { display: none !important; }
`);
            }
            return chunks.join('\n');
        },
        onMount() {
            const cleanups = [];

            // 1. 向下滚动自动隐藏顶栏
            const headers = () => document.querySelectorAll('header.LeanAppHeaderBar, header.AppHeader');
            if (!Config.get('menu_hideTitle')) {
                headers().forEach((h) => h.classList.remove('zhihu-em-header-hidden'));
            } else {
                let lastY = window.scrollY;
                const onScroll = () => {
                    const y = window.scrollY;
                    const hide = y > 120 && y > lastY + 8;
                    const show = y <= 80 || y < lastY - 8;
                    if (hide) headers().forEach((h) => h.classList.add('zhihu-em-header-hidden'));
                    else if (show) headers().forEach((h) => h.classList.remove('zhihu-em-header-hidden'));
                    lastY = y;
                };
                window.addEventListener('scroll', onScroll, { passive: true });
                cleanups.push(() => {
                    window.removeEventListener('scroll', onScroll);
                    headers().forEach((h) => h.classList.remove('zhihu-em-header-hidden'));
                });
            }

            // 2. 净化搜索框默认推荐词
            if (Config.get('menu_cleanSearch')) {
                const input = document.querySelector('.SearchBar-input > input, .SearchBar input');
                if (input) {
                    input.placeholder = '';
                    const obs = new MutationObserver(() => {
                        if (input.placeholder !== '') input.placeholder = '';
                    });
                    obs.observe(input, { attributes: true, attributeFilter: ['placeholder'] });
                    cleanups.push(() => obs.disconnect());
                }
            }

            // 3. 净化标签页标题私信/消息提醒
            if (Config.get('menu_cleanTitles')) {
                const titleEl = document.head?.querySelector('title');
                if (titleEl) {
                    const strip = () => {
                        const cleaned = titleEl.textContent.replace(
                            /^\(\d+\s*(?:条?私信|条?消息)\s*[/／]?\s*\d*\s*(?:条?私信|条?消息)?\)\s*/,
                            ''
                        );
                        if (cleaned !== titleEl.textContent) titleEl.textContent = cleaned;
                    };
                    strip();
                    const obs = new MutationObserver(strip);
                    obs.observe(titleEl, { childList: true, characterData: true, subtree: true });
                    cleanups.push(() => obs.disconnect());
                }
            }

            return cleanups;
        },
        onScan() {
            // 1. 高清无水印原图
            document.querySelectorAll(
                'img[data-original][data-original-token][data-lazy-status]:not([data-original-xiu]):not(.comment_sticker):not(.Avatar)'
            ).forEach(upgradeImageToOriginal);

            // 2. 默认站外直链
            document.querySelectorAll(
                'a.external[href*="link.zhihu.com/?target="], a.LinkCard[href*="link.zhihu.com/?target="]:not(.MCNLinkCard):not(.ZVideoLinkCard):not(.ADLinkCardContainer)'
            ).forEach((a) => {
                const idx = a.href.indexOf('link.zhihu.com/?target=');
                if (idx > -1) {
                    try {
                        a.href = decodeURIComponent(a.href.slice(idx + 23));
                    } catch { /* ignore */ }
                }
            });

            // 3. 移除高亮链接（知乎直达词，精准排除侧栏/顶栏的直答入口）
            if (Config.get('menu_cleanHighlightLink')) {
                document.querySelectorAll(
                    'a[data-za-not-track-link][href^="https://zhida.zhihu.com/search?"], a.RichContent-EntityWord'
                ).forEach((a) => {
                    const text = a.textContent || '';
                    const parent = a.parentElement;
                    if (parent && parent.tagName === 'SPAN' && parent.childNodes.length <= 2) {
                        parent.replaceWith(text);
                    } else {
                        a.replaceWith(text);
                    }
                });
            }
        },
        onBindGlobal() {
            // 单击两侧空白处 -> 收起当前视口内展开的回答/评论
            document.addEventListener('click', (e) => {
                if (!Config.get('menu_collapsedNowAnswer')) return;
                if (e.button !== 0 || !isBlankSideClick(e)) return;
                const btns = document.querySelectorAll('button.ContentItem-rightButton');
                for (const btn of btns) {
                    if (/收起/.test(btn.textContent || '') && isElementInViewport(btn)) {
                        btn.click();
                        return;
                    }
                }
            });

            // 右键两侧空白处 -> 平滑回到顶部（注册在 window 捕获阶段，避免被页面或其他脚本截断冒泡）
            window.addEventListener('contextmenu', (e) => {
                if (!Config.get('menu_backToTop')) return;
                if (!isBlankSideClick(e)) return;
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, true);

            // 记录选中文本，便于油猴菜单一键加入屏蔽词
            document.addEventListener('mouseup', rememberSelection, { passive: true });
            document.addEventListener('selectionchange', rememberSelection, { passive: true });
        }
    };

    // =========================================================================
    // Core 4: Feature Registry, Style Engine & Unified DOM Pipeline
    // =========================================================================
    const FEATURES = [
        layoutThemeFeature,
        widescreenFeature,
        contentFilterFeature,
        cardEnhanceFeature,
        pageEnhanceFeature,
        interactionCleanFeature
    ];

    const STYLE_ID = 'zhihu-em-style';

    let pendingStyleCss = '';

    function applyStyles() {
        const ctx = createContext();
        const css = FEATURES
            .map((f) => (typeof f.styles === 'function' ? f.styles(ctx) : ''))
            .filter(Boolean)
            .join('\n');

        let styleEl = document.getElementById(STYLE_ID);
        if (!styleEl) {
            const target = document.head || document.documentElement;
            if (!target) {
                pendingStyleCss = css;
                return;
            }
            styleEl = document.createElement('style');
            styleEl.id = STYLE_ID;
            target.appendChild(styleEl);
        }
        pendingStyleCss = '';
        styleEl.textContent = css;
    }

    function ensureStyleMounted() {
        if (!pendingStyleCss) return;
        const target = document.head || document.documentElement;
        if (!target) return;
        let styleEl = document.getElementById(STYLE_ID);
        if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.id = STYLE_ID;
            target.appendChild(styleEl);
        }
        styleEl.textContent = pendingStyleCss;
        pendingStyleCss = '';
    }

    let processedCards = new WeakSet();
    let mainObserver = null;
    let earlyTagObserver = null;
    let scanRafId = 0;
    let scanThrottleTimer = 0;
    let lastScanAt = 0;
    let pageCleanups = [];
    let globalBound = false;

    function resetPipelineState() {
        processedCards = new WeakSet();
        for (const f of FEATURES) {
            if (typeof f.resetState === 'function') f.resetState();
        }
    }

    function scheduleScan() {
        if (scanRafId || scanThrottleTimer) return;
        const elapsed = performance.now() - lastScanAt;
        const run = () => {
            scanRafId = requestAnimationFrame(() => {
                scanRafId = 0;
                lastScanAt = performance.now();
                runPipeline();
            });
        };
        if (elapsed >= 100) {
            run();
        } else {
            scanThrottleTimer = setTimeout(() => {
                scanThrottleTimer = 0;
                run();
            }, 100 - elapsed);
        }
    }

    function getCardSelector(page) {
        if (page === 'home' || page === 'follow') return '.TopstoryItem';
        if (page === 'hot') return '.HotList-list .HotItem';
        if (page === 'question') return '.List-item, .Card.AnswerCard';
        if (page === 'search') return '.SearchResult-Card, .List-item';
        return '';
    }

    function runPipeline() {
        tagLayoutShell();
        const ctx = createContext();
        const cardSelector = getCardSelector(ctx.page);

        if (cardSelector) {
            const cards = document.querySelectorAll(cardSelector);
            for (const card of cards) {
                if (processedCards.has(card)) continue;
                processedCards.add(card);

                const info = extractCardInfo(card, ctx.page);
                let hidden = false;
                for (const f of FEATURES) {
                    if (typeof f.shouldHideCard === 'function' && f.shouldHideCard(info, ctx)) {
                        card.hidden = true;
                        hidden = true;
                        break;
                    }
                }
                if (hidden) continue;

                for (const f of FEATURES) {
                    if (typeof f.onCard === 'function') f.onCard(info, ctx);
                }
            }
        }

        for (const f of FEATURES) {
            if (typeof f.onScan === 'function') f.onScan(ctx);
        }
    }

    function ensureShellTaggedSync() {
        if (!document.querySelector('.zem-shell-main')) {
            tagLayoutShell();
            return;
        }
        const page = getPageType();
        if (page === 'question' && (!document.querySelector('.zem-q-header') || !document.querySelector('.zem-q-body'))) {
            tagLayoutShell();
        } else if (page === 'search' && document.querySelector('.SearchMain') && !document.querySelector('.zem-search-wrap')) {
            tagLayoutShell();
        } else if (page === 'people' && document.querySelector('#ProfileMain') && !document.querySelector('.zem-profile-wrap')) {
            tagLayoutShell();
        } else if (page === 'post' && document.querySelector('.Post-content article.Post-Main') && !document.querySelector('.zem-post-main')) {
            tagLayoutShell();
        }
    }

    function startObserver() {
        if (mainObserver || !document.body) return;
        mainObserver = new MutationObserver((mutations) => {
            for (const m of mutations) {
                if (m.addedNodes.length > 0) {
                    // 同步补标壳层 class，防止 React 水合或 SPA 切页替换节点导致闪烁延迟
                    ensureShellTaggedSync();
                    scheduleScan();
                    return;
                }
            }
        });
        mainObserver.observe(document.body, { childList: true, subtree: true });
    }

    // document-start 极早护航：监听 document（即使 documentElement 尚未创建也生效），在首帧绘制前注入 CSS 并同步打标壳层
    function startEarlyShellTagger() {
        if (earlyTagObserver) return;
        const onEarlyMutation = () => {
            ensureStyleMounted();
            ensureShellTaggedSync();
        };
        onEarlyMutation();
        earlyTagObserver = new MutationObserver(onEarlyMutation);
        earlyTagObserver.observe(document, { childList: true, subtree: true });
    }

    function cleanupPage() {
        for (const fn of pageCleanups) {
            try { fn(); } catch { /* ignore */ }
        }
        pageCleanups = [];
    }

    function mountPage() {
        cleanupPage();
        const ctx = createContext();
        for (const f of FEATURES) {
            if (typeof f.onMount === 'function') {
                const res = f.onMount(ctx);
                if (Array.isArray(res)) pageCleanups.push(...res);
            }
        }
    }

    function bindGlobalOnce() {
        if (globalBound) return;
        globalBound = true;
        for (const f of FEATURES) {
            if (typeof f.onBindGlobal === 'function') f.onBindGlobal();
        }
    }

    // =========================================================================
    // UI: Grouped Settings Modal & Minimal Menu
    // =========================================================================
    const MODAL_STYLE_ID = 'zhihu-em-modal-style';
    const MODAL_ID = 'zhihu-em-modal-overlay';
    let registeredMenuIds = [];
    let lastSelectedText = '';

    function rememberSelection() {
        const sel = window.getSelection?.()?.toString?.() || '';
        const cleaned = sel.replace(/\s+/g, ' ').trim();
        if (cleaned) lastSelectedText = cleaned;
    }

    function addSelectedKeyword() {
        rememberSelection();
        const text = lastSelectedText;
        if (!text) {
            showToast('请先在页面中选中要屏蔽的文字');
            return;
        }
        const current = Config.get('menu_customBlockKeywords') || [];
        if (current.includes(text)) {
            showToast(`「${text}」已在屏蔽词列表中`);
            return;
        }
        Config.set('menu_customBlockKeywords', [...current, text]);
        resetPipelineState();
        scheduleScan();
        showToast(`已添加屏蔽词：${text}`);
    }

    function registerMenu() {
        for (const id of registeredMenuIds) {
            try { GM_unregisterMenuCommand(id); } catch { /* ignore */ }
        }
        registeredMenuIds = [];

        registeredMenuIds.push(
            GM_registerMenuCommand('⚙️ 打开设置面板', () => openSettingsModal())
        );

        if (Config.get('menu_blockKeywords')) {
            registeredMenuIds.push(
                GM_registerMenuCommand('📌 添加选中文字到屏蔽词', () => addSelectedKeyword())
            );
        }
    }

    function ensureModalStyles() {
        if (document.getElementById(MODAL_STYLE_ID)) return;
        const s = document.createElement('style');
        s.id = MODAL_STYLE_ID;
        s.textContent = `
#${MODAL_ID} {
    position: fixed;
    inset: 0;
    z-index: 2147483646;
    background: rgba(15, 23, 42, 0.55);
    backdrop-filter: blur(2px);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    color: #1e293b;
}
.zem-dialog {
    width: min(720px, 94vw);
    max-height: 86vh;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
    display: flex;
    flex-direction: column;
    overflow: hidden;
}
.zem-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 20px;
    border-bottom: 1px solid #e2e8f0;
    background: #f8fafc;
}
.zem-title { font-size: 16px; font-weight: 600; color: #0f172a; }
.zem-version { margin-left: 8px; font-size: 12px; color: #64748b; font-weight: 400; }
.zem-close {
    width: 30px;
    height: 30px;
    border: none;
    background: transparent;
    border-radius: 6px;
    font-size: 20px;
    line-height: 1;
    color: #64748b;
    cursor: pointer;
}
.zem-close:hover { background: #e2e8f0; color: #0f172a; }
.zem-tabs {
    display: flex;
    gap: 4px;
    padding: 10px 20px 0;
    border-bottom: 1px solid #e2e8f0;
    background: #f8fafc;
}
.zem-tab {
    padding: 8px 14px;
    border: none;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: #475569;
    font-size: 13.5px;
    font-weight: 500;
    cursor: pointer;
}
.zem-tab:hover { color: #0084ff; }
.zem-tab.active { color: #0084ff; border-bottom-color: #0084ff; font-weight: 600; }
.zem-body { flex: 1; overflow-y: auto; padding: 16px 20px; }
.zem-pane { display: none; }
.zem-pane.active { display: block; }
.zem-group {
    margin-bottom: 16px;
    padding: 12px 14px;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    background: #fcfdff;
}
.zem-group-title { font-size: 13.5px; font-weight: 600; color: #0f172a; margin: 0 0 10px; }
.zem-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 8px 14px; }
.zem-check {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 13px;
    color: #334155;
    cursor: pointer;
    user-select: none;
}
.zem-check input { width: 15px; height: 15px; accent-color: #0084ff; cursor: pointer; }
.zem-row { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin-top: 10px; font-size: 13px; color: #334155; }
.zem-num-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 8px 14px; }
.zem-num-item { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; color: #334155; }
.zem-input {
    width: 86px;
    padding: 4px 8px;
    border: 1px solid #cbd5e1;
    border-radius: 5px;
    font-size: 13px;
    color: #0f172a;
    background: #fff;
}
.zem-input:focus,
.zem-textarea:focus {
    outline: none;
    border-color: #0084ff;
    box-shadow: 0 0 0 2px rgba(0, 132, 255, 0.15);
}
.zem-textarea {
    width: 100%;
    min-height: 76px;
    margin-top: 8px;
    padding: 8px 10px;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-size: 12.5px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    line-height: 1.5;
    color: #0f172a;
    background: #fff;
    resize: vertical;
    box-sizing: border-box;
}
.zem-hint { margin: 6px 0 0; font-size: 12px; color: #64748b; line-height: 1.5; }
.zem-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    border-top: 1px solid #e2e8f0;
    background: #f8fafc;
}
.zem-btn {
    padding: 7px 16px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    border: 1px solid #cbd5e1;
    background: #fff;
    color: #334155;
}
.zem-btn:hover { background: #f1f5f9; }
.zem-btn-primary { border-color: #0084ff; background: #0084ff; color: #fff; }
.zem-btn-primary:hover { background: #006ce6; }
`;
        (document.head || document.documentElement).appendChild(s);
    }

    function openSettingsModal() {
        ensureModalStyles();
        document.getElementById(MODAL_ID)?.remove();

        const overlay = document.createElement('div');
        overlay.id = MODAL_ID;

        const chk = (key, label) => `
            <label class="zem-check">
                <input type="checkbox" data-key="${key}" ${Config.get(key) ? 'checked' : ''}>
                <span>${escapeHtml(label)}</span>
            </label>`;

        const num = (key, label, placeholder = '留空不限') => `
            <label class="zem-num-item">
                <span>${escapeHtml(label)}</span>
                <input class="zem-input" type="number" min="0" data-key="${key}" value="${escapeHtml(Config.get(key))}" placeholder="${placeholder}">
            </label>`;

        const usersList = (Config.get('menu_customBlockUsers') || []).join('\n');
        const keywordsList = (Config.get('menu_customBlockKeywords') || []).join('\n');

        overlay.innerHTML = `
<div class="zem-dialog" role="dialog" aria-modal="true" aria-label="知乎增强美化设置">
    <div class="zem-header">
        <div>
            <span class="zem-title">知乎增强美化 · 设置</span>
            <span class="zem-version">v${SCRIPT_VERSION}</span>
        </div>
        <button class="zem-close" type="button" title="关闭">&times;</button>
    </div>
    <div class="zem-tabs">
        <button class="zem-tab active" type="button" data-tab="appearance">外观与排版</button>
        <button class="zem-tab" type="button" data-tab="blocking">内容屏蔽</button>
        <button class="zem-tab" type="button" data-tab="interaction">交互效率</button>
        <button class="zem-tab" type="button" data-tab="enhance">信息增强</button>
    </div>
    <div class="zem-body">
        <div class="zem-pane active" data-pane="appearance">
            <div class="zem-group">
                <div class="zem-group-title">宽屏显示（按页面控制）</div>
                <div class="zem-grid">
                    ${chk('menu_widescreenDisplayIndex', '首页 / 关注 / 热榜')}
                    ${chk('menu_widescreenDisplayQuestion', '问题页')}
                    ${chk('menu_widescreenDisplaySearch', '搜索页 / 话题页')}
                    ${chk('menu_widescreenDisplayCollection', '收藏页')}
                    ${chk('menu_widescreenDisplayPost', '专栏文章页')}
                    ${chk('menu_widescreenDisplayPeople', '用户主页')}
                </div>
                <div class="zem-row">
                    <span>宽屏内容宽度 (px)：</span>
                    <input class="zem-input" type="number" min="600" max="2400" step="20" data-key="menu_widescreenDisplayWidth" value="${escapeHtml(Config.get('menu_widescreenDisplayWidth'))}">
                    <span class="zem-hint" style="margin:0;">默认 1000，保存后立即生效</span>
                </div>
            </div>
            <div class="zem-group">
                <div class="zem-group-title">字体大小（留空则使用知乎默认）</div>
                <div class="zem-num-grid">
                    <label class="zem-num-item">
                        <span>正文字号 (px)</span>
                        <input class="zem-input" type="number" min="12" max="30" step="1" data-key="menu_fontSizeBody" value="${escapeHtml(Config.get('menu_fontSizeBody'))}" placeholder="默认">
                    </label>
                    <label class="zem-num-item">
                        <span>标题字号 (px)</span>
                        <input class="zem-input" type="number" min="14" max="36" step="1" data-key="menu_fontSizeTitle" value="${escapeHtml(Config.get('menu_fontSizeTitle'))}" placeholder="默认">
                    </label>
                </div>
                <p class="zem-hint">推荐正文 16~18px、标题 19~22px；保存后立即生效，不影响按钮、标签与设置面板。</p>
            </div>
            <div class="zem-group">
                <div class="zem-group-title">界面精简与质感</div>
                <div class="zem-grid">
                    ${chk('menu_hideLeftSidebar', '隐藏新版左侧导航栏')}
                    ${chk('menu_classicCardShadow', '经典卡片浮起质感（灰底白卡阴影）')}
                    ${chk('menu_picHeight', '限制图片最大高度 (500px)')}
                    ${chk('menu_postimg', '隐藏文章开头大图/封面')}
                    ${chk('menu_hideTitle', '向下滚动时自动隐藏顶栏')}
                </div>
            </div>
        </div>

        <div class="zem-pane" data-pane="blocking">
            <div class="zem-group">
                <div class="zem-group-title">屏蔽指定类别</div>
                <div class="zem-grid">
                    ${chk('menu_blockTypeVideo', '视频（首页/搜索/问题/关注）')}
                    ${chk('menu_blockTypeArticle', '文章（首页/搜索/关注）')}
                    ${chk('menu_blockTypePin', '想法（首页/关注）')}
                    ${chk('menu_blockTypeFollowAgree', '赞同了XX（关注页）')}
                    ${chk('menu_blockTypeFollowQuestion', '关注了XX（关注页）')}
                    ${chk('menu_blockTypeTopic', '话题（搜索页）')}
                    ${chk('menu_blockTypeSearch', '杂志/盐选/相关搜索（搜索页）')}
                    ${chk('menu_blockYanXuan', '盐选内容（问题页）')}
                    ${chk('menu_blockTypeLiveHot', '热榜非问题杂项/直播/广告')}
                </div>
            </div>
            <div class="zem-group">
                <div class="zem-group-title">屏蔽低赞 / 低评（留空则不限制）</div>
                <div class="zem-num-grid">
                    ${num('menu_blockLowUpvoteCount', '首页 · 最低赞同数')}
                    ${num('menu_blockLowCommentCount', '首页 · 最低评价数')}
                    ${num('menu_blockLowUpvoteCountQuestion', '问题页 · 最低赞同数')}
                    ${num('menu_blockLowCommentCountQuestion', '问题页 · 最低评价数')}
                    ${num('menu_blockLowUpvoteCountFollow', '关注页 · 最低赞同数')}
                    ${num('menu_blockLowCommentCountFollow', '关注页 · 最低评价数')}
                </div>
                <p class="zem-hint">例如填 0 会屏蔽 0 赞/0 评内容；填 20 会屏蔽低于 20 的回答或文章。</p>
            </div>
            <div class="zem-group">
                <div class="zem-group-title">屏蔽指定用户（共 ${(Config.get('menu_customBlockUsers') || []).length} 人）</div>
                <div class="zem-grid">
                    ${chk('menu_blockUsers', '启用屏蔽指定用户（同时在用户卡/主页注入屏蔽按钮）')}
                </div>
                <textarea class="zem-textarea" data-list-key="menu_customBlockUsers" placeholder="每行一个用户名，也支持 | 分隔">${escapeHtml(usersList)}</textarea>
            </div>
            <div class="zem-group">
                <div class="zem-group-title">屏蔽指定关键词（共 ${(Config.get('menu_customBlockKeywords') || []).length} 条）</div>
                <div class="zem-grid">
                    ${chk('menu_blockKeywords', '启用标题/内容关键词屏蔽')}
                    ${chk('menu_blockKeywordsComment', '同步屏蔽评论区关键词')}
                </div>
                <textarea class="zem-textarea" data-list-key="menu_customBlockKeywords" placeholder="每行一个关键词（支持正则表达式），也支持选中文字后从油猴菜单快速添加">${escapeHtml(keywordsList)}</textarea>
            </div>
        </div>

        <div class="zem-pane" data-pane="interaction">
            <div class="zem-group">
                <div class="zem-group-title">阅读与导航操作</div>
                <div class="zem-grid" style="grid-template-columns: 1fr;">
                    ${chk('menu_defaultCollapsedAnswer', '默认收起回答（进入页面自动折叠展开中的回答）')}
                    ${chk('menu_collapsedAnswer', '一键收起回答/评论（仅在展开长内容且缺少原生收起按钮时显示）')}
                    ${chk('menu_collapsedNowAnswer', '快捷收起回答/评论（单击页面两侧空白处）')}
                    ${chk('menu_backToTop', '快捷回到顶部（右键单击页面两侧空白处）')}
                </div>
            </div>
        </div>

        <div class="zem-pane" data-pane="enhance">
            <div class="zem-group">
                <div class="zem-group-title">页面信息与净化</div>
                <div class="zem-grid">
                    ${chk('menu_cleanHighlightLink', '移除高亮链接（直达词）')}
                    ${chk('menu_cleanSearch', '净化搜索框默认词与热门搜索')}
                    ${chk('menu_cleanTitles', '净化标签页标题私信/消息提醒')}
                    ${chk('menu_questionRichTextMore', '自动展开问题描述')}
                    ${chk('menu_publishTop', '置顶显示发布/编辑时间')}
                    ${chk('menu_typeTips', '区分问题 / 文章 / 视频标签')}
                    ${chk('menu_toQuestion', '搜索与信息流显示「直达问题」按钮')}
                </div>
                <p class="zem-hint">以下基础增强默认常驻开启：高清无水印原图、站外直链、问题作者与创建/编辑时间、默认折叠邀请、屏蔽信息流广告、解除盐选复制限制。</p>
            </div>
        </div>
    </div>
    <div class="zem-footer">
        <span class="zem-hint" style="margin:0;">样式与屏蔽规则保存后即时应用，部分已移除项如需恢复请刷新页面。</span>
        <div style="display:flex;gap:8px;">
            <button class="zem-btn" type="button" data-action="cancel">取消</button>
            <button class="zem-btn zem-btn-primary" type="button" data-action="save">保存并应用</button>
        </div>
    </div>
</div>`;

        overlay.querySelectorAll('.zem-tab').forEach((btn) => {
            btn.addEventListener('click', () => {
                overlay.querySelectorAll('.zem-tab').forEach((b) => b.classList.remove('active'));
                overlay.querySelectorAll('.zem-pane').forEach((p) => p.classList.remove('active'));
                btn.classList.add('active');
                overlay.querySelector(`.zem-pane[data-pane="${btn.dataset.tab}"]`)?.classList.add('active');
            });
        });

        const onKeyDown = (e) => {
            if (e.key === 'Escape') close();
        };
        const close = () => {
            document.removeEventListener('keydown', onKeyDown);
            overlay.remove();
        };

        document.addEventListener('keydown', onKeyDown);
        overlay.querySelector('.zem-close').addEventListener('click', close);
        overlay.querySelector('[data-action="cancel"]').addEventListener('click', close);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) close();
        });

        overlay.querySelector('[data-action="save"]').addEventListener('click', () => {
            overlay.querySelectorAll('input[type="checkbox"][data-key]').forEach((el) => {
                Config.set(el.dataset.key, el.checked);
            });
            overlay.querySelectorAll('input[type="number"][data-key]').forEach((el) => {
                const key = el.dataset.key;
                const raw = el.value.trim();
                if (key === 'menu_widescreenDisplayWidth') {
                    Config.set(key, String(Math.max(600, Number(raw) || 1000)));
                } else if (key === 'menu_fontSizeBody') {
                    Config.set(key, raw ? String(Math.min(30, Math.max(12, Math.round(Number(raw) || 15)))) : '');
                } else if (key === 'menu_fontSizeTitle') {
                    Config.set(key, raw ? String(Math.min(36, Math.max(14, Math.round(Number(raw) || 18)))) : '');
                } else {
                    Config.set(key, raw);
                }
            });
            overlay.querySelectorAll('textarea[data-list-key]').forEach((el) => {
                const items = el.value
                    .split(/[\r\n|]+/)
                    .map((s) => s.trim())
                    .filter(Boolean);
                Config.set(el.dataset.listKey, items);
            });

            close();
            applyStyles();
            registerMenu();
            resetPipelineState();
            mountPage();
            scheduleScan();
            showToast('设置已保存并应用');
        });

        document.body.appendChild(overlay);
    }

    // =========================================================================
    // Bootstrap
    // =========================================================================
    Config.init();
    applyStyles(); // document-start 立即注入零 :has() 纯 class CSS
    bindGlobalOnce(); // document-start 尽早注册全局交互委托
    startEarlyShellTagger(); // 首帧前同步打标壳层 class，防止闪烁

    function onDomReady() {
        if (earlyTagObserver) {
            earlyTagObserver.disconnect();
            earlyTagObserver = null;
        }
        tagLayoutShell();
        applyStyles();
        registerMenu();
        bindUrlChange(() => {
            tagLayoutShell();
            applyStyles();
            resetPipelineState();
            mountPage();
            scheduleScan();
        });
        mountPage();
        runPipeline();
        startObserver();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', onDomReady, { once: true });
    } else {
        onDomReady();
    }
})();
