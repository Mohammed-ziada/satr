# المساهمة في سَطر / Contributing to Satr

نرحّب بالإصلاحات والتوثيق والترجمة وتحسينات الكتابة العربية. يمكنك فتح البلاغات وطلبات الدمج بالعربية أو الإنجليزية. بالمشاركة، التزم بـ[قواعد السلوك](CODE_OF_CONDUCT.md).

We welcome fixes, documentation, translations and improvements to Arabic writing. Issues and pull requests may be in Arabic or English. Please follow our [code of conduct](CODE_OF_CONDUCT.md).

## البداية / Getting started

```bash
git clone https://github.com/Mohammed-ziada/satr.git
cd satr
npm ci
npm run dev
```

استخدم Node.js 24. أنشئ فرعًا لتغيير محدد. ناقش التغييرات الكبيرة في بلاغ أولًا لتوضيح المشكلة والنطاق. اشرح خطوات إعادة إنتاج الأخطاء مع المتصفح ونظام التشغيل، واستخدم نصًا تجريبيًا منزوع البيانات الخاصة.

Use Node.js 24 and a focused branch. Discuss larger changes in an issue first to agree on the problem and scope. Bug reports should include reproduction steps, browser and OS details, and a minimal example without private data.

## قواعد التغيير / Change guidelines

- أبقِ التطبيق ثابتًا دون خادم أو حسابات أو تحليلات. لا تضف اتصالات أو تبعيات خارجية دون توضيح ضرورتها. / Keep the app static, without a backend, accounts or analytics. Explain any proposed network requests or dependencies.
- حدّث النص العربي والإنجليزي معًا، واختبر الاتجاهين RTL/LTR، والشاشات الصغيرة، والوضعين الفاتح والداكن. / Update both interface languages and check RTL/LTR, small screens and both themes.
- حافظ على بيانات `arMd.drafts.v1` وتوافق المسودات القديمة. لا تغيّر مخطط التخزين دون ترحيل واختبارات تحفظ النص الفارغ والنسخ السابقة. / Preserve `arMd.drafts.v1` and legacy drafts; schema changes need migration and tests for empty text and history.
- أبقِ تنقية HTML إلزامية في المعاينة والتصدير. لا تستخدم نص المستخدم مع `innerHTML` دون مسار التنقية. / Keep HTML sanitization mandatory for preview and export; do not insert user text through unsanitized `innerHTML`.
- أضف اختبارات للسلوك الذي تغيّره، خصوصًا التخزين والاستيراد والتصدير. تجنّب تغيير ملفات غير مرتبطة. / Test behavior you change, especially storage, import and export; keep unrelated files out of the change.
- أضف إشعارات التراخيص عند إدخال مكتبة أو خط أو أصل خارجي. / Include license notices for new third-party libraries, fonts or assets.

## قبل طلب الدمج / Before opening a pull request

```bash
npm run check
npx playwright install chromium
npm run test:e2e
```

قد يحتاج Linux إلى `npx playwright install --with-deps chromium`. صرّح بالاختبارات التي لم تستطع تشغيلها وسبب ذلك. يبني `npm run build` التطبيق داخل `dist/`؛ لا ترفع `dist/` أو `node_modules/` إلى المستودع. استخدم التنسيق الحالي؛ لتنسيق ملفاتك فقط شغّل `npx prettier --write path/to/changed-file`.

Linux may need `npx playwright install --with-deps chromium`. State any checks you could not run and why. `npm run build` writes to `dist/`; do not commit `dist/` or `node_modules/`. Follow the existing formatting; format only your changed files with `npx prettier --write path/to/changed-file`.

اشرح المشكلة، والسلوك الناتج، وكيف تحققت منه. أرفق صورًا لتغييرات الواجهة، واذكر أثرها في البيانات والتوافق وإمكانية الوصول. لا يلزم أن يكون الإصلاح كبيرًا؛ الطلب الصغير الواضح أسهل للمراجعة.

Describe the problem, resulting behavior and validation. Include screenshots for UI changes and explain effects on data compatibility and accessibility. Small, focused changes are easier to review.

## الأمان والترخيص / Security and licensing

لا تنشر ثغرة في بلاغ عام؛ اتبع [سياسة الأمان](SECURITY.md). لا ترفق مسودات حقيقية أو ملفات نسخ احتياطية تحتوي معلومات خاصة. تُقدَّم مساهماتك وفق [MIT](LICENSE)، ويجب أن تملك حق تقديمها.

Follow the [security policy](SECURITY.md) for private vulnerability reports. Do not attach real drafts or backups containing private information. Contributions are made under [MIT](LICENSE); you must have the right to contribute them.
