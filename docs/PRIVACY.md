# الخصوصية والتخزين / Privacy and storage

## ما الذي يُحفظ؟ / What is stored?

يحفظ سَطر نصوص المسودات وأسماءها ومعرّفاتها وتواريخها ونسخها السابقة داخل `localStorage` في المتصفح، مع تفضيلات الواجهة مثل اللغة والمظهر. يبقى مفتاح المسودات `arMd.drafts.v1` متوافقًا مع البيانات السابقة. يحتفظ التطبيق بآخر ٢٠ نسخة سابقة لكل مسودة.

Satr stores draft text, names, identifiers, timestamps and history in browser `localStorage`, together with interface preferences such as language and theme. The `arMd.drafts.v1` draft key preserves compatibility with earlier data. Each draft retains its latest 20 history snapshots.

## أين تذهب النصوص؟ / Where does text go?

لا يتضمن التطبيق حسابات أو خادمًا لحفظ المستندات أو تحليلات أو مزامنة سحابية. يجري تصيير Markdown وتنقية HTML محليًا. تأتي المكتبات والخطوط مع ملفات البناء، دون CDN خارجي.

The app has no accounts, document storage backend, analytics or cloud synchronization. Markdown rendering and HTML sanitization run locally. Libraries and fonts ship with the build instead of an external CDN.

يستضيف GitHub Pages الموقع العام، ويتلقى طلبات تحميل ملفات الموقع وفق سياساته. قد تتصل الصور التي تُدخل روابطها بمضيفيها أثناء المعاينة أو عند فتح HTML مصدّر؛ فتح رابط ينقلك إلى موقعه. لذلك لا يعني الحفظ المحلي أن جميع محتويات مستندك بلا اتصالات خارجية.

GitHub Pages hosts the public site and receives requests for its files under its own policies. Images whose URLs you insert may contact their hosts during preview or when exported HTML is opened; following a link visits its destination. Local storage therefore does not mean every document is free from external requests.

## حدود الحفظ / Storage limitations

التخزين خاص بالمتصفح وملفه الشخصي وأصل الموقع، وقد تختلف بيانات الموقع المنشور عن بيئة التطوير أو أي نسخة على نطاق آخر. لا تنتقل المسودات تلقائيًا بين الأجهزة أو المتصفحات. قد يحذف المتصفح البيانات عند مسح بيانات الموقع أو انتهاء جلسة خاصة أو وفق قيود التخزين؛ وقد يفشل الحفظ عند امتلاء المساحة أو تعطيلها.

Storage is scoped to the browser, profile and site origin. The published site, development server and copies on other domains can have separate data. Drafts do not move automatically between devices or browsers. Clearing site data, ending a private session or browser storage policies may remove them; storage can also fail when full or disabled.

المسودات والنسخ الاحتياطية غير مشفّرة. يستطيع من يملك صلاحية الوصول المناسبة إلى جهازك أو ملف متصفحك قراءة البيانات. لا تستخدم سَطر لحفظ كلمات المرور أو الأسرار.

Drafts and backups are not encrypted. Anyone with appropriate access to your device or browser profile may read them. Do not use Satr to store passwords or secrets.

## النسخ الاحتياطي والحذف / Backups and deletion

صدّر JSON من قائمة الملفات للاحتفاظ بالمسودات وتاريخها خارج المتصفح. يحتوي الملف على النصوص نفسها؛ تعامل معه كملف خاص. الاستيراد يقبل نسخة صالحة حتى 10 MiB ويضيف نسخًا بمعرّفات جديدة دون استبدال الموجود. حدود سعة المتصفح ما زالت تنطبق؛ راجع رسالة النتيجة بعد الاستيراد.

Export JSON from the file menu to keep drafts and history outside the browser. The file contains your actual text; treat it as private. Import accepts a valid backup up to 10 MiB and appends copies with new identifiers without replacing existing drafts. Browser capacity limits still apply; check the result message after importing.

حذف مسودة بعد التأكيد يزيل تاريخها أيضًا، ولا يمكن التراجع عنه من داخل التطبيق. حذف آخر مسودة يفتح مستندًا فارغًا. مسح بيانات الموقع يحذف المسودات والتفضيلات المحلية، لكنه لا يحذف الملفات التي سبق أن نزّلتها أو نسخها الموجودة في أماكن أخرى.

Confirming draft deletion also removes its history and cannot be undone in the app. Deleting the final draft opens a blank document. Clearing site data removes local drafts and preferences, but not downloaded files or copies stored elsewhere.
