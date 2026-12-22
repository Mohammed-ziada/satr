# إمكانية الوصول / Accessibility

سَطر مصمم للكتابة بالعربية والإنجليزية، مع اتجاه RTL/LTR وإمكانية تبديل المظهر وحجم الخط. الهدف أن تكون أدوات التحرير متاحة دون الاعتماد على الفأرة وحدها.

Satr supports Arabic and English writing, RTL/LTR direction, themes and font size controls. The aim is to make editing tools usable without relying solely on a mouse.

## نطاق التحقق / Verification scope

تشمل عملية التحقق اختبارات منطق التخزين وتصيير المحتوى، وفحوص المتصفح المستهدفة لمسارات التحرير والمسودات والتاريخ والنسخ الاحتياطي والمظهر والاتجاه والعرض الصغير. هذه الاختبارات الوظيفية لا تمثل تدقيقًا شاملًا لإمكانية الوصول، ولا تثبت توافقًا كاملًا مع WCAG.

Verification includes storage and rendering tests, plus targeted browser checks for editing, drafts, history, backup, themes, direction and small-screen layouts. These functional checks are not a comprehensive accessibility audit and do not establish full WCAG conformance.

لا ندّعي شهادة توافق مع WCAG أو تغطية جميع قارئات الشاشة أو المتصفحات أو تقنيات الإدخال. ما زال التحقق اليدوي عبر قارئات الشاشة، والتكبير العالي، والألوان القسرية، والتنقل الكامل بلوحة المفاتيح يحتاج تغطية أوسع.

We do not claim WCAG certification or coverage of every screen reader, browser or input method. Manual testing with screen readers, high zoom, forced colors and complete keyboard navigation needs broader coverage.

## ما نراجعه عند المساهمة / What contributors should check

- التنقل بـ Tab وShift+Tab، ووضوح موضع التركيز، وإغلاق القوائم والحوارات وإعادة التركيز بشكل متوقع. / Tab and Shift+Tab navigation, visible focus, and predictable menu/dialog dismissal and focus restoration.
- أسماء الأزرار والحقول، خاصة أزرار الأيقونات، وإعلان الأخطاء والنتائج دون الاعتماد على اللون وحده. / Control labels, especially icon buttons, and errors/results that do not rely on color alone.
- قابلية القراءة والتباين في المظهرين، والتكبير إلى 200%، والعرض الضيق دون إخفاء أدوات أساسية. / Legibility and contrast in both themes, 200% zoom and narrow layouts without losing essential controls.
- النص العربي المختلط بالإنجليزية والأرقام والروابط والشيفرة، واتساق اتجاه القراءة. / Mixed Arabic, English, numbers, links and code, with a sensible reading direction.

قد تكون المستندات التي يكتبها المستخدم غير مهيأة للوصول؛ استخدم عناوين ذات تسلسل منطقي ونصوصًا بديلة للصور وروابط واضحة الوصف.

User-authored documents may themselves be inaccessible. Use a logical heading sequence, image alternatives and descriptive link text.

## الإبلاغ / Reporting barriers

[افتح بلاغًا](https://github.com/Mohammed-ziada/satr/issues/new/choose) مع المهمة التي حاولت تنفيذها، والمتصفح ونظام التشغيل، وتقنية المساعدة وإصدارها إن وجدت، والسلوك الفعلي والمتوقع. تجنب إرفاق نصوص خاصة. نرحب بالملاحظات بالعربية أو الإنجليزية.

[Open an issue](https://github.com/Mohammed-ziada/satr/issues/new/choose) with your task, browser/OS, assistive technology and version if applicable, and actual versus expected behavior. Avoid attaching private text. Reports in Arabic or English are welcome.
