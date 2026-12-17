/* VaultKey – i18n (tr / en / ru / ar) */
window.I18N = {
tr:{
 common:{nav_tanitim:'Tanıtım',nav_indir:'İndir',nav_sim:'Simülasyon',nav_lisans:'Lisans',
  footer:'© 2026 NightFox Studio. Tüm hakları saklıdır. VaultKey’in lisans sahibi NightFox Studio’dur.',
  footer_license:'Lisans koşulları'},
 home:{title:'VaultKey – USB belleğin için parola koruması',
  h1:'USB belleğin kaybolsa da dosyaların kilitli kalsın',
  lead:'VaultKey, USB bellekteki dosyaları şifreleyip parola girilmeden açılmasını ve çalıştırılmasını engellemek için tasarlanan bir güvenlik uygulamasıdır.',
  btn_sim:'Simülasyonu Başlat',btn_indir:'İndir',
  f1_t:'Parola koruması',f1_d:'Dosyalar şifrelenir. Doğru parola girilmeden içeriklerine erişilemez.',
  f2_t:'Deneme sınırı',f2_d:'3 yanlış denemeden sonra uygulama geçici olarak kilitlenir.',
  f3_t:'Kurtarma kodu',f3_d:'Parolanı unutursan kullanabileceğin, tek seferlik gösterilen bir kod.',
  f4_t:'Kurulum gerektirmez',f4_d:'Uygulama USB’nin içinde durur ve şifrelenmeyen tek dosyadır.',
  f5_t:'Otomatik kilit',f5_d:'Belirlediğin süre boyunca işlem yapılmazsa sürücü yeniden kilitlenir.',
  f6_t:'Bireysel ve kurumsal',f6_d:'Küçük işletme ve IT ekipleri “tüm USB’ler şifreli olmalı” kuralı koyabilir.',
  how_title:'Nasıl çalışır?',
  step1:'USB belleğini bilgisayara tak ve VaultKey’i aç.',
  step2:'Sürücüyü seç, “Şifrele”ye bas ve parolanı belirle.',
  step3:'USB’yi başka bilgisayara taktığında dosyalar okunamaz, yalnızca VaultKey.exe görünür.',
  step4:'VaultKey.exe’yi çalıştırıp parolanı gir, dosyaların açılsın.',
  step5:'İşin bitince “Kilitle”ye basarak tekrar koru.'},
 info:{ss:"Windows SmartScreen uyarısı çıkarsa “Daha fazla bilgi” → “Yine de çalıştır”a bas. Az tanınan yayıncıların .exe dosyalarında bu uyarı görülebilir. Bunu yalnızca dosyayı resmi GitHub sayfamızdan indirdiysen yap.",priv_t:"Gizlilik",priv:"VaultKey internete bağlanmaz, hiçbir veri toplamaz veya göndermez.",req_t:"Sistem gereksinimleri",req_os:"Windows 7 veya üstü",req_ram:"En az 2 GB RAM",req_net:".NET çalışma zamanı gereklidir",faq_t:"Sık sorulan sorular",q1:"Parolamı unutursam?",a1:"Kurtarma kodunla sıfırlayabilirsin. Parolayı ve kodu birlikte kaybedersen dosyalar kurtarılamayabilir.",q2:"Antivirüs engellerse ne yapmalıyım?",a2:"Dosyayı resmi GitHub sayfamızdan indirdiğini kontrol et, ardından antivirüsünde yalnızca VaultKey.exe için istisna ekle. Antivirüsü tamamen kapatma.",q3:"Sürücüyü farklı bilgisayarda açabilir miyim?",a3:"Evet. VaultKey.exe’yi çalıştırıp parolanı gir. O bilgisayarda Windows ve .NET bulunmalı."},
 notfound:{title:"VaultKey – Sayfa bulunamadı",h1:"Sayfa bulunamadı",p:"Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.",btn:"Ana sayfaya dön"},
 download:{title:'VaultKey – İndir',h1:'VaultKey’i indir',
  p:'Windows için. İndirdiğin VaultKey.exe dosyasını USB belleğinin içine kopyala.',
  btn:'GitHub’tan indir',
  note:'İndirmeden önce uygulamanın arayüzünü incelemek ister misin?',
  try_link:'Simülasyonu dene →'},
 license:{title:'VaultKey Kullanıcı Lisansı',
  subtitle:'Sürüm 1.0 · 17 Aralık 2026 · © 2026 NightFox Studio. Tüm hakları saklıdır.',
  intro:'VaultKey’i indirerek veya kullanarak aşağıdaki koşulları kabul etmiş olursun.',
  h1:'1. Hak sahibi',p1:'VaultKey yazılımı, arayüzü, ikonu ve bu sitenin özgün içeriği NightFox Studio’ya aittir. Bu lisans mülkiyet devretmez.',
  h2:'2. Verilen haklar',p2:'VaultKey’i kendi cihazlarında ve kullanma yetkin olan USB belleklerde kullanabilirsin. Bu hak münhasır değildir ve devredilemez. Kurum içi kullanım da bu koşullara tabidir.',
  h3:'3. Yasaklar',p3:'NightFox Studio’nun yazılı izni olmadan yazılımı satamaz, kiralayamaz, yeniden dağıtamaz, değiştirilmiş sürümünü yayınlayamaz veya VaultKey adını ve ikonunu kullanamazsın. Tersine mühendislik yalnızca kanunun izin verdiği ölçüde yapılabilir.',
  h4:'4. Hukuka uygun kullanım',p4:'Yazılımı sana ait olmayan veya yetkin bulunmayan verileri şifrelemek ya da erişime kapatmak için kullanamazsın.',
  h5:'5. Parola ve yedek',p5:'Parola ve kurtarma kodunun saklanması kullanıcıya aittir. İkisi de kaybolursa dosyalar kurtarılamayabilir. Şifrelemeden önce yedek al.',
  h6:'6. Simülasyon',p6:'Sitedeki demo gerçek şifreleme yapmaz ve gerçek dosyaları korumaz.',
  h7:'7. Sorumluluk',p7:'Yazılım, yürürlükteki hukukun izin verdiği ölçüde “olduğu gibi” sunulur. Kasıt ve ağır kusurdan doğan sorumluluk ile tüketicilerin kanuni hakları saklıdır.',
  h8:'8. Sona erme ve hukuk',p8:'Koşullar ihlal edilirse kullanım hakkı sona erer. Bu lisansa Türkiye Cumhuriyeti hukuku uygulanır.',
  third_party_title:'Üçüncü taraf bileşenler',
  third_party_note:'Aşağıdaki bileşenler kendi lisanslarıyla kullanılır. Yukarıdaki kısıtlamalar onlara uygulanmaz.',
  comp_popper:'Popper (Bootstrap paketi içinde)',comp_inter:'Inter yazı tipi',mit:'MIT Lisansı'},
 sim:{title:'VaultKey – USB Güvenlik Demosu',
  overlay_h:'VaultKey simülasyonu',
  overlay_p:'Bir sürücüyü kilitle, aç ve yanlış parola dene. Demo parolası:',
  overlay_btn:'Simülasyonu Başlat',overlay_back:'Tanıtım sayfasına dön',
  my_computer:'Bu Bilgisayar',app_name:'VaultKey',
  alert_pc:'Bu Bilgisayar: {n} USB sürücü takılı.',
  settings_btn:'Ayarlar',close_aria:'Kapat',
  auto_label:'İşlem yapılmazsa otomatik kilitle',
  auto_off:'Kapalı',auto_30:'30 saniye sonra (deneme)',auto_300:'5 dakika sonra',auto_900:'15 dakika sonra',
  rec_label:'Kurtarma kodu oluştur',
  policy_label:'Kurumsal politika: Tüm USB’ler şifreli olmalı',
  footer_note:'Bu bir arayüz simülasyonudur, gerçek şifreleme yapılmaz. Demo parolası:',
  taskbar_back:'Siteye dön',
  set_title:'Parola belirle',set_ph1:'Parola (en az 8 karakter)',set_strength_default:'Parola gücü',
  set_ph2:'Parolayı tekrar yaz',set_btn:'Şifrele',
  open_title:'Kilidi aç',open_ph:'Parola veya kurtarma kodu',open_btn:'Parola ile Aç',
  code_title:'Kurtarma kodun',code_p:'Bu kod yalnızca bir kez gösterilir. Güvenli bir yere not et.',code_btn:'Kaydettim',
  drive_used:'{used} GB dolu / {total} GB',
  status_out:'Çıkarıldı',status_plain:'Şifresiz',status_locked:'🔒 Kilitli',status_unlocked:'🔓 Açık',
  out_msg:'{name} çıkarıldı.',replug_btn:'Yeniden Tak',
  lock_btn:'Kilitle',eject_btn:'Çıkar',
  policy_alert:'Politika ihlali: Bu sürücü şifrelenmeli.',
  folder_docs:'Belgeler',folder_photos:'Fotoğraflar',folder_projects:'Projeler',
  progress_encrypting:'Şifreleniyor',progress_unlocking:'Kilit açılıyor',progress_tmpl:'{verb}... %{pct}',
  strength_weak:'Zayıf',strength_medium:'Orta',strength_strong:'Güçlü',
  err_len:'Parola en az 8 karakter olmalı.',err_match:'Parolalar eşleşmiyor.',
  wrong_pw:'Yanlış parola. Kalan deneme hakkı: {n}',
  locked_wait:'Çok fazla yanlış deneme. {s} saniye bekle.',
  retry_msg:'Tekrar deneyebilirsin. 3 hakkın var.',
  locale:'tr-TR'}
},
en:{
 common:{nav_tanitim:'Overview',nav_indir:'Download',nav_sim:'Simulation',nav_lisans:'License',
  footer:'© 2026 NightFox Studio. All rights reserved. NightFox Studio is the license holder of VaultKey.',
  footer_license:'License terms'},
 home:{title:'VaultKey – Password protection for your USB drive',
  h1:'Even if you lose your USB drive, your files stay locked',
  lead:'VaultKey is a security app that encrypts files on a USB drive and prevents them from being opened or run without the password.',
  btn_sim:'Start the simulation',btn_indir:'Download',
  f1_t:'Password protection',f1_d:'Files are encrypted. Their contents can’t be accessed without the correct password.',
  f2_t:'Attempt limit',f2_d:'After 3 wrong attempts, the app locks itself temporarily.',
  f3_t:'Recovery code',f3_d:'A one-time code you can use if you forget your password.',
  f4_t:'No installation needed',f4_d:'The app lives inside the USB drive and is the only file that stays unencrypted.',
  f5_t:'Auto-lock',f5_d:'If there’s no activity for the time you set, the drive locks itself again.',
  f6_t:'Personal and business use',f6_d:'Small businesses and IT teams can enforce an “every USB drive must be encrypted” policy.',
  how_title:'How it works',
  step1:'Plug in your USB drive and open VaultKey.',
  step2:'Select the drive, hit “Encrypt”, and set your password.',
  step3:'When you plug the drive into another computer, the files can’t be read — only VaultKey.exe is visible.',
  step4:'Run VaultKey.exe and enter your password to unlock the files.',
  step5:'When you’re done, hit “Lock” to protect it again.'},
 info:{ss:"If Windows SmartScreen shows a warning, click “More info” → “Run anyway”. This can happen with .exe files from less-known publishers. Only do this if you downloaded the file from our official GitHub page.",priv_t:"Privacy",priv:"VaultKey does not connect to the internet and does not collect or send any data.",req_t:"System requirements",req_os:"Windows 7 or later",req_ram:"At least 2 GB of RAM",req_net:"A .NET runtime is required",faq_t:"Frequently asked questions",q1:"What if I forget my password?",a1:"You can reset it with your recovery code. If you lose both the password and the code, your files may be unrecoverable.",q2:"What if my antivirus blocks it?",a2:"Check that you downloaded the file from our official GitHub page, then add an exception for VaultKey.exe only. Don’t turn your antivirus off.",q3:"Can I open the drive on another computer?",a3:"Yes. Run VaultKey.exe and enter your password. That computer needs Windows and .NET."},
 notfound:{title:"VaultKey – Page not found",h1:"Page not found",p:"The page you’re looking for may have moved or never existed.",btn:"Back to home"},
 download:{title:'VaultKey – Download',h1:'Download VaultKey',
  p:'For Windows. Copy the VaultKey.exe file you downloaded onto your USB drive.',
  btn:'Download from GitHub',
  note:'Want to check out the app’s interface before downloading?',
  try_link:'Try the simulation →'},
 license:{title:'VaultKey End User License',
  subtitle:'Version 1.0 · December 17, 2026 · © 2026 NightFox Studio. All rights reserved.',
  intro:'By downloading or using VaultKey, you agree to the following terms.',
  h1:'1. Ownership',p1:'The VaultKey software, its interface, icon, and the original content of this site belong to NightFox Studio. This license does not transfer ownership.',
  h2:'2. Rights granted',p2:'You may use VaultKey on your own devices and on USB drives you are authorized to use. This right is non-exclusive and non-transferable. Internal use within an organization is also subject to these terms.',
  h3:'3. Restrictions',p3:'Without NightFox Studio’s written permission, you may not sell, rent out, redistribute, or publish a modified version of the software, nor use the VaultKey name or icon. Reverse engineering is only permitted to the extent allowed by law.',
  h4:'4. Lawful use',p4:'You may not use the software to encrypt or restrict access to data that doesn’t belong to you or that you are not authorized to handle.',
  h5:'5. Password and backup',p5:'Keeping track of your password and recovery code is your own responsibility. If you lose both, your files may become unrecoverable. Back up your data before encrypting.',
  h6:'6. Simulation',p6:'The demo on this site does not perform real encryption and does not protect real files.',
  h7:'7. Liability',p7:'The software is provided “as is” to the extent permitted by applicable law. Liability for intent and gross negligence, as well as consumers’ statutory rights, remain unaffected.',
  h8:'8. Termination and governing law',p8:'Your right to use the software ends if these terms are violated. This license is governed by the laws of the Republic of Türkiye.',
  third_party_title:'Third-party components',
  third_party_note:'The components below are used under their own licenses. The restrictions above do not apply to them.',
  comp_popper:'Popper (bundled with Bootstrap)',comp_inter:'Inter font',mit:'MIT License'},
 sim:{title:'VaultKey – USB Security Demo',
  overlay_h:'VaultKey simulation',
  overlay_p:'Lock a drive, unlock it, and try a wrong password. Demo password:',
  overlay_btn:'Start the simulation',overlay_back:'Back to the overview page',
  my_computer:'This PC',app_name:'VaultKey',
  alert_pc:'This PC: {n} USB drive(s) connected.',
  settings_btn:'Settings',close_aria:'Close',
  auto_label:'Auto-lock after inactivity',
  auto_off:'Off',auto_30:'After 30 seconds (test)',auto_300:'After 5 minutes',auto_900:'After 15 minutes',
  rec_label:'Generate a recovery code',
  policy_label:'Corporate policy: every USB drive must be encrypted',
  footer_note:'This is a UI simulation only — no real encryption takes place. Demo password:',
  taskbar_back:'Back to site',
  set_title:'Set a password',set_ph1:'Password (at least 8 characters)',set_strength_default:'Password strength',
  set_ph2:'Re-enter the password',set_btn:'Encrypt',
  open_title:'Unlock',open_ph:'Password or recovery code',open_btn:'Unlock with password',
  code_title:'Your recovery code',code_p:'This code is shown only once. Write it down somewhere safe.',code_btn:'I’ve saved it',
  drive_used:'{used} GB used / {total} GB',
  status_out:'Ejected',status_plain:'Unencrypted',status_locked:'🔒 Locked',status_unlocked:'🔓 Unlocked',
  out_msg:'{name} was ejected.',replug_btn:'Reconnect',
  lock_btn:'Lock',eject_btn:'Eject',
  policy_alert:'Policy violation: this drive must be encrypted.',
  folder_docs:'Documents',folder_photos:'Photos',folder_projects:'Projects',
  progress_encrypting:'Encrypting',progress_unlocking:'Unlocking',progress_tmpl:'{verb}… {pct}%',
  strength_weak:'Weak',strength_medium:'Medium',strength_strong:'Strong',
  err_len:'Password must be at least 8 characters.',err_match:'Passwords don’t match.',
  wrong_pw:'Wrong password. Attempts left: {n}',
  locked_wait:'Too many wrong attempts. Wait {s} seconds.',
  retry_msg:'You can try again. You have 3 attempts.',
  locale:'en-US'}
},
ru:{
 common:{nav_tanitim:'Обзор',nav_indir:'Скачать',nav_sim:'Симуляция',nav_lisans:'Лицензия',
  footer:'© 2026 NightFox Studio. Все права защищены. Правообладателем VaultKey является NightFox Studio.',
  footer_license:'Условия лицензии'},
 home:{title:'VaultKey — защита паролем для вашего USB-накопителя',
  h1:'Даже если вы потеряете USB-накопитель, файлы останутся под замком',
  lead:'VaultKey — это приложение безопасности, которое шифрует файлы на USB-накопителе и не позволяет открывать или запускать их без пароля.',
  btn_sim:'Запустить симуляцию',btn_indir:'Скачать',
  f1_t:'Защита паролем',f1_d:'Файлы шифруются. Доступ к содержимому невозможен без правильного пароля.',
  f2_t:'Ограничение попыток',f2_d:'После 3 неверных попыток приложение временно блокируется.',
  f3_t:'Код восстановления',f3_d:'Одноразовый код, которым можно воспользоваться, если вы забыли пароль.',
  f4_t:'Не требует установки',f4_d:'Приложение находится прямо на USB-накопителе и является единственным незашифрованным файлом.',
  f5_t:'Автоблокировка',f5_d:'Если в течение заданного времени нет активности, накопитель снова блокируется.',
  f6_t:'Для частных лиц и компаний',f6_d:'Малый бизнес и IT-команды могут ввести правило «все USB-накопители должны быть зашифрованы».',
  how_title:'Как это работает',
  step1:'Подключите USB-накопитель к компьютеру и откройте VaultKey.',
  step2:'Выберите накопитель, нажмите «Зашифровать» и задайте пароль.',
  step3:'При подключении к другому компьютеру файлы нельзя прочитать — виден только VaultKey.exe.',
  step4:'Запустите VaultKey.exe, введите пароль — и файлы откроются.',
  step5:'Когда закончите, нажмите «Заблокировать», чтобы снова защитить накопитель.'},
 info:{ss:"Если Windows SmartScreen покажет предупреждение, нажмите «Подробнее» → «Выполнить в любом случае». Так бывает с .exe-файлами малоизвестных издателей. Делайте это, только если скачали файл с нашей официальной страницы GitHub.",priv_t:"Конфиденциальность",priv:"VaultKey не подключается к интернету, не собирает и не отправляет никаких данных.",req_t:"Системные требования",req_os:"Windows 7 или новее",req_ram:"Не менее 2 ГБ ОЗУ",req_net:"Требуется среда выполнения .NET",faq_t:"Частые вопросы",q1:"Что делать, если я забыл пароль?",a1:"Его можно сбросить с помощью кода восстановления. Если потерять и пароль, и код, файлы могут оказаться невосстановимыми.",q2:"Что делать, если антивирус блокирует программу?",a2:"Убедитесь, что скачали файл с нашей официальной страницы GitHub, и добавьте в исключения только VaultKey.exe. Не отключайте антивирус.",q3:"Можно ли открыть накопитель на другом компьютере?",a3:"Да. Запустите VaultKey.exe и введите пароль. На этом компьютере нужны Windows и .NET."},
 notfound:{title:"VaultKey — Страница не найдена",h1:"Страница не найдена",p:"Возможно, страница перемещена или никогда не существовала.",btn:"На главную"},
 download:{title:'VaultKey — Скачать',h1:'Скачать VaultKey',
  p:'Для Windows. Скопируйте скачанный файл VaultKey.exe на USB-накопитель.',
  btn:'Скачать с GitHub',
  note:'Хотите посмотреть интерфейс приложения перед скачиванием?',
  try_link:'Попробовать симуляцию →'},
 license:{title:'Пользовательская лицензия VaultKey',
  subtitle:'Версия 1.0 · 17 декабря 2026 г. · © 2026 NightFox Studio. Все права защищены.',
  intro:'Скачивая или используя VaultKey, вы соглашаетесь со следующими условиями.',
  h1:'1. Правообладатель',p1:'Программное обеспечение VaultKey, его интерфейс, значок и оригинальный контент этого сайта принадлежат NightFox Studio. Эта лицензия не передаёт право собственности.',
  h2:'2. Предоставляемые права',p2:'Вы можете использовать VaultKey на своих устройствах и на USB-накопителях, на использование которых у вас есть права. Это право не является исключительным и не подлежит передаче. Использование внутри организации также подчиняется этим условиям.',
  h3:'3. Запреты',p3:'Без письменного разрешения NightFox Studio вы не можете продавать, сдавать в аренду, распространять, публиковать изменённую версию программного обеспечения, а также использовать название и значок VaultKey. Реверс-инжиниринг допускается только в пределах, разрешённых законом.',
  h4:'4. Законное использование',p4:'Вы не можете использовать программное обеспечение для шифрования или ограничения доступа к данным, которые вам не принадлежат или на которые у вас нет прав.',
  h5:'5. Пароль и резервная копия',p5:'Хранение пароля и кода восстановления — ответственность пользователя. Если оба будут утеряны, файлы могут оказаться невосстановимыми. Сделайте резервную копию перед шифрованием.',
  h6:'6. Симуляция',p6:'Демо-версия на сайте не выполняет реального шифрования и не защищает реальные файлы.',
  h7:'7. Ответственность',p7:'Программное обеспечение предоставляется «как есть» в пределах, допускаемых действующим законодательством. Ответственность за умысел и грубую неосторожность, а также законные права потребителей сохраняются.',
  h8:'8. Прекращение действия и применимое право',p8:'Право на использование прекращается в случае нарушения условий. К данной лицензии применяется законодательство Турецкой Республики.',
  third_party_title:'Компоненты сторонних разработчиков',
  third_party_note:'Указанные ниже компоненты используются на условиях собственных лицензий. Приведённые выше ограничения на них не распространяются.',
  comp_popper:'Popper (входит в пакет Bootstrap)',comp_inter:'Шрифт Inter',mit:'Лицензия MIT'},
 sim:{title:'VaultKey — демо защиты USB',
  overlay_h:'Симуляция VaultKey',
  overlay_p:'Заблокируйте накопитель, разблокируйте его и попробуйте неверный пароль. Демо-пароль:',
  overlay_btn:'Запустить симуляцию',overlay_back:'Вернуться на главную страницу',
  my_computer:'Этот компьютер',app_name:'VaultKey',
  alert_pc:'Этот компьютер: подключено USB-накопителей — {n}.',
  settings_btn:'Настройки',close_aria:'Закрыть',
  auto_label:'Автоблокировка при бездействии',
  auto_off:'Выкл.',auto_30:'Через 30 секунд (тест)',auto_300:'Через 5 минут',auto_900:'Через 15 минут',
  rec_label:'Создать код восстановления',
  policy_label:'Корпоративная политика: все USB-накопители должны быть зашифрованы',
  footer_note:'Это лишь симуляция интерфейса, реального шифрования не происходит. Демо-пароль:',
  taskbar_back:'Вернуться на сайт',
  set_title:'Задать пароль',set_ph1:'Пароль (не менее 8 символов)',set_strength_default:'Надёжность пароля',
  set_ph2:'Повторите пароль',set_btn:'Зашифровать',
  open_title:'Разблокировать',open_ph:'Пароль или код восстановления',open_btn:'Разблокировать паролем',
  code_title:'Ваш код восстановления',code_p:'Этот код показывается только один раз. Сохраните его в надёжном месте.',code_btn:'Я сохранил(а)',
  drive_used:'{used} ГБ занято / {total} ГБ',
  status_out:'Извлечён',status_plain:'Не зашифрован',status_locked:'🔒 Заблокирован',status_unlocked:'🔓 Разблокирован',
  out_msg:'{name} извлечён.',replug_btn:'Подключить снова',
  lock_btn:'Заблокировать',eject_btn:'Извлечь',
  policy_alert:'Нарушение политики: этот накопитель должен быть зашифрован.',
  folder_docs:'Документы',folder_photos:'Фотографии',folder_projects:'Проекты',
  progress_encrypting:'Шифрование',progress_unlocking:'Разблокировка',progress_tmpl:'{verb}… {pct}%',
  strength_weak:'Слабый',strength_medium:'Средний',strength_strong:'Надёжный',
  err_len:'Пароль должен содержать не менее 8 символов.',err_match:'Пароли не совпадают.',
  wrong_pw:'Неверный пароль. Осталось попыток: {n}',
  locked_wait:'Слишком много неверных попыток. Подождите {s} сек.',
  retry_msg:'Можете попробовать снова. У вас есть 3 попытки.',
  locale:'ru-RU'}
},
ar:{
 common:{nav_tanitim:'نظرة عامة',nav_indir:'تحميل',nav_sim:'محاكاة',nav_lisans:'الترخيص',
  footer:'© 2026 NightFox Studio. جميع الحقوق محفوظة. تمتلك NightFox Studio ترخيص VaultKey.',
  footer_license:'شروط الترخيص'},
 home:{title:'VaultKey – حماية بكلمة مرور لذاكرة USB الخاصة بك',
  h1:'حتى لو فقدت ذاكرة USB، تبقى ملفاتك مقفلة',
  lead:'VaultKey هو تطبيق أمان يقوم بتشفير الملفات الموجودة على ذاكرة USB، ويمنع فتحها أو تشغيلها دون إدخال كلمة المرور.',
  btn_sim:'ابدأ المحاكاة',btn_indir:'تحميل',
  f1_t:'حماية بكلمة مرور',f1_d:'يتم تشفير الملفات، ولا يمكن الوصول إلى محتواها دون إدخال كلمة المرور الصحيحة.',
  f2_t:'حد المحاولات',f2_d:'بعد 3 محاولات خاطئة، يتم قفل التطبيق مؤقتًا.',
  f3_t:'رمز الاسترداد',f3_d:'رمز يُعرض مرة واحدة فقط يمكنك استخدامه إذا نسيت كلمة المرور.',
  f4_t:'لا يتطلب تثبيتًا',f4_d:'يبقى التطبيق داخل ذاكرة USB، وهو الملف الوحيد غير المشفّر.',
  f5_t:'قفل تلقائي',f5_d:'إذا لم يتم أي إجراء خلال المدة التي تحددها، يُقفل القرص من جديد.',
  f6_t:'للاستخدام الفردي والمؤسسي',f6_d:'يمكن للشركات الصغيرة وفرق تقنية المعلومات تطبيق سياسة "يجب تشفير جميع ذواكر USB".',
  how_title:'كيف يعمل؟',
  step1:'قم بتوصيل ذاكرة USB بالكمبيوتر وافتح VaultKey.',
  step2:'اختر القرص، اضغط على "تشفير" وحدد كلمة المرور.',
  step3:'عند توصيل الذاكرة بكمبيوتر آخر، لا يمكن قراءة الملفات، ويظهر فقط VaultKey.exe.',
  step4:'شغّل VaultKey.exe وأدخل كلمة المرور لفتح الملفات.',
  step5:'عند الانتهاء، اضغط على "قفل" لحمايتها مرة أخرى.'},
 info:{ss:"إذا ظهر تحذير من Windows SmartScreen، اضغط على \"مزيد من المعلومات\" ← \"التشغيل على أي حال\". قد يظهر هذا التحذير مع ملفات ‎.exe من ناشرين غير معروفين. لا تفعل ذلك إلا إذا نزّلت الملف من صفحتنا الرسمية على GitHub.",priv_t:"الخصوصية",priv:"لا يتصل VaultKey بالإنترنت، ولا يجمع أي بيانات أو يرسلها.",req_t:"متطلبات النظام",req_os:"Windows 7 أو أحدث",req_ram:"ذاكرة RAM بسعة 2 جيجابايت على الأقل",req_net:"يتطلب بيئة تشغيل ‎.NET",faq_t:"الأسئلة الشائعة",q1:"ماذا لو نسيت كلمة المرور؟",a1:"يمكنك إعادة تعيينها برمز الاسترداد. إذا فقدت كلمة المرور والرمز معًا، فقد لا يمكن استعادة الملفات.",q2:"ماذا أفعل إذا حظره برنامج مكافحة الفيروسات؟",a2:"تأكد من أنك نزّلت الملف من صفحتنا الرسمية على GitHub، ثم أضف استثناءً لملف VaultKey.exe فقط. لا توقف برنامج الحماية.",q3:"هل يمكنني فتح القرص على كمبيوتر آخر؟",a3:"نعم. شغّل VaultKey.exe وأدخل كلمة المرور. يجب أن يتوفر على ذلك الكمبيوتر Windows و‎.NET."},
 notfound:{title:"VaultKey – الصفحة غير موجودة",h1:"الصفحة غير موجودة",p:"ربما تم نقل الصفحة التي تبحث عنها أو أنها غير موجودة أصلًا.",btn:"العودة إلى الرئيسية"},
 download:{title:'VaultKey – تحميل',h1:'تحميل VaultKey',
  p:'لنظام Windows. انسخ ملف VaultKey.exe الذي قمت بتنزيله إلى داخل ذاكرة USB.',
  btn:'تحميل من GitHub',
  note:'هل ترغب في تجربة واجهة التطبيق قبل التحميل؟',
  try_link:'جرّب المحاكاة ←'},
 license:{title:'ترخيص المستخدم النهائي لتطبيق VaultKey',
  subtitle:'الإصدار 1.0 · 17 ديسمبر 2026 · © 2026 NightFox Studio. جميع الحقوق محفوظة.',
  intro:'بتنزيلك لتطبيق VaultKey أو استخدامه، فإنك توافق على الشروط التالية.',
  h1:'1. المالك',p1:'برنامج VaultKey وواجهته وأيقونته والمحتوى الأصلي لهذا الموقع ملك لشركة NightFox Studio. هذا الترخيص لا ينقل الملكية.',
  h2:'2. الحقوق الممنوحة',p2:'يمكنك استخدام VaultKey على أجهزتك الخاصة وعلى ذواكر USB التي تملك صلاحية استخدامها. هذا الحق غير حصري وغير قابل للتحويل. يخضع الاستخدام داخل المؤسسات أيضًا لهذه الشروط.',
  h3:'3. المحظورات',p3:'دون إذن كتابي من NightFox Studio، لا يجوز لك بيع البرنامج أو تأجيره أو إعادة توزيعه أو نشر نسخة معدّلة منه، كما لا يجوز استخدام اسم VaultKey أو أيقونته. لا يُسمح بالهندسة العكسية إلا في الحدود التي يسمح بها القانون.',
  h4:'4. الاستخدام القانوني',p4:'لا يجوز لك استخدام البرنامج لتشفير أو تقييد الوصول إلى بيانات لا تملكها أو لا تملك صلاحية التصرف فيها.',
  h5:'5. كلمة المرور والنسخ الاحتياطي',p5:'حفظ كلمة المرور ورمز الاسترداد هو مسؤولية المستخدم. في حال فقدان كليهما، قد لا يمكن استعادة الملفات. يُرجى أخذ نسخة احتياطية قبل التشفير.',
  h6:'6. المحاكاة',p6:'النسخة التجريبية على هذا الموقع لا تقوم بتشفير حقيقي ولا تحمي ملفات حقيقية.',
  h7:'7. المسؤولية',p7:'يُقدَّم البرنامج "كما هو" ضمن الحدود التي يسمح بها القانون المعمول به. تبقى المسؤولية عن القصد والإهمال الجسيم، وكذلك الحقوق القانونية للمستهلكين، سارية.',
  h8:'8. الإنهاء والقانون المطبق',p8:'ينتهي حق الاستخدام في حال مخالفة هذه الشروط. يخضع هذا الترخيص لقوانين جمهورية تركيا.',
  third_party_title:'مكونات من جهات خارجية',
  third_party_note:'يتم استخدام المكونات أدناه بموجب تراخيصها الخاصة. لا تنطبق القيود المذكورة أعلاه عليها.',
  comp_popper:'Popper (ضمن حزمة Bootstrap)',comp_inter:'خط Inter',mit:'رخصة MIT'},
 sim:{title:'VaultKey – عرض توضيحي لأمان USB',
  overlay_h:'محاكاة VaultKey',
  overlay_p:'قم بقفل قرص وفك قفله وجرّب كلمة مرور خاطئة. كلمة المرور التجريبية:',
  overlay_btn:'ابدأ المحاكاة',overlay_back:'العودة إلى صفحة النظرة العامة',
  my_computer:'هذا الجهاز',app_name:'VaultKey',
  alert_pc:'هذا الجهاز: {n} ذاكرة USB متصلة.',
  settings_btn:'الإعدادات',close_aria:'إغلاق',
  auto_label:'القفل التلقائي عند عدم النشاط',
  auto_off:'إيقاف',auto_30:'بعد 30 ثانية (تجربة)',auto_300:'بعد 5 دقائق',auto_900:'بعد 15 دقيقة',
  rec_label:'إنشاء رمز استرداد',
  policy_label:'سياسة الشركة: يجب تشفير جميع ذواكر USB',
  footer_note:'هذه مجرد محاكاة للواجهة، ولا يتم أي تشفير حقيقي. كلمة المرور التجريبية:',
  taskbar_back:'العودة إلى الموقع',
  set_title:'تعيين كلمة مرور',set_ph1:'كلمة المرور (8 أحرف على الأقل)',set_strength_default:'قوة كلمة المرور',
  set_ph2:'أعد إدخال كلمة المرور',set_btn:'تشفير',
  open_title:'فتح القفل',open_ph:'كلمة المرور أو رمز الاسترداد',open_btn:'فتح باستخدام كلمة المرور',
  code_title:'رمز الاسترداد الخاص بك',code_p:'يُعرض هذا الرمز مرة واحدة فقط. احتفظ به في مكان آمن.',code_btn:'لقد حفظته',
  drive_used:'{used} جيجابايت مُستخدم / {total} جيجابايت',
  status_out:'تم الإخراج',status_plain:'غير مشفّر',status_locked:'🔒 مقفل',status_unlocked:'🔓 مفتوح',
  out_msg:'تم إخراج {name}.',replug_btn:'إعادة التوصيل',
  lock_btn:'قفل',eject_btn:'إخراج',
  policy_alert:'مخالفة للسياسة: يجب تشفير هذا القرص.',
  folder_docs:'المستندات',folder_photos:'الصور',folder_projects:'المشاريع',
  progress_encrypting:'جارٍ التشفير',progress_unlocking:'جارٍ فتح القفل',progress_tmpl:'{verb}... %{pct}',
  strength_weak:'ضعيف',strength_medium:'متوسط',strength_strong:'قوي',
  err_len:'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.',err_match:'كلمتا المرور غير متطابقتين.',
  wrong_pw:'كلمة مرور خاطئة. المحاولات المتبقية: {n}',
  locked_wait:'عدد كبير جدًا من المحاولات الخاطئة. انتظر {s} ثانية.',
  retry_msg:'يمكنك المحاولة مرة أخرى. لديك 3 محاولات.',
  locale:'ar-SA'}
}
};

function vkLang(){ return localStorage.getItem('vk_lang') || 'tr'; }

function vkT(path, vars){
  var lang = vkLang();
  var dict = window.I18N[lang] || window.I18N.tr;
  var parts = path.split('.');
  var v = dict;
  for (var i=0;i<parts.length;i++){ v = v && v[parts[i]]; }
  if (v == null){
    var f = window.I18N.tr;
    for (var j=0;j<parts.length;j++){ f = f && f[parts[j]]; }
    v = f;
  }
  if (typeof v === 'string' && vars){
    Object.keys(vars).forEach(function(k){
      v = v.replace(new RegExp('\\{'+k+'\\}','g'), vars[k]);
    });
  }
  return v || '';
}

function vkApply(){
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    el.textContent = vkT(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el){
    el.placeholder = vkT(el.getAttribute('data-i18n-placeholder'));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function(el){
    el.setAttribute('aria-label', vkT(el.getAttribute('data-i18n-aria')));
  });
  var titleKey = document.body.getAttribute('data-i18n-title');
  if (titleKey) document.title = vkT(titleKey);
  document.querySelectorAll('.vk-lang-btn').forEach(function(el){
    el.textContent = vkLang().toUpperCase();
  });
  document.querySelectorAll('.vk-lang-item').forEach(function(el){
    el.classList.toggle('active', el.getAttribute('data-lang') === vkLang());
  });
}

function setLang(lang){
  localStorage.setItem('vk_lang', lang);
  var rtl = lang === 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  var bsCss = document.getElementById('bs-css');
  if (bsCss){
    bsCss.href = rtl
      ? 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css'
      : 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';
  }
  vkApply();
  if (typeof window.vkOnLangChange === 'function') window.vkOnLangChange();
}

document.addEventListener('DOMContentLoaded', function(){ setLang(vkLang()); });
