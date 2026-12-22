// Early UI preference bootstrap. Kept in the external file so JavaScript is never rendered as page text.
try {
  const d = document.documentElement;
  const l = localStorage.getItem("arMd.lang");
  const th = localStorage.getItem("arMd.theme");
  if (l === "en") { d.lang = "en"; d.dir = "ltr"; }
  if (th === "dark" || (!th && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches)) {
    d.setAttribute("data-theme", "dark");
  }
} catch (_) {}

(() => {
        "use strict";

        /* ================= Translations ================= */
        const I18N = {
          en: {
            drafts: "Drafts",
            newDraft: "+ New",
            renameDraft: "Rename",
            deleteDraft: "Delete draft",
            deleteTitle: "Delete this draft?",
            deleteWarning: "This removes the draft and all its previous versions from this browser. This cannot be undone.",
            deleted: "Draft deleted",
            deleteChanged: "This draft changed or was deleted in another tab. Refresh the page and review it before deleting.",
            history: "History",
            moreTools: "More tools",
            lessTools: "Fewer tools",
            draftName: "Draft name",
            renameSave: "Save name",
            cancel: "Cancel",
            close: "Close",
            historyTitle: "Previous versions",
            historyHint: "Up to 20 versions are kept in this browser. Restoring also saves your current text.",
            noHistory: "No previous versions yet. Versions appear as you edit.",
            restore: "Restore this version",
            restored: "Version restored; your previous text is kept in history.",
            saveError: "Not saved — download a copy to protect your work.",
            saving: "Saving…",
            localOnly: "Only in this browser",
            defaultDraft: "Untitled draft",
            conflict: "Concurrent copy",
            conflictNotice: "Another tab changed this draft. Your edits were saved as a separate copy.",
            storageUnavailable: "Browser storage is unavailable or damaged. Download your work before closing this tab.",
            nameRequired: "Enter a draft name.",

            title: "سَطر",
            viewEditor: "Editor",
            viewSplit: "Split",
            viewPreview: "Preview",
            file: "File",
            open: "Open file… (Ctrl+O)",
            dlMd: "Download .md (Ctrl+S)",
            dlHtml: "Download .html",
            print: "Export PDF / Print",
            copyMd: "Copy Markdown",
            copyHtml: "Copy HTML",
            sample: "Reset to sample",
            clear: "Clear editor",
            copy: "Copy",
            theme: "Dark mode",
            langBtn: "العربية",
            langTitle: "Switch interface to Arabic",
            markdown: "Markdown",
            preview: "Preview",
            dirAuto: "Auto",
            dirRtl: "RTL",
            dirLtr: "LTR",
            dirAutoT: "Detect direction for each paragraph",
            dirRtlT: "Right to left",
            dirLtrT: "Left to right",
            font: "Font",
            system: "System font",
            smaller: "Smaller text",
            bigger: "Larger text",
            sync: "Sync scroll",
            bold: "Bold (Ctrl+B)",
            italic: "Italic (Ctrl+I)",
            strike: "Strikethrough",
            heading: "Heading",
            quote: "Quote",
            ul: "Bulleted list",
            ol: "Numbered list",
            task: "Task list",
            code: "Code",
            link: "Link (Ctrl+K)",
            image: "Image",
            table: "Table",
            hr: "Divider",
            phBold: "bold text",
            phItalic: "italic text",
            phText: "text",
            phCode: "code",
            phLink: "link text",
            phImage: "image description",
            tableTpl:
              "| Column 1 | Column 2 | Column 3 |\n|----------|----------|----------|\n| Text | Text | Text |",
            words: "Words",
            chars: "Characters",
            lines: "Lines",
            read: "Reading time",
            min: "min",
            saved: "Saved in this browser",
            copied: "Copied",
            opened: "Opened:",
            placeholder: "Write or paste your Markdown here…",
            resetConfirm: "Replace your current text with the sample document?",
            clearConfirm: "Clear all text in the editor?",
            libError:
              "The Markdown library couldn't load (check your internet connection). Showing plain text for now.",
            divider: "Drag to resize · double-click to reset",
          },
          ar: {
            drafts: "المسودات",
            newDraft: "+ جديدة",
            renameDraft: "تسمية",
            deleteDraft: "حذف المسودة",
            deleteTitle: "حذف المسودة؟",
            deleteWarning: "سيتم حذف المسودة وكل نسخها السابقة من هذا المتصفح. لا يمكن التراجع عن الحذف.",
            deleted: "تم حذف المسودة",
            deleteChanged: "المسودة اتعدلت أو اتحذفت في تبويب تاني. حدّث الصفحة وراجعها قبل الحذف.",
            history: "النسخ السابقة",
            moreTools: "المزيد",
            lessTools: "أقل",
            draftName: "اسم المسودة",
            renameSave: "حفظ الاسم",
            cancel: "إلغاء",
            close: "إغلاق",
            historyTitle: "النسخ السابقة",
            historyHint: "تُحفظ آخر ٢٠ نسخة في هذا المتصفح. الاسترجاع يحفظ النص الحالي أيضًا.",
            noHistory: "لا توجد نسخ سابقة بعد. ستظهر نسخ مع تعديل النص.",
            restore: "استرجاع هذه النسخة",
            restored: "تم الاسترجاع، والنص السابق محفوظ في النسخ السابقة.",
            saveError: "لم يتم الحفظ — نزّل نسخة لحماية نصك.",
            saving: "جاري الحفظ…",
            localOnly: "على هذا المتصفح فقط",
            defaultDraft: "مسودة بدون اسم",
            conflict: "نسخة متزامنة",
            conflictNotice: "تم تعديل المسودة في تبويب آخر. حُفظ تعديلك كنسخة مستقلة.",
            storageUnavailable: "تخزين المتصفح غير متاح أو تالف. نزّل نصك قبل إغلاق التبويب.",
            nameRequired: "اكتب اسمًا للمسودة.",

            title: "سَطر",
            viewEditor: "المحرر",
            viewSplit: "مقسّم",
            viewPreview: "المعاينة",
            file: "ملف",
            open: "فتح ملف… (Ctrl+O)",
            dlMd: "تنزيل \u200E.md (Ctrl+S)",
            dlHtml: "تنزيل \u200E.html",
            print: "تصدير PDF / طباعة",
            copyMd: "نسخ الماركداون",
            copyHtml: "نسخ HTML",
            sample: "استعادة المثال",
            clear: "مسح المحرر",
            copy: "نسخ",
            theme: "الوضع الليلي",
            langBtn: "English",
            langTitle: "تحويل الواجهة إلى الإنجليزية",
            markdown: "ماركداون",
            preview: "المعاينة",
            dirAuto: "تلقائي",
            dirRtl: "من اليمين",
            dirLtr: "من اليسار",
            dirAutoT: "تحديد الاتجاه تلقائياً لكل فقرة",
            dirRtlT: "من اليمين إلى اليسار",
            dirLtrT: "من اليسار إلى اليمين",
            font: "الخط",
            system: "خط النظام",
            smaller: "تصغير الخط",
            bigger: "تكبير الخط",
            sync: "مزامنة التمرير",
            bold: "عريض (Ctrl+B)",
            italic: "مائل (Ctrl+I)",
            strike: "يتوسطه خط",
            heading: "عنوان",
            quote: "اقتباس",
            ul: "قائمة نقطية",
            ol: "قائمة مرقّمة",
            task: "قائمة مهام",
            code: "كود",
            link: "رابط (Ctrl+K)",
            image: "صورة",
            table: "جدول",
            hr: "خط فاصل",
            phBold: "نص عريض",
            phItalic: "نص مائل",
            phText: "نص",
            phCode: "كود",
            phLink: "نص الرابط",
            phImage: "وصف الصورة",
            tableTpl:
              "| العمود ١ | العمود ٢ | العمود ٣ |\n|----------|----------|----------|\n| نص | نص | نص |",
            words: "الكلمات",
            chars: "الأحرف",
            lines: "الأسطر",
            read: "وقت القراءة",
            min: "دقيقة",
            saved: "محفوظ في هذا المتصفح",
            copied: "تم النسخ",
            opened: "تم فتح:",
            placeholder: "اكتب أو الصق الماركداون هنا…",
            resetConfirm: "هل تريد استبدال النص الحالي بالمستند التجريبي؟",
            clearConfirm: "هل تريد مسح كل النص في المحرر؟",
            libError:
              "تعذّر تحميل مكتبة الماركداون (تحقّق من اتصالك بالإنترنت). يُعرض النص كما هو مؤقتاً.",
            divider: "اسحب لتغيير الحجم · انقر مرتين للإعادة",
          },
        };

        const FONTS = [
          [
            "IBM Plex Sans Arabic",
            "'IBM Plex Sans Arabic', system-ui, sans-serif",
          ],
          ["Cairo", "'Cairo', system-ui, sans-serif"],
          ["Tajawal", "'Tajawal', system-ui, sans-serif"],
          ["Noto Naskh Arabic", "'Noto Naskh Arabic', serif"],
          ["Amiri", "'Amiri', serif"],
          ["", "system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif"],
        ];

        /* ================= Elements & state ================= */
        const $ = (s) => document.querySelector(s);
        const $$ = (s) => document.querySelectorAll(s);
        const root = document.documentElement;
        const ed = $("#editor"),
          pv = $("#preview"),
          md = $("#md"),
          main = $("#main"),
          edPane = $("#edPane"),
          divider = $("#divider"),
          fileMenu = $("#fileMenu"),
          fileIn = $("#fileIn"),
          fontSel = $("#fontSel"),
          syncChk = $("#syncChk"),
          statsEl = $("#stats"),
          savedEl = $("#saved"),
          toastEl = $("#toast");
        const FONT_URL = $("#fontsLink").href;
        const { DraftStore, normalizeSample } = window.SatrDrafts;
        const RAW_SAMPLES = { ar: $("#sample-ar").textContent, en: $("#sample-en").textContent };
        const SAMPLES = Object.fromEntries(Object.entries(RAW_SAMPLES).map(([key, raw]) => [key, normalizeSample(raw)]));

        const store = {
          get(k, d) {
            try {
              const v = localStorage.getItem("arMd." + k);
              return v === null ? d : v;
            } catch (e) {
              return d;
            }
          },
          set(k, v) {
            try {
              localStorage.setItem("arMd." + k, String(v));
              return true;
            } catch (e) {
              return false;
            }
          },
        };

        let lang = store.get("lang", "ar");
        if (!I18N[lang]) lang = "ar";
        let dirMode = store.get("dir", "auto");
        if (!["auto", "rtl", "ltr"].includes(dirMode)) dirMode = "auto";
        let view = store.get("view", "split");
        if (!["split", "editor", "preview"].includes(view)) view = "split";
        let syncOn = store.get("sync", "1") === "1";
        let fs = Math.min(
          26,
          Math.max(13, parseInt(store.get("fs", "17"), 10) || 17),
        );
        let fontIdx = Math.min(
          FONTS.length - 1,
          Math.max(0, parseInt(store.get("font", "0"), 10) || 0),
        );
        let theme = root.dataset.theme === "dark" ? "dark" : "light";

        let drafts, durable = true, dirty = false;
        const t = (k) => I18N[lang][k] ?? I18N.en[k] ?? k;

        /* ================= Markdown rendering ================= */
        const hasMarked = !!(
          window.marked && typeof window.marked.parse === "function"
        );
        if (hasMarked) marked.setOptions({ gfm: true, breaks: true });

        const esc = (s) =>
          String(s).replace(
            /[&<>"']/g,
            (c) =>
              ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
              })[c],
          );

        function toHtml(src) {
          if (!hasMarked) {
            return (
              '<p class="notice">' +
              esc(t("libError")) +
              "</p>" +
              src
                .split(/\n{2,}/)
                .map((p) => "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>")
                .join("")
            );
          }
          const html = marked.parse(src);
          return window.DOMPurify ? DOMPurify.sanitize(html) : html;
        }

        /* ---- direction detection ---- */
        const RTL_CH =
          /[\u0590-\u05FF\u0620-\u064A\u066E-\u06D3\u06FA-\u06FF\u0700-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFC]/;
        const LTR_CH =
          /[A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02AF\u0370-\u03FF\u0400-\u04FF]/;
        const RTL_G = new RegExp(RTL_CH.source, "g");
        const LTR_G = new RegExp(LTR_CH.source, "g");

        function firstStrong(s) {
          for (const ch of s) {
            if (RTL_CH.test(ch)) return "rtl";
            if (LTR_CH.test(ch)) return "ltr";
          }
          return null;
        }
        function blockDir(el) {
          const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
            acceptNode: (n) =>
              n.parentElement && n.parentElement.closest("code,pre,kbd")
                ? NodeFilter.FILTER_REJECT
                : NodeFilter.FILTER_ACCEPT,
          });
          for (let n = w.nextNode(); n; n = w.nextNode()) {
            const d = firstStrong(n.data);
            if (d) return d;
          }
          return firstStrong(el.textContent);
        }
        function docDir(src) {
          const s = src
            .replace(/```[\s\S]*?```/g, "")
            .replace(/~~~[\s\S]*?~~~/g, "")
            .replace(/`[^`\n]*`/g, "")
            .replace(/\]\([^)\s]*\)/g, "]")
            .replace(/<[^>]*>/g, "");
          const r = (s.match(RTL_G) || []).length;
          const l = (s.match(LTR_G) || []).length;
          if (!r && !l) return lang === "ar" ? "rtl" : "ltr";
          return r >= l ? "rtl" : "ltr";
        }

        const BLOCKS = "p,h1,h2,h3,h4,h5,h6,ul,ol,blockquote,table,dl,details";
        function applyDirection() {
          const base = dirMode === "auto" ? docDir(ed.value) : dirMode;
          ed.dir = base;
          ed.classList.toggle("auto", dirMode === "auto");
          md.dir = base;
          if (dirMode === "auto") {
            md.querySelectorAll(BLOCKS).forEach((el) => {
              if (el.tagName === "P" && el.closest("li,td,th")) return;
              const d = blockDir(el);
              if (d) el.dir = d;
            });
          }
          md.querySelectorAll("pre").forEach((el) => {
            el.dir = "ltr";
          });
        }

        let raf = 0;
        function scheduleRender() {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(render);
        }
        function render() {
          md.innerHTML = toHtml(ed.value);
          md.querySelectorAll("a[href]").forEach((a) => {
            if (!a.getAttribute("href").startsWith("#")) {
              a.target = "_blank";
              a.rel = "noopener noreferrer";
            }
          });
          applyDirection();
          updateStats();
          if (document.activeElement === ed) syncScroll(ed, pv);
        }

        /* ================= Stats, save, toast ================= */
        const WORD_RE = /[\p{L}\p{N}\p{M}]+/gu;
        function updateStats() {
          const v = ed.value;
          const words = (v.match(WORD_RE) || []).length;
          const mins = Math.max(1, Math.round(words / 200));
          statsEl.textContent = `${t("words")}: ${words}  ·  ${t("chars")}: ${v.length}  ·  ${t("lines")}: ${v ? v.split("\n").length : 0}  ·  ${t("read")}: ${mins} ${t("min")}`;
        }

        let saveTimer;
        function saveStatus(ok) {
          savedEl.textContent = ok && durable ? "● " + t("saved") : t("saveError");
          savedEl.classList.add("on");
          savedEl.classList.toggle("error", !ok || !durable);
        }
        function refreshDrafts() {
          const select = $("#draftSelect");
          select.replaceChildren();
          for (const draft of drafts.list()) {
            const option = document.createElement("option");
            option.value = draft.id;
            option.textContent = draft.title;
            select.appendChild(option);
          }
          select.value = drafts.active.id;
          select.title = drafts.active.title;
        }
        function flushSave() {
          clearTimeout(saveTimer);
          if (!dirty) return true;
          try {
            const before = drafts.active.id;
            drafts.update(ed.value);
            dirty = false;
            refreshDrafts();
            saveStatus(true);
            if (before !== drafts.active.id) toast(t("conflictNotice"));
            return true;
          } catch (_) {
            saveStatus(false);
            return false;
          }
        }
        function save() {
          dirty = true;
          clearTimeout(saveTimer);
          savedEl.textContent = t("saving");
          savedEl.classList.add("on");
          saveTimer = setTimeout(flushSave, 400);
        }

        let toastTimer;
        function toast(msg) {
          toastEl.textContent = msg;
          toastEl.classList.add("show");
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1600);
        }

        function setText(v) {
          if (!flushSave()) return false;
          try { drafts.update(v, {checkpoint: true}); }
          catch (_) { saveStatus(false); return false; }
          ed.value = v;
          dirty = false;
          ed.scrollTop = 0;
          pv.scrollTop = 0;
          render();
          refreshDrafts();
          saveStatus(true);
          return true;
        }

        /* ================= Editing helpers ================= */
        const lineStart = (v, i) =>
          i <= 0 ? 0 : v.lastIndexOf("\n", i - 1) + 1;
        const lineEnd = (v, i) => {
          const j = v.indexOf("\n", i);
          return j < 0 ? v.length : j;
        };

        function replace(s, e, text) {
          ed.focus();
          ed.setSelectionRange(s, e);
          let ok = false;
          try {
            ok = document.execCommand(
              text ? "insertText" : "delete",
              false,
              text,
            );
          } catch (_) {}
          if (!ok) {
            ed.setRangeText(text, s, e, "end");
            ed.dispatchEvent(new Event("input"));
          }
        }

        function wrap(before, after, ph) {
          const v = ed.value,
            s = ed.selectionStart,
            e = ed.selectionEnd,
            sel = v.slice(s, e);
          if (
            sel &&
            v.slice(s - before.length, s) === before &&
            v.slice(e, e + after.length) === after
          ) {
            replace(s - before.length, e + after.length, sel);
            ed.setSelectionRange(s - before.length, e - before.length);
            return;
          }
          const inner = sel || ph;
          replace(s, e, before + inner + after);
          ed.setSelectionRange(
            s + before.length,
            s + before.length + inner.length,
          );
        }

        function prefixLines(p) {
          const v = ed.value,
            s = ed.selectionStart;
          let e = ed.selectionEnd;
          if (e > s && v[e - 1] === "\n") e--;
          const ls = lineStart(v, s),
            le = lineEnd(v, e);
          const lines = v.slice(ls, le).split("\n");
          const isFn = typeof p === "function";
          const numRe = /^\d+[.)]\s/;
          const has = lines.every((l) =>
            isFn ? numRe.test(l) : l.startsWith(p),
          );
          const out = lines
            .map((l, i) =>
              has ? l.replace(isFn ? numRe : p, "") : (isFn ? p(i) : p) + l,
            )
            .join("\n");
          replace(ls, le, out);
          ed.setSelectionRange(ls, ls + out.length);
        }

        function heading() {
          const v = ed.value,
            s = ed.selectionStart;
          const ls = lineStart(v, s),
            le = lineEnd(v, s),
            line = v.slice(ls, le);
          const m = line.match(/^(#{1,6})\s+/);
          let next;
          if (!m) next = "# " + line;
          else if (m[1].length >= 3) next = line.slice(m[0].length);
          else
            next = "#".repeat(m[1].length + 1) + " " + line.slice(m[0].length);
          replace(ls, le, next);
          ed.setSelectionRange(ls + next.length, ls + next.length);
        }

        function insertBlock(text) {
          const v = ed.value,
            s = ed.selectionStart,
            e = ed.selectionEnd;
          const before = v.slice(0, s),
            after = v.slice(e);
          const pre = !before
            ? ""
            : before.endsWith("\n\n")
              ? ""
              : before.endsWith("\n")
                ? "\n"
                : "\n\n";
          const post = after.startsWith("\n\n")
            ? ""
            : after.startsWith("\n")
              ? "\n"
              : "\n\n";
          replace(s, e, pre + text + post);
        }

        function linkLike(isImage) {
          const v = ed.value,
            s = ed.selectionStart,
            e = ed.selectionEnd,
            sel = v.slice(s, e);
          const bang = isImage ? "!" : "";
          if (/^https?:\/\/\S+$/.test(sel)) {
            const label = t(isImage ? "phImage" : "phLink");
            replace(s, e, `${bang}[${label}](${sel})`);
            ed.setSelectionRange(
              s + bang.length + 1,
              s + bang.length + 1 + label.length,
            );
            return;
          }
          const label = sel || t(isImage ? "phImage" : "phLink");
          const url = "https://";
          replace(s, e, `${bang}[${label}](${url})`);
          const us = s + bang.length + label.length + 3;
          ed.setSelectionRange(us, us + url.length);
        }

        const CMDS = {
          bold: () => wrap("**", "**", t("phBold")),
          italic: () => wrap("*", "*", t("phItalic")),
          strike: () => wrap("~~", "~~", t("phText")),
          heading,
          quote: () => prefixLines("> "),
          ul: () => prefixLines("- "),
          ol: () => prefixLines((i) => i + 1 + ". "),
          task: () => prefixLines("- [ ] "),
          code: () => {
            const sel = ed.value.slice(ed.selectionStart, ed.selectionEnd);
            if (sel.includes("\n")) wrap("```\n", "\n```", "");
            else wrap("`", "`", t("phCode"));
          },
          link: () => linkLike(false),
          image: () => linkLike(true),
          table: () => insertBlock(t("tableTpl")),
          hr: () => insertBlock("---"),
        };

        $$("[data-cmd]").forEach((b) => {
          b.addEventListener("mousedown", (e) => e.preventDefault());
          b.addEventListener("click", () => CMDS[b.dataset.cmd]());
        });

        /* ================= Keyboard ================= */
        ed.addEventListener("keydown", (e) => {
          if (e.isComposing) return;
          const mod = e.ctrlKey || e.metaKey;

          if (mod && !e.altKey && !e.shiftKey) {
            if (e.code === "KeyB") {
              e.preventDefault();
              CMDS.bold();
              return;
            }
            if (e.code === "KeyI") {
              e.preventDefault();
              CMDS.italic();
              return;
            }
            if (e.code === "KeyK") {
              e.preventDefault();
              CMDS.link();
              return;
            }
          }

          if (e.key === "Tab" && !mod && !e.altKey) {
            e.preventDefault();
            const v = ed.value,
              s = ed.selectionStart,
              en = ed.selectionEnd;
            if (s === en && !e.shiftKey) {
              replace(s, s, "  ");
              return;
            }
            const ls = lineStart(v, s),
              le = lineEnd(v, en);
            const out = v
              .slice(ls, le)
              .split("\n")
              .map((l) => (e.shiftKey ? l.replace(/^ {1,2}/, "") : "  " + l))
              .join("\n");
            replace(ls, le, out);
            ed.setSelectionRange(ls, ls + out.length);
            return;
          }

          if (e.key === "Enter" && !e.shiftKey && !mod && !e.altKey) {
            const v = ed.value,
              s = ed.selectionStart;
            if (s !== ed.selectionEnd) return;
            const ls = lineStart(v, s),
              line = v.slice(ls, s);
            let m = line.match(/^(\s*)([-*+]|\d+[.)])(\s+)(\[[ xX]\]\s+)?/);
            if (m) {
              e.preventDefault();
              if (!line.slice(m[0].length).trim()) {
                replace(ls, s, "");
                return;
              }
              let mark = m[2];
              if (/^\d/.test(mark))
                mark = parseInt(mark, 10) + 1 + mark.slice(-1);
              replace(s, s, "\n" + m[1] + mark + m[3] + (m[4] ? "[ ] " : ""));
              return;
            }
            m = line.match(/^(\s*>\s?)/);
            if (m) {
              e.preventDefault();
              if (!line.slice(m[0].length).trim()) {
                replace(ls, s, "");
                return;
              }
              replace(s, s, "\n" + m[1]);
            }
          }
        });

        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape") fileMenu.classList.remove("open");
          const mod = e.ctrlKey || e.metaKey;
          if (mod && !e.altKey && !e.shiftKey && e.code === "KeyS") {
            e.preventDefault();
            ACTIONS.dlMd();
          }
          if (mod && !e.altKey && !e.shiftKey && e.code === "KeyO") {
            e.preventDefault();
            ACTIONS.open();
          }
        });

        ed.addEventListener("input", () => {
          scheduleRender();
          save();
        });

        /* ================= Sync scroll ================= */
        let activeScroller = null,
          unlockTimer;
        function syncScroll(src, dst) {
          if (!syncOn || view !== "split") return;
          if (activeScroller && activeScroller !== src) return;
          activeScroller = src;
          clearTimeout(unlockTimer);
          unlockTimer = setTimeout(() => {
            activeScroller = null;
          }, 120);
          const sMax = src.scrollHeight - src.clientHeight;
          const dMax = dst.scrollHeight - dst.clientHeight;
          dst.scrollTop = sMax > 0 ? (src.scrollTop / sMax) * dMax : 0;
        }
        ed.addEventListener("scroll", () => syncScroll(ed, pv), {
          passive: true,
        });
        pv.addEventListener("scroll", () => syncScroll(pv, ed), {
          passive: true,
        });

        /* ================= Files, copy, export ================= */
        function download(name, content, type) {
          const blob = new Blob([content], { type });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = name;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 1500);
        }
        function baseName() {
          const m = ed.value.match(/^#{1,2}\s+(.+)$/m);
          const n = (m ? m[1] : "document")
            .replace(/\p{Extended_Pictographic}/gu, "")
            .replace(/[\\/:*?"<>|#`_~\[\]]/g, "")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 60);
          return n || "document";
        }
        async function copyText(text) {
          try {
            await navigator.clipboard.writeText(text);
          } catch (_) {
            const ta = document.createElement("textarea");
            ta.value = text;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try {
              document.execCommand("copy");
            } catch (e) {}
            ta.remove();
          }
          toast(t("copied") + " ✓");
        }
        function exportHtml() {
          const d = md.getAttribute("dir") || "rtl";
          const css = $("#mdcss").textContent;
          return (
            '<!DOCTYPE html>\n<html lang="' +
            (d === "rtl" ? "ar" : "en") +
            '" dir="' +
            d +
            '">\n<head>\n' +
            '<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
            "<title>" +
            esc(baseName()) +
            "</title>\n" +
            '<link rel="stylesheet" href="' +
            esc(FONT_URL) +
            '">\n<style>\n' +
            ":root{--text:#1f2328;--muted:#5f6b7a;--border:#dde2e8;--accent:#0f766e;--accent-soft:#e8f5f3;--code-bg:#f2f4f7;--row:#fafbfc;" +
            "--font:" +
            FONTS[fontIdx][1] +
            ";--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;--fs:" +
            fs +
            "px}\n" +
            "body{margin:0;padding:48px 24px;background:#fff}\n" +
            css +
            "\n</style>\n</head>\n<body>\n" +
            '<article class="md" dir="' +
            d +
            '">\n' +
            md.innerHTML +
            "\n</article>\n</body>\n</html>\n"
          );
        }
        function readFile(f) {
          const r = new FileReader();
          r.onload = () => {
            if (!flushSave()) return;
            try {
              drafts.create(f.name.replace(/\.(md|markdown|txt)$/i, "") || t("defaultDraft"));
              ed.value = String(r.result);
              dirty = true;
              render();
              refreshDrafts();
              flushSave();
              toast(t("opened") + " " + f.name);
            } catch (_) { saveStatus(false); }
          };
          r.readAsText(f, "UTF-8");
        }

        const ACTIONS = {
          open: () => fileIn.click(),
          dlMd: () =>
            download(
              baseName() + ".md",
              ed.value,
              "text/markdown;charset=utf-8",
            ),
          dlHtml: () =>
            download(
              baseName() + ".html",
              exportHtml(),
              "text/html;charset=utf-8",
            ),
          print: () => window.print(),
          copyMd: () => copyText(ed.value),
          copyHtml: () => copyText(md.innerHTML),
          sample: () => {
            if (
              !ed.value.trim() ||
              ed.value === SAMPLES.ar ||
              ed.value === SAMPLES.en ||
              confirm(t("resetConfirm"))
            )
              setText(SAMPLES[lang]);
          },
          clear: () => {
            if (!ed.value || confirm(t("clearConfirm"))) {
              setText("");
              ed.focus();
            }
          },
        };

        fileIn.addEventListener("change", (e) => {
          const f = e.target.files[0];
          if (f) readFile(f);
          e.target.value = "";
        });

        main.addEventListener("dragover", (e) => {
          if (e.dataTransfer && [...e.dataTransfer.types].includes("Files")) {
            e.preventDefault();
            ed.classList.add("dragover");
          }
        });
        main.addEventListener("dragleave", (e) => {
          if (!main.contains(e.relatedTarget)) ed.classList.remove("dragover");
        });
        main.addEventListener("drop", (e) => {
          ed.classList.remove("dragover");
          const f = e.dataTransfer && e.dataTransfer.files[0];
          if (f) {
            e.preventDefault();
            readFile(f);
          }
        });

        $("#fileBtn").addEventListener("click", (e) => {
          e.stopPropagation();
          fileMenu.classList.toggle("open");
        });
        document.addEventListener("click", (e) => {
          if (!e.target.closest(".dd")) fileMenu.classList.remove("open");
        });
        fileMenu.addEventListener("click", (e) => {
          const b = e.target.closest("[data-act]");
          if (!b) return;
          fileMenu.classList.remove("open");
          ACTIONS[b.dataset.act]();
        });
        $("#copyBtn").addEventListener("click", () => copyText(ed.value));

        /* ================= UI settings ================= */
        function buildFontOptions() {
          fontSel.innerHTML = "";
          FONTS.forEach(([name, stack], i) => {
            const o = document.createElement("option");
            o.value = String(i);
            o.textContent = name || t("system");
            o.style.fontFamily = stack;
            fontSel.appendChild(o);
          });
          fontSel.value = String(fontIdx);
        }
        function applyFont() {
          root.style.setProperty("--font", FONTS[fontIdx][1]);
          root.style.setProperty("--fs", fs + "px");
          fontSel.value = String(fontIdx);
        }
        function applyView() {
          main.dataset.view = view;
          $$("#viewSeg button").forEach((b) =>
            b.classList.toggle("on", b.dataset.view === view),
          );
        }
        function applyDirSeg() {
          $$("#dirSeg button").forEach((b) =>
            b.classList.toggle("on", b.dataset.dir === dirMode),
          );
        }
        function applyLang() {
          root.lang = lang;
          root.dir = lang === "ar" ? "rtl" : "ltr";
          $$("[data-i18n]").forEach((el) => {
            el.textContent = t(el.dataset.i18n);
          });
          $$("[data-i18n-title]").forEach((el) => {
            const v = t(el.dataset.i18nTitle);
            el.title = v;
            el.setAttribute("aria-label", v);
          });
          ed.placeholder = t("placeholder");
          ed.setAttribute("aria-label", t("markdown"));
          document.title = "سَطر | Satr";
          buildFontOptions();
          updateStats();
          refreshDrafts();
          if (savedEl.classList.contains("on")) saveStatus(!dirty && !savedEl.classList.contains("error"));
          $("#moreTools").textContent = t(edPane.classList.contains("show-tools") ? "lessTools" : "moreTools");
          $("#moreTools").setAttribute("aria-label", $("#moreTools").textContent);
          $("#moreTools").title = $("#moreTools").textContent;
        }

        $("#viewSeg").addEventListener("click", (e) => {
          const b = e.target.closest("button");
          if (!b) return;
          view = b.dataset.view;
          store.set("view", view);
          applyView();
        });
        $("#dirSeg").addEventListener("click", (e) => {
          const b = e.target.closest("button");
          if (!b) return;
          dirMode = b.dataset.dir;
          store.set("dir", dirMode);
          applyDirSeg();
          render();
        });
        fontSel.addEventListener("change", () => {
          fontIdx = +fontSel.value;
          store.set("font", fontIdx);
          applyFont();
        });
        $("#fsDown").addEventListener("click", () => {
          fs = Math.max(13, fs - 1);
          store.set("fs", fs);
          applyFont();
        });
        $("#fsUp").addEventListener("click", () => {
          fs = Math.min(26, fs + 1);
          store.set("fs", fs);
          applyFont();
        });
        syncChk.addEventListener("change", () => {
          syncOn = syncChk.checked;
          store.set("sync", syncOn ? "1" : "0");
          if (syncOn) syncScroll(ed, pv);
        });
        $("#themeBtn").addEventListener("click", () => {
          theme = theme === "dark" ? "light" : "dark";
          store.set("theme", theme);
          root.dataset.theme = theme;
        });
        $("#langBtn").addEventListener("click", () => {
          const swap = ed.value === SAMPLES[lang];
          lang = lang === "ar" ? "en" : "ar";
          store.set("lang", lang);
          applyLang();
          if (swap) setText(SAMPLES[lang]);
          else render();
        });

        /* ================= Resizable divider ================= */
        let dragging = false;
        divider.addEventListener("pointerdown", (e) => {
          dragging = true;
          divider.setPointerCapture(e.pointerId);
          divider.classList.add("drag");
          document.body.style.cursor = "col-resize";
          e.preventDefault();
        });
        divider.addEventListener("pointermove", (e) => {
          if (!dragging) return;
          const r = main.getBoundingClientRect();
          const rtl = getComputedStyle(main).direction === "rtl";
          const x = rtl ? r.right - e.clientX : e.clientX - r.left;
          edPane.style.flexBasis =
            Math.min(85, Math.max(15, (x / r.width) * 100)) + "%";
        });
        const endDrag = () => {
          if (!dragging) return;
          dragging = false;
          divider.classList.remove("drag");
          document.body.style.cursor = "";
          store.set("split", parseFloat(edPane.style.flexBasis) || 50);
        };
        divider.addEventListener("pointerup", endDrag);
        divider.addEventListener("pointercancel", endDrag);
        divider.addEventListener("dblclick", () => {
          edPane.style.flexBasis = "50%";
          store.set("split", 50);
        });
        divider.addEventListener("keydown", (e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          const rtl = root.dir === "rtl";
          const grow = (e.key === "ArrowRight") !== rtl;
          const p = Math.min(
            85,
            Math.max(
              15,
              (parseFloat(edPane.style.flexBasis) || 50) + (grow ? 2 : -2),
            ),
          );
          edPane.style.flexBasis = p + "%";
          store.set("split", p);
        });

        $("#draftSelect").addEventListener("change", (event) => {
          const id = event.target.value;
          if (!flushSave()) { refreshDrafts(); return; }
          try {
            drafts.select(id);
            ed.value = drafts.active.text;
            dirty = false;
            ed.scrollTop = pv.scrollTop = 0;
            render(); refreshDrafts(); saveStatus(true);
          } catch (_) { refreshDrafts(); saveStatus(false); }
        });
        $("#newDraft").addEventListener("click", () => {
          if (!flushSave()) return;
          try {
            drafts.create(t("defaultDraft") + " " + (drafts.list().length + 1));
            ed.value = ""; dirty = false;
            render(); refreshDrafts(); saveStatus(true); ed.focus();
          } catch (_) { saveStatus(false); }
        });
        let pendingDeletion = null;
        $("#deleteDraft").addEventListener("click", () => {
          if (!flushSave()) return;
          pendingDeletion = drafts.active;
          $("#deleteDraftName").textContent = pendingDeletion.title;
          $("#deleteError").textContent = "";
          $("#deleteDialog").showModal();
          $("#cancelDelete").focus();
        });
        $("#confirmDelete").addEventListener("click", () => {
          if (!pendingDeletion) return;
          try {
            const current = drafts.remove(pendingDeletion.id, pendingDeletion);
            pendingDeletion = null;
            clearTimeout(saveTimer);
            ed.value = current.text; dirty = false;
            ed.scrollTop = pv.scrollTop = 0;
            render(); refreshDrafts(); saveStatus(true);
            $("#deleteDialog").close(); toast(t("deleted"));
          } catch (error) {
            $("#deleteError").textContent = t(error.code === "DRAFT_CHANGED" ? "deleteChanged" : "saveError");
            if (error.code !== "DRAFT_CHANGED") saveStatus(false);
          }
        });
        $("#deleteDialog").addEventListener("close", () => { pendingDeletion = null; });
        $("#renameDraft").addEventListener("click", () => {
          $("#draftName").value = drafts.active.title;
          $("#draftName").setCustomValidity("");
          $("#renameDialog").showModal();
          $("#draftName").select();
        });
        $("#renameForm").addEventListener("submit", (event) => {
          event.preventDefault();
          if (!$("#draftName").value.trim()) { $("#draftName").setCustomValidity(t("nameRequired")); $("#draftName").reportValidity(); return; }
          if (!flushSave()) return;
          try {
            drafts.rename($("#draftName").value);
            // A metadata change can observe text saved by another tab. Display it too.
            const current = drafts.select(drafts.active.id);
            ed.value = current.text;
            dirty = false;
            render(); refreshDrafts(); saveStatus(true); $("#renameDialog").close();
          } catch (_) { saveStatus(false); }
        });
        $("#draftName").addEventListener("input", () => $("#draftName").setCustomValidity(""));
        $$('[data-close-dialog]').forEach(button => button.addEventListener("click", () => button.closest("dialog").close()));
        $("#historyBtn").addEventListener("click", () => {
          if (!flushSave()) return;
          const list = $("#historyList"); list.replaceChildren();
          for (const version of drafts.active.history) {
            const item = document.createElement("article"); item.className = "history-item";
            const time = document.createElement("time"); time.dateTime = new Date(version.at).toISOString();
            time.textContent = new Date(version.at).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB");
            const preview = document.createElement("pre"); preview.dir = "auto";
            preview.textContent = version.text.slice(0, 800) || (lang === "ar" ? "(مستند فارغ)" : "(Empty document)");
            const button = document.createElement("button"); button.className = "action-btn"; button.textContent = t("restore");
            button.addEventListener("click", () => {
              if (!flushSave()) return;
              try {
                drafts.restore(version.id); ed.value = drafts.active.text; dirty = false;
                render(); refreshDrafts(); saveStatus(true); $("#historyDialog").close(); toast(t("restored"));
              } catch (_) { saveStatus(false); }
            });
            item.append(time, preview, button); list.append(item);
          }
          if (!list.children.length) { const empty = document.createElement("p"); empty.textContent = t("noHistory"); list.append(empty); }
          $("#historyDialog").showModal();
        });
        $("#moreTools").addEventListener("click", () => {
          const expanded = edPane.classList.toggle("show-tools");
          $("#moreTools").setAttribute("aria-expanded", String(expanded));
          $("#moreTools").textContent = t(expanded ? "lessTools" : "moreTools");
          $("#moreTools").setAttribute("aria-label", $("#moreTools").textContent);
          $("#moreTools").title = $("#moreTools").textContent;
        });
        document.addEventListener("keydown", event => {
          if (event.key === "Escape" && edPane.classList.contains("show-tools")) {
            edPane.classList.remove("show-tools"); $("#moreTools").setAttribute("aria-expanded", "false"); $("#moreTools").textContent = t("moreTools"); $("#moreTools").setAttribute("aria-label", t("moreTools")); $("#moreTools").title = t("moreTools");
          }
        });
        window.addEventListener("pagehide", flushSave);
        window.addEventListener("beforeunload", event => {
          if (!flushSave() || (!durable && ed.value)) { event.preventDefault(); event.returnValue = ""; }
        });
        document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushSave(); });

        /* ================= Init ================= */
        root.dataset.theme = theme;
        const options = {
          sample: SAMPLES[lang], name: t("defaultDraft"), conflictSuffix: t("conflict"),
          legacySamples: Object.entries(RAW_SAMPLES).map(([key, raw]) => ({original: raw.trim() + "\n", normalized: SAMPLES[key]})),
        };
        try { drafts = new DraftStore(localStorage, options); }
        catch (_) {
          durable = false;
          const data = new Map();
          const legacy = store.get("text", null);
          if (legacy !== null) data.set("arMd.text", legacy);
          drafts = new DraftStore({getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value)}, options);
          toast(t("storageUnavailable"));
        }
        ed.value = drafts.active.text;
        edPane.style.flexBasis =
          (parseFloat(store.get("split", "50")) || 50) + "%";
        syncChk.checked = syncOn;
        applyLang();
        applyView();
        applyDirSeg();
        applyFont();
        render();
        saveStatus(durable);
      })();
