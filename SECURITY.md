# الأمان / Security

## الإبلاغ الخاص / Private reporting

إذا وجدت ثغرة، افتح [بلاغ ثغرة خاصًا على GitHub](https://github.com/Mohammed-ziada/satr/security/advisories/new) من **Security → Report a vulnerability**. لا تفتح بلاغًا عامًا ولا تنشر الاستغلال أو البيانات المتأثرة قبل إتاحة إصلاح مناسب.

Report vulnerabilities through [GitHub private vulnerability reporting](https://github.com/Mohammed-ziada/satr/security/advisories/new), under **Security → Report a vulnerability**. Please avoid public issues, exploit publication or disclosure of affected data before a suitable fix is available.

اشرح المتصفح والإصدار، وخطوات إعادة الإنتاج، والأثر المتوقع، ومثالًا مصغّرًا منزوع البيانات الخاصة. لا ترفق مسودات حقيقية أو أسرارًا أو بيانات أشخاص آخرين. يمكن أن تشمل البلاغات تجاوز تنقية HTML، أو تنفيذ نصوص غير متوقعة، أو تلف البيانات أثناء الاستيراد.

Include the browser and version, reproduction steps, expected impact and a minimal example without private information. Never include real drafts, secrets or other people's data. Relevant reports include HTML sanitization bypasses, unexpected script execution and data corruption during import.

## نطاق الصيانة / Maintenance scope

تركّز إصلاحات الأمان على أحدث إصدار منشور والفرع `main`. لا توجد ضمانات لوقت استجابة أو جدول دعم للإصدارات القديمة. أرفق رقم الإصدار أو معرّف commit الذي اختبرته، وحدّث إلى أحدث إصدار عند توفر إصلاح.

Security fixes focus on the latest published release and `main`. There is no guaranteed response time or support schedule for older releases. Include the version or commit you tested and update when a fix is released.

سَطر تطبيق محلي في المتصفح، ولا يشفّر المسودات أو يوفر خزنة للأسرار. لا تغني تنقية HTML عن تحديث المتصفح، وقد تتصل الصور الخارجية بخوادم أخرى. راجع [الخصوصية](docs/PRIVACY.md) وحدود التخزين قبل إدخال معلومات حساسة.

Satr stores drafts locally in the browser without encryption and is not a secrets vault. HTML sanitization does not replace browser updates, and external images may contact other servers. Read the [privacy notes](docs/PRIVACY.md) and storage limitations before entering sensitive information.
