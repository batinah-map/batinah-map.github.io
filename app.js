{
const LANGS=[['fa','فا','fa-IR'],['ar','ع','ar-EG'],['en','EN','en-GB']];
const UI={
 q:['جستجو: شهر، مرکز درمانی، کارواش…','بحث: مدينة، مركز صحي، غسيل سيارات…','Search: town, clinic, car wash…'],
 map:['نقشه','الخريطة','Map'],live:['کار و خانه','العمل والسكن','Work and home'],trips:['گردش','رحلات','Trips'],
 L:{plain:['بدون نشانه','بلا رموز','No pins'],health:['درمانی دولتی','صحة حكومية','Gov. health'],trips:['دیدنی و آفرود','سياحة ودفع رباعي','Nature and 4x4'],ev:['شارژر برقی','شواحن','EV chargers'],hotel:['هتل','فنادق','Hotels'],fuel:['پمپ بنزین','وقود','Fuel'],shop:['خرید','تسوق','Shopping'],car:['BYD و Denza','BYD وDenza','BYD, Denza'],office:['اداری','دوائر','Offices'],cafe:['کافه','مقاه','Cafés'],rest:['رستوران','مطاعم','Restaurants'],wc:['دستشویی','دورات مياه','Toilets']},
 start:['روی یک شهر بزن','اضغط على مدينة','Tap a town'],startp:['آن منطقه روی نقشه روشن می‌شود و جمعیت، آب‌وهوا، مراکز درمانی و فاصله‌هایش باز می‌شود.','ستظهر حدودها وسكانها ومناخها ومراكزها الصحية والمسافات وأماكنها السياحية.','See its border, population, climate, health facilities, distances and places to visit.'],
 home:['خانهٔ من','منزلي','My home'],homep:['همهٔ فاصله‌ها از این شهر حساب می‌شوند.','تحسب كل المسافات من هذه المدينة.','All distances are measured from this town.'],
 back:['بازگشت','رجوع','Back'],pop:['جمعیت','السكان','Population'],ele:['ارتفاع از دریا','الارتفاع عن البحر','Elevation'],area:['مساحت تقریبی','المساحة التقريبية','Approx. area'],
 m:['متر','م','m'],km:['کیلومتر','كم','km'],km2:['کیلومتر مربع','كم²','km²'],kw:['کیلووات','كيلوواط','kW'],h:['ساعت','س','h'],min:['دقیقه','د','min'],and:[' و ',' و ',' '],
 sethome:['انتخاب به‌عنوان خانهٔ من','اختيارها منزلا لي','Set as my home'],ishome:['خانهٔ من است','هذه منزلي','This is my home'],
 livesec:['زندگی','السكن','Living'],worksec:['مراکز درمانی دولتی','المراكز الصحية الحكومية','Government health facilities'],tripsec:['گردش نزدیک','رحلات قريبة','Trips nearby'],
 dist:['فاصله با خودرو','المسافة بالسيارة','Driving distance'],air:['فرودگاه مسقط','مطار مسقط','Muscat Airport'],mct:['مرکز مسقط (مطرح)','وسط مسقط (مطرح)','Central Muscat (Mutrah)'],mall:['نزدیک‌ترین مال بزرگ','أقرب مركز تسوق كبير','Nearest large mall'],evn:['نزدیک‌ترین شارژر عمومی','أقرب شاحن عام','Nearest public charger'],evdc:['نزدیک‌ترین شارژر سریع (DC)','أقرب شاحن سريع (DC)','Nearest fast charger (DC)'],svc:['تعمیرگاه رسمی BYD','مركز خدمة BYD','BYD service centre'],
 clim:['آب‌وهوا','المناخ','Climate'],climt:['دما، کمینه تا بیشینهٔ روز (°C)','الحرارة، الصغرى إلى العظمى (°م)','Daily low to high (°C)'],climr:['بارندگی ماهانه (میلی‌متر)','المطر الشهري (ملم)','Monthly rainfall (mm)'],climn:['میانگین ۱۹۹۱ تا ۲۰۲۰، نزدیک‌ترین نقطهٔ داده: ','متوسط ١٩٩١ إلى ٢٠٢٠، أقرب نقطة بيانات: ','1991 to 2020 averages, nearest data point: '],climy:['باران سالانه','المطر السنوي','Rain per year'],mm:['میلی‌متر','ملم','mm'],hot:['گرم‌ترین','الأحر','Hottest'],cold:['خنک‌ترین شب','أبرد ليل','Coolest night'],
 H:{ref:['بیمارستان مرجع','مستشفى مرجعي','Referral hospital'],wil:['بیمارستان ولایت','مستشفى الولاية','Wilayat hospital'],local:['بیمارستان محلی','مستشفى محلي','Local hospital'],poly:['مجتمع درمانی','مجمع صحي','Polyclinic'],hc:['مرکز صحی','مركز صحي','Health centre']},
 apx:['جای تقریبی','موقع تقريبي','Approx. location'],nolo:['جای دقیق تأیید نشد','الموقع غير مؤكد','Location not confirmed'],guess:['ولایت آن از روی تعداد مراکز برآورد شده','الولاية مستنتجة من أعداد المراكز','Wilayat inferred from facility counts'],
 mainonly:['در مسقط فقط بیمارستان‌های اصلی دولتی آمده‌اند.','في مسقط تظهر المستشفيات الحكومية الرئيسية فقط.','In Muscat only the main government hospitals are listed.'],none:['موردی ثبت نشده است','لا توجد بيانات','Nothing recorded'],
 K:{village:['روستا','قرية','Village'],wadi:['وادی','واد','Wadi'],mountain:['کوه و شن','جبال ورمال','Mountain, dunes'],spring:['چشمه','عين','Spring'],fort:['قلعه','قلعة','Fort'],beach:['ساحل','شاطئ','Beach'],sight:['شهری','في المدينة','City sight']},
 peak:['قله','قمة','Peak'],route:['مسیر از خانه','الطريق من المنزل','Route from home'],from:['از','من','From'],to:['تا','إلى','to'],gdir:['مسیر در Google Maps','الاتجاهات في خرائط Google','Directions in Google Maps'],gme:['مسیر از جای فعلی من','الاتجاهات من موقعي الحالي','Directions from where I am'],gsee:['دیدن در Google Maps','عرض في خرائط Google','See in Google Maps'],
 prof:['تغییر ارتفاع در مسیر','تغير الارتفاع على الطريق','Elevation along the route'],profp:['انگشتت را روی نمودار بکش تا جای آن روی نقشه دیده شود.','مرر إصبعك على الرسم لترى الموقع على الخريطة.','Slide along the chart to see the spot on the map.'],es:['شروع','البداية','Start'],ed:['مقصد','الوجهة','Destination'],emax:['بلندترین نقطه','أعلى نقطة','Highest point'],up:['مجموع بالا رفتن','مجموع الصعود','Total climb'],dn:['مجموع پایین آمدن','مجموع النزول','Total descent'],diff:['اختلاف با خانه','الفرق عن المنزل','Versus home'],
 dirt:['خاکی ثبت‌شده','ترابي مسجل','Recorded unpaved'],dirtno:['بخش خاکی در داده ثبت نشده، ولی ممکن است وجود داشته باشد.','لا يوجد مقطع ترابي مسجل، لكنه قد يوجد.','No unpaved section is recorded, though there may be one.'],
 when:['بهترین زمان','أفضل وقت','Best time'],best:['بهترین','الأفضل','Best'],okk:['مناسب','مناسب','Fine'],offs:['فصلش نیست','خارج الموسم','Off season'],calc:['برآورد از روی دما، نه از منبع سفر','تقدير من الحرارة لا من مصدر سفر','Worked out from temperature, not a travel source'],ssrc:['بر اساس منابع سفر','بحسب مصادر السفر','From travel sources'],
 c4:['4x4 لازم است','يلزم 4x4','4x4 required'],cany:['سواری معمولی','سيارة عادية','Any car'],cunk:['نوع خودرو نامشخص','نوع السيارة غير معروف','Car type unknown'],
 fl:['خطر سیلاب','خطر السيول','Flash floods'],flp:['پیش از رفتن هشدار باران را ببین و در روز بارانی نرو. از وادی در حال جریان رد نشو: عبور عمدی و خطرناک تا ۳ ماه زندان و ۵۰۰ ریال جریمه دارد.','راجع تحذيرات المطر قبل الذهاب ولا تذهب في يوم ممطر. لا تعبر واديا جاريا: العبور المتعمد الخطر عقوبته حتى ٣ أشهر سجنا و٥٠٠ ريال.','Check rain warnings and do not go on a rainy day. Never cross a flowing wadi: deliberate dangerous crossing carries up to 3 months in prison and a fine of RO 500.'],
 b5:['نکته برای Denza B5','ملاحظة لسيارة Denza B5','Note for a Denza B5'],b5p:['سایت Denza عمان فاصلهٔ کف B5 را با بار ۱۸۰ میلی‌متر نوشته است. راهنمای Oman Spirit برای وادی بنی عوف دست‌کم ۲۰۰ میلی‌متر و دندهٔ سنگین می‌خواهد. پیش از رفتن از نمایندگی بپرس. در بیشتر مسیر آنتن و پمپ بنزین نیست.','يذكر موقع Denza عمان أن خلوص B5 محملة ١٨٠ ملم، بينما يطلب دليل Oman Spirit لوادي بني عوف ٢٠٠ ملم على الأقل وغيارا ثقيلا. اسأل الوكيل قبل الذهاب. لا تغطية ولا وقود في معظم الطريق.','Denza Oman gives the B5 180 mm of ground clearance when laden. The Oman Spirit guide asks for at least 200 mm and low range in Wadi Bani Awf. Ask the dealer first. Most of the route has no signal and no fuel.'],
 onway:['شارژر سر راه','شواحن على الطريق','Chargers on the way'],onno:['در این مسیر شارژر عمومی ثبت نشده است.','لا يوجد شاحن عام مسجل على هذا الطريق.','No public charger is recorded on this route.'],atkm:['کیلومتر {0} از {1}، {2} تا مقصد','عند الكيلومتر {0} من {1}، ويبقى {2}','At km {0} from {1}, {2} to go'],nearline:['نزدیک‌ترین به مقصد، خط مستقیم','الأقرب إلى الوجهة، خط مستقيم','Closest to the destination, straight line'],
 fuel:['آخرین پمپ بنزین پیش از مقصد','آخر محطة وقود قبل الوجهة','Last fuel before the destination'],nh:['نزدیک‌ترین مرکز درمانی دولتی','أقرب مركز صحي حكومي','Nearest government health facility'],sl:['خط مستقیم','خط مستقيم','straight line'],
 where:['کجا برویم؟','إلى أين نذهب؟','Where shall we go?'],mon:['ماه','الشهر','Month'],anyk:['همه','الكل','All'],no4:['بدون 4x4','بدون 4x4','No 4x4 needed'],inmon:['در این ماه مناسب','مناسبة هذا الشهر','Good this month'],
 work:['محل کار','مكان العمل','Work'],h1:['خانه، گزینهٔ ۱','السكن، خيار ١','Home, option 1'],h2:['خانه، گزینهٔ ۲','السكن، خيار ٢','Home, option 2'],livep:['یک شهر برای کار و دو شهر برای خانه انتخاب کن. خانهٔ سبز در هر ردیف نزدیک‌تر یا بیشتر است.','اختر مدينة للعمل ومدينتين للسكن. الخانة الخضراء هي الأقرب أو الأكثر.','Pick one town for work and two for home. The green cell is the closer or larger one.'],commute:['رفت‌وآمد تا کار','الطريق إلى العمل','Commute'],inside:['داخل شهر','داخل المدينة','In town'],near45:['گردش تا ۴۵ دقیقه','رحلات خلال ٤٥ دقيقة','Trips within 45 min'],places:['جا','أماكن','places'],shops:['خرید داخل شهر','التسوق في المدينة','Shopping in town'],temp:['دمای سال','حرارة السنة','Yearly temperature'],
 power:['توان','القدرة','Power'],plug:['سوکت','المقبس','Socket'],op:['شرکت','المشغل','Operator'],unk:['نامشخص','غير معروف','Unknown'],soon:['به‌زودی','قريبا','Coming soon'],fast:['سریع','سريع','Fast'],evnote:['با Type 2 و CCS2: شارژر AC از سوکت Type 2 و شارژر سریع از CCS2 استفاده می‌کند. فقط جایی که منبع نام CCS2 را آورده، آن را نوشته‌ام. جایی که «نامشخص» است پیش از رفتن در برنامهٔ EVO Oman یا PlugShare ببین. آزاد یا خراب بودن لحظه‌ای اینجا دیده نمی‌شود.','مع Type 2 وCCS2: الشاحن المتناوب عبر Type 2 والسريع عبر CCS2. لم يكتب CCS2 إلا حيث ذكره المصدر. عند «غير معروف» تحقق من تطبيق EVO Oman أو PlugShare قبل الذهاب. لا تظهر الحالة اللحظية هنا.','With Type 2 and CCS2: AC chargers use Type 2 and fast ones CCS2. CCS2 is written only where a source names it. Where it says Unknown, check the EVO Oman app or PlugShare first. Live availability is not shown here.'],
 evlist:['شارژرها، از نزدیک به خانه','الشواحن، الأقرب إلى المنزل','Chargers, nearest to home first'],evlive:['شارژرهای اطراف من در Google Maps','الشواحن حولي في خرائط Google','Chargers around me in Google Maps'],
 live2:['نتیجهٔ به‌روز در Google Maps، اطراف ','نتائج محدثة في خرائط Google قرب ','Up-to-date results in Google Maps near '],nearhome:['از خانه','من المنزل','from home'],
 S:{wash:['کارواش','غسيل سيارات','Car wash'],fuel:['پمپ بنزین','محطة وقود','Fuel station'],pharm:['داروخانه','صيدلية','Pharmacy'],garage:['تعمیرگاه','ورشة سيارات','Garage'],food:['رستوران','مطعم','Restaurant'],school:['مدرسه','مدرسة','School'],bank:['بانک','بنك','Bank'],rent:['خانهٔ اجاره‌ای','شقق للإيجار','Homes for rent']},
 nores:['چیزی پیدا نشد. در Google Maps بگرد:','لا نتائج. ابحث في خرائط Google:','Nothing found. Search Google Maps:'],
 all:['همه','الكل','All'],nonep:['هیچ','لا شيء','None'],moreq:['همهٔ {0} مورد','كل الـ {0}','All {0}'],lessq:['کمتر','أقل','Fewer'],fromme:['از جای من','من موقعي','From me'],fromhome:['از خانهٔ من','من منزلي','From my home'],
 groups:['چیزهای روشن روی نقشه','ما يظهر على الخريطة','Shown on the map'],groupsp:['از ردیف بالای نقشه هر گروه را روشن یا خاموش کن. فهرست‌ها از نزدیک به دور مرتب‌اند.','شغّل أو أطفئ كل مجموعة من الصف أعلى الخريطة. القوائم مرتبة من الأقرب.','Turn each group on or off in the row above the map. Lists run from nearest to farthest.'],towns:['شهرها','الولايات','Towns'],zoomin:['برای دیدن {0} نقشه را نزدیک‌تر کن.','قرّب الخريطة لرؤية {0}.','Zoom in to see {0}.'],
 gmap:['Google Maps','Google Maps','Google Maps'],amap:['Apple Maps','Apple Maps','Apple Maps'],navp:['مسیر از جای فعلی تو باز می‌شود. در ماشین، برنامهٔ نقشهٔ گوشی آن را روی CarPlay نشان می‌دهد.','يفتح الطريق من موقعك الحالي. في السيارة يعرضه تطبيق الخرائط على CarPlay.','Opens the route from where you are. In the car, your phone\'s maps app shows it on CarPlay.'],
 toair:['تا فرودگاه مسقط','إلى مطار مسقط','To Muscat Airport'],more:['اطلاعات بیشتر','المزيد','More details'],
 nowhere:['الان اینجاییم','نحن هنا الآن','We are here'],gonow:['الان برو. {0} یکی از بهترین ماه‌هاست.','اذهب الآن. {0} من أفضل الأشهر.','Go now. {0} is one of the best months.'],gook:['الان می‌شود رفت، ولی بهترین وقت {0} است.','يمكن الذهاب الآن، لكن الأفضل في {0}.','You can go now, but {0} is better.'],wait:['تا {0} صبر کن.','انتظر حتى {0}.','Wait until {0}.'],
 wx:['آب‌وهوای الان و ۷ روز آینده','الطقس الآن و٧ أيام','Weather now and next 7 days'],wxl:['در حال گرفتن آب‌وهوا…','جار تحميل الطقس…','Loading the weather…'],wxno:['آب‌وهوا در دسترس نیست. این بخش فقط در نسخهٔ وب و با اینترنت کار می‌کند.','الطقس غير متاح. يعمل هذا القسم في نسخة الويب ومع الإنترنت فقط.','Weather is not available. It works only on the web version, with internet.'],wind:['باد','الرياح','Wind'],kmh:['کیلومتر در ساعت','كم/س','km/h'],rainp:['احتمال باران','احتمال المطر','Chance of rain'],today:['امروز','اليوم','Today'],
 wxw:['هشدار باران برای وادی','تحذير مطر للأودية','Rain warning for wadis'],wxwp:['برای {0} احتمال باران هست. به وادی نرو: سیل از باران کوه‌های دورتر هم می‌رسد.','يتوقع مطر يوم {0}. لا تذهب إلى الوادي: قد يأتي السيل من مطر جبال بعيدة.','Rain is possible on {0}. Stay out of the wadi: floods can come from rain on distant mountains.'],wxok:['تا ۷ روز آینده باران قابل توجهی پیش‌بینی نشده است. روز رفتن دوباره ببین.','لا يتوقع مطر مهم خلال ٧ أيام. تحقق مجددا يوم الذهاب.','No significant rain is forecast for the next 7 days. Check again on the day.'],
 W:{clear:['صاف','صحو','Clear'],cloud:['ابری','غائم','Cloudy'],fog:['مه یا غبار','ضباب','Fog'],rain:['باران','مطر','Rain'],storm:['رعدوبرق','عاصفة رعدية','Thunderstorm']},
 hotelp:['پیش از رفتن تلفن بزن یا در Google Maps ببین؛ باز بودن و قیمت اینجا تأیید نشده است.','اتصل أو تحقق في خرائط Google قبل الذهاب؛ لم نتأكد هنا من السعر أو أنه مفتوح.','Call or check Google Maps before you go; whether it is open, and its price, are not confirmed here.'],
 about:['منابع و دقت داده','المصادر ودقة البيانات','Sources and accuracy'],
 ab:[['مرز شهرها از geoBoundaries و مرز استان‌ها از OpenStreetMap است و سند رسمی نیست. حوضهٔ وادی مستل در این داده داخل وادی‌المعاول افتاده، ولی منابع سفر آن را بخشی از نخل می‌دانند.','زمان و فاصله روی جاده‌های OpenStreetMap و بدون ترافیک حساب شده و تقریبی است.','ارتفاع از مدل رقومی زمین است و در کوه ممکن است ده‌ها متر خطا داشته باشد.','مراکز درمانی باطنهٔ جنوبی از خبرگزاری عمان (نوامبر ۲۰۲۳) و مقالهٔ BMC Primary Care، و باطنهٔ شمالی از سایت وزارت بهداشت عمان (دسامبر ۲۰۲۶) است. جای بیشترشان از پیوند نقشهٔ همان سایت یا OpenStreetMap آمده. نشانهٔ خط‌چین یعنی جای مرکز تقریبی است.','نوع AC برای شارژرهای تا ۲۲ کیلووات از روی توانشان برداشت شده است.','پمپ بنزین، کافه و رستوران از Overture Maps و دستشویی از OpenStreetMap است. ممکن است جایی بسته شده یا ثبت نشده باشد.','هتل‌ها از Overture Maps دست‌چین شده‌اند و رتبه‌بندی نیستند. شارژرهای باطنهٔ شمالی از Open Charge Map است و تأیید تازه ندارد.','جمعیت: سرشماری ۲۰۲۰؛ باطنهٔ شمالی برآورد ۲۰۲۱ مرکز ملی آمار (NCSI). میانگین ماهانهٔ آب‌وهوا: weatherandclimate.com. پیش‌بینی: Open-Meteo.com.'],
 ['حدود الولايات من geoBoundaries وحدود المحافظات من OpenStreetMap وليست وثيقة رسمية. يقع حوض وادي مستل في هذه البيانات داخل وادي المعاول، بينما تعده مصادر السفر جزءا من نخل.','المسافات والأزمنة محسوبة على طرق OpenStreetMap دون ازدحام وهي تقريبية.','الارتفاع من نموذج رقمي للأرض وقد يخطئ عشرات الأمتار في الجبال.','المؤسسات الصحية في جنوب الباطنة من وكالة الأنباء العمانية (نوفمبر ٢٠٢٣) ومقال BMC Primary Care، وفي شمال الباطنة من موقع وزارة الصحة (ديسمبر ٢٠٢٦). معظم المواقع من رابط الخريطة في الموقع نفسه أو OpenStreetMap. الإطار المتقطع يعني موقعا تقريبيا.','نوع AC للشواحن حتى ٢٢ كيلوواط مستنتج من قدرتها.','الوقود والمقاهي والمطاعم من Overture Maps ودورات المياه من OpenStreetMap. قد يكون بعضها مغلقا أو غير مسجل.','الفنادق مختارة من Overture Maps وليست تصنيفا. شواحن شمال الباطنة من Open Charge Map دون تأكيد حديث.','السكان: تعداد ٢٠٢٠؛ شمال الباطنة تقدير ٢٠٢١ من المركز الوطني للإحصاء. المناخ: weatherandclimate.com. التوقعات: Open-Meteo.com.'],
 ['Wilayat borders come from geoBoundaries and governorate borders from OpenStreetMap; they are not official documents. This data puts the Wadi Mistal basin inside Wadi Al Maawil, while travel sources count it as Nakhal.','Distances and times are worked out on OpenStreetMap roads without traffic and are approximate.','Elevation comes from a digital terrain model and can be tens of metres off in the mountains.','South Batinah facilities come from Oman News Agency (November 2023) and BMC Primary Care; North Batinah ones from the Ministry of Health site (December 2026). Most locations come from the map links on that site or OpenStreetMap. A dashed marker means the location is approximate.','AC for chargers up to 22 kW is inferred from their power.','Fuel, cafés and restaurants come from Overture Maps, toilets from OpenStreetMap. Some may have closed or be missing.','Hotels are hand-picked from Overture Maps and are not a rating. North Batinah chargers come from Open Charge Map and have not been verified recently.','Population: 2020 census; North Batinah is the 2021 NCSI estimate. Climate: weatherandclimate.com. Forecast: Open-Meteo.com.']],
 opt:['تنظیم نقشه','إعدادات الخريطة','Map settings'],leg:['راهنمای نقشه','دليل الخريطة','Map legend'],me:['نزدیک من','بالقرب مني','Near me'],
 base:['زمینهٔ نقشه','خلفية الخريطة','Map background'],B:{plain:['ساده','بسيطة','Simple'],street:['خیابان','شوارع','Streets'],sat:['ماهواره‌ای','أقمار صناعية','Satellite'],hyb:['هیبرید','هجين','Hybrid']},basep:['خیابان و ماهواره‌ای اینترنت می‌خواهند. تصویر ماهواره‌ای ۱۰ متر در هر نقطه است: وادی و جاده دیده می‌شود، ولی خانه‌ها واضح نیستند.','الشوارع والأقمار الصناعية تحتاج إلى الإنترنت. دقة صورة القمر الصناعي ١٠ أمتار لكل نقطة: تظهر الأودية والطرق لا تفاصيل المنازل.','Streets and satellite need the internet. The satellite picture is 10 m per pixel: wadis and roads show, single houses do not.'],
 show:['چه چیزهایی دیده شود','ما الذي يظهر','What to show'],colors:['رنگ شهرها','ألوان الولايات','Town colours'],roadsw:['جاده‌ها','الطرق','Roads'],
 stops:['توقف‌های سر راه','محطات على الطريق','Stops on the way'],stopsp:['در شهرها فقط چند نمونه با فاصله از هم آمده است. سمت جاده را پیش از پیچیدن ببین.','في المدن تظهر عينات متباعدة فقط. تحقق من جهة الطريق قبل الانعطاف.','In towns only a few, spaced-out examples are listed. Check which side of the road they are on.'],
 T:{fuel:['پمپ بنزین','وقود','Fuel'],ev:['شارژر','شاحن','Charger'],wc:['دستشویی','دورة مياه','Toilet'],cafe:['کافه','مقهى','Café'],rest:['رستوران','مطعم','Restaurant']},
 wcp:['دستشویی‌های عمومی ثبت‌شده در این منطقه کم‌اند. بسیاری از پمپ بنزین‌ها دستشویی دارند، ولی برای هر پمپ تأیید نشده است.','دورات المياه العامة المسجلة هنا قليلة. لدى كثير من محطات الوقود دورات مياه، لكن ذلك غير مؤكد لكل محطة.','Few public toilets are recorded in this area. Many fuel stations have one, but this is not confirmed station by station.'],nost:['موردی در این مسیر ثبت نشده است.','لا شيء مسجل على هذا الطريق.','Nothing recorded on this route.'],
 tileno:['این زمینه باز نشد و نقشه به حالت ساده برگشت. خیابان و ماهواره‌ای فقط در نسخهٔ وب و با اینترنت کار می‌کنند.','تعذر تحميل هذه الخلفية فعادت الخريطة إلى البسيطة. الشوارع والأقمار الصناعية تعمل في نسخة الويب ومع الإنترنت فقط.','This background did not load, so the map went back to Simple. Streets and satellite work only on the web version, with internet.'],
 gpsno:['موقعیت تو به دست نیامد. در تنظیمات مرورگر اجازهٔ موقعیت را بده، یا از دکمهٔ زیر استفاده کن.','تعذر تحديد موقعك. اسمح بالموقع في إعدادات المتصفح أو استخدم الزر أدناه.','Your location is not available. Allow location in the browser settings, or use the button below.'],gpsw:['در حال پیدا کردن موقعیت تو…','جار تحديد موقعك…','Finding where you are…'],mep:['فاصله‌ها خط مستقیم‌اند. موقعیت تو از این دستگاه بیرون فرستاده نمی‌شود.','المسافات بخط مستقيم. لا يُرسل موقعك خارج هذا الجهاز.','Distances are straight lines. Your location is not sent anywhere from this device.'],
 Hs:{ref:['بیمارستان مرجع','مستشفى مرجعي','Referral hospital'],mid:['بیمارستان ولایت، بیمارستان محلی یا مجتمع درمانی','مستشفى ولاية أو محلي أو مجمع صحي','Wilayat or local hospital, polyclinic'],hc:['مرکز صحی','مركز صحي','Health centre']},Lg:{air:['فرودگاه مسقط','مطار مسقط','Muscat Airport'],home:['خانهٔ من','منزلي','My home'],town:['مرکز شهر','مركز المدينة','Town centre'],gov:['مرز استان','حدود المحافظة','Governorate border'],wil:['مرز شهر (ولایت)','حدود الولاية','Town (wilayat) border'],selw:['شهر انتخاب‌شده','الولاية المختارة','Chosen town'],rt:['مسیر انتخاب‌شده','الطريق المختار','Chosen route'],r2:['مسیر خانهٔ دوم تا کار','طريق السكن الثاني إلى العمل','Second home to work'],hw:['بزرگراه و جادهٔ اصلی','طريق سريع ورئيسي','Motorway and main road'],sm:['جادهٔ فرعی','طريق فرعي','Minor road'],ap:['جای تقریبی','موقع تقريبي','Approximate location'],soon:['به‌زودی باز می‌شود','قريبا','Opening soon'],peak:['قله','قمة','Peak'],pt:['موقعیت من','موقعي','My location']},symb:['نشانه‌ها','الرموز','Symbols'],lines:['خط‌ها','الخطوط','Lines'],seas:['نوار ۱۲ ماهه','شريط ١٢ شهرا','12-month strip'],
 src:['منبع: ','المصدر: ','Source: '],close:['بستن','إغلاق','Close'],size:['بزرگ یا کوچک کردن','تكبير أو تصغير','Resize'],showmap:['نمایش روی نقشه','عرض على الخريطة','Show on map']};
const ABS=['https://www.geoboundaries.org','https://overturemaps.org','https://registry.opendata.aws/terrain-tiles/','https://omannews.gov.om/topics/ar/121/show/425146','https://link.springer.com/article/10.1186/s12875-024-02488-0','https://www.citypopulation.de/en/oman/admin/','https://weatherandclimate.com/oman/rustaq','https://moh.gov.om/en/hospitals-directorates/governorate-healthcare-facilities/north-batinah-governorate/','https://gulfmigration.grc.net/?p=10857','https://openchargemap.org','https://open-meteo.com','https://denzaoman.com/showroom-location/','https://www.bydoman.com/en/contact','https://www.muscatdaily.com/2026/03/26/deliberate-wadi-crossing-triggers-jail-time-and-ro500-penalty-rop/'];
const MON=[['ژانویه','فوریه','مارس','آوریل','مه','ژوئن','ژوئیه','اوت','سپتامبر','اکتبر','نوامبر','دسامبر'],['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],['January','February','March','April','May','June','July','August','September','October','November','December']];
const ST={fuel:'#B4530A',ev:'#6A3FB5',wc:'#5B6C75',cafe:'#7A4B2A',rest:'#B3261E'};
const LAY={plain:'#8FA3A3',health:'#0B5C8A',trips:'#2F6B3C',ev:'#6A3FB5',hotel:'#0E7F7D',fuel:'#B4530A',shop:'#A3471A',car:'#A81B4F',office:'#4A5568',cafe:'#7A4B2A',rest:'#B3261E',wc:'#5B6C75'};
const GR=Object.keys(LAY).filter(k=>k!='plain'),BULK=['fuel','cafe','rest','wc'],NOWM=new Date().getMonth()+1;
const IC={health:'<path d="M8 2v12M2 8h12" stroke-width="3.4"/>',trips:'<path d="M1.5 13L6 5l3 5 2-3 3.5 6z" fill="currentColor" stroke="none"/>',ev:'<path d="M9 1L3 9h4l-1 6 7-9H9z" fill="currentColor" stroke="none"/>',shop:'<path d="M3 6h10l-1 8H4zM5.5 6a2.5 2.5 0 015 0" stroke-width="1.8"/>',car:'<path d="M2 11V8l2-4h8l2 4v3zM4.5 12.5v1M11.5 12.5v1" stroke-width="2"/>',office:'<path d="M2 7l6-5 6 5M3.5 7v6M8 7v6M12.5 7v6M2 14h12" stroke-width="1.8"/>',svc:'<path d="M8 3v10M3 8h10" stroke-width="2"/>'};
Object.assign(IC,{fuel:'<path d="M3 14V3h6v11M2 14h8M4.5 6h3M9 7h2v4.5a1.2 1.2 0 002.4 0V6L11.5 4" stroke-width="1.6"/>',wc:'<path d="M4.5 6v4M3 6h3M4.5 10v4M11.500 6l-2 5h4zM11.500 11v3" stroke-width="1.7"/><circle cx="4.500" cy="3" r="1.400" fill="currentColor" stroke="none"/><circle cx="11.500" cy="3" r="1.400" fill="currentColor" stroke="none"/>',cafe:'<path d="M3 6h8v4a3 3 0 01-3 3H6a3 3 0 01-3-3zM11 7h1.500a1.500 1.500 0 010 3H11M6 2v2M8.500 2v2" stroke-width="1.600"/>',rest:'<path d="M4 2v4a1.500 1.500 0 003 0V2M5.500 7.500V14M11 14V2c-2 1-2.500 4-2 7h2" stroke-width="1.600"/>',opt:'<path d="M8 2l6 3-6 3-6-3zM2 8l6 3 6-3M2 11l6 3 6-3" stroke-width="1.500"/>',leg:'<path d="M6 6a2 2 0 113 1.800c-.7.400-1 .800-1 1.700M8 12v.1" stroke-width="2"/>',me:'<circle cx="8" cy="8" r="3.500" stroke-width="1.700"/><path d="M8 1v3M8 12v3M1 8h3M12 8h3" stroke-width="1.700"/>'});
Object.assign(IC,{hotel:'<path d="M2 13V4M2 10h12v3M14 10V8.500a2 2 0 00-2-2H7V10M4.500 7.800v.1" stroke-width="1.700"/>',air:'<path d="M14 8c0-.8-.7-1.200-1.500-1.200H9.800L6.500 1.800H5l1.500 5H4L2.700 5.200H1.500L2.300 8l-.8 2.800h1.200L4 9.200h2.500l-1.500 5h1.500l3.300-5h2.700c.8 0 1.500-.4 1.500-1.200z" fill="currentColor" stroke="none"/>',back:'<path d="M10 3L5 8l5 5" stroke-width="2.200"/>',
 clear:'<circle cx="8" cy="8" r="3.300" fill="#F2A51F" stroke="none"/><path d="M8 1.200v1.600M8 13.200v1.600M1.200 8h1.600M13.200 8h1.600M3.200 3.200l1.100 1.100M11.700 11.700l1.100 1.100M3.200 12.800l1.100-1.100M11.700 4.300l1.100-1.100" stroke="#F2A51F" stroke-width="1.500"/>',cloud:'<circle cx="11" cy="5.500" r="2.500" fill="#F2A51F" stroke="none"/><path d="M4.500 13a2.700 2.700 0 01-.2-5.400 3.700 3.700 0 017.100.7A2.400 2.400 0 0111.300 13z" fill="#8FA6B2" stroke="none"/>',fog:'<path d="M2 5h12M3 8h10M2 11h12" stroke="#8FA6B2" stroke-width="1.700"/>',rain:'<path d="M4.500 9.500a2.700 2.700 0 01-.2-5.400 3.700 3.700 0 017.100.7 2.400 2.400 0 01-.1 4.700z" fill="#7C95A3" stroke="none"/><path d="M5 11.500l-.8 2M8 11.500l-.8 2M11 11.500l-.8 2" stroke="#1F78A8" stroke-width="1.500"/>',storm:'<path d="M4.500 9a2.700 2.700 0 01-.2-5.400 3.700 3.700 0 017.100.7 2.400 2.400 0 01-.1 4.700z" fill="#66798A" stroke="none"/><path d="M8.500 9l-2 3h2.400l-1.400 3" stroke="#D97706" stroke-width="1.500"/>'});
const icon=k=>`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]||IC.svc}</svg>`;
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const store={get(){try{return JSON.parse(localStorage.getItem('sbmap')||'{}')}catch{return{}}},set(){try{localStorage.setItem('sbmap',JSON.stringify({lang:S.lang,home:S.home,work:S.work,h1:S.h1,h2:S.h2,base:S.base,colors:S.colors,roads:S.roads,st:S.st,on:S.on}))}catch{}}};
const S=Object.assign({lang:0,mode:'map',on:['health','ev'],ref:'home',opn:null,all:{},home:'rus',work:'rus',h1:'rus',h2:'bar',month:new Date().getMonth()+1,kind:'all',no4:false,sel:null,base:'plain',colors:false,roads:true,st:['fuel','ev','wc']},store.get());if(!Array.isArray(S.on))S.on=['health','ev'];S.on=S.on.filter(k=>GR.includes(k));
if(!LANGS[S.lang])S.lang=0;if(!UI.B[S.base])S.base='plain';if(!Array.isArray(S.st))S.st=['fuel','ev','wc'];for(const k of['home','work','h1','h2'])if(!WILAYATS[S[k]])S[k]='rus';
const t=(o,...a)=>{let s=Array.isArray(o)?o[S.lang]:UI[o][S.lang];a.forEach((v,i)=>s=s.replace(`{${i}}`,v));return s};
const nf=(v,d=0)=>Number(v).toLocaleString(LANGS[S.lang][2],{maximumFractionDigits:d});
const dig=s=>S.lang==2?s:String(s).replace(/\d/g,c=>(S.lang?'٠١٢٣٤٥٦٧٨٩':'۰۱۲۳۴۵۶۷۸۹')[c]);
const ALL=new Map();
const reg=(a,l)=>a.forEach(p=>{const g=GEO.pt[p.id];ALL.set(p.id,Object.assign(p,{l,p:g&&[g[0],g[1]],ap:g?g[2]:1}))});
reg(HEALTH,'health');reg(PLACES,'trips');reg(CHARGERS,'ev');reg(SHOPS,'shop');reg(CARS,'car');reg(OFFICES,'office');reg(HOTELS,'hotel');
const nm=i=>t((WILAYATS[i]||ALL.get(i)).n);
/* [km, min] always; line, profile and climbs once the file of town a has arrived */
const rt=(a,b)=>{if(a===b)return null;const m=GEO.rt[a][b],d=RT[a]?.[b];return m&&d?[...m,...d]:m};
const wait={},need=h=>RT[h]?null:wait[h]??=new Promise(ok=>{const s=document.createElement('script');s.src=`rt/${h}.js?v=4`;s.onload=()=>ok(true);s.onerror=()=>{delete wait[h];ok(false)};document.head.append(s)});
const dur=m=>{m=m>20?Math.round(m/5)*5:m;const h=Math.floor(m/60),r=m%60;return h?`${nf(h)} ${t('h')}${r?t('and')+nf(r)+' '+t('min'):''}`:`${nf(m)} ${t('min')}`};
const kmt=k=>`<b>${nf(k,k<10?1:0)}</b> ${t('km')}`;
const sep=()=>S.lang==2?', ':'، ';
const dv=r=>r&&r[0]>=.5?`${kmt(r[0])}<br>${dur(r[1])}`:t('inside');
const hav=(a,b)=>{const q=Math.PI/180,x=(b[1]-a[1])*q*Math.cos((a[0]+b[0])/2*q),y=(b[0]-a[0])*q;return 6371*Math.hypot(x,y)};
const dec=s=>{const o=[];let i=0,a=0,b=0;const n=()=>{let r=0,h=0,c;do{c=s.charCodeAt(i++)-63;r|=(c&31)<<h;h+=5}while(c>=32);return r&1?~(r>>1):r>>1};while(i<s.length){a+=n();b+=n();o.push([a/1e5,b/1e5])}return o};
const nearest=(h,ids)=>ids.map(i=>[i,rt(h,i)]).filter(x=>x[1]).sort((a,b)=>a[1][0]-b[1][0])[0];
const evs=CHARGERS.filter(c=>!c.soon);
const inkOn=c=>{const v=parseInt(c.slice(1),16);return (v>>16)*.3+(v>>8&255)*.59+(v&255)*.11>150?'#14343A':'#fff'};
/* season: 2 best, 1 fine, 0 off */
function season(p){
 if(p.all)return Array(12).fill(2);
 if(p.best)return Array.from({length:12},(_,i)=>p.best.includes(i+1)?2:(p.ok||[]).includes(i+1)?1:0);
 const e=GEO.ev[p.id]||0,c=e>1200?CLIMATE.ja:CLIMATE[p.w?WILAYATS[p.w].clim:'msc'];
 return c.hi.map(v=>{const x=v+(c.e-e)*.0065;return x<=31.5?2:x<=36?1:0})}
const strip=p=>`<div class="ss" role="img" aria-label="${t('when')}: ${season(p).map((v,i)=>v==2?MON[S.lang][i]:'').filter(Boolean).join(', ')}">${season(p).map((v,i)=>`<i class="${['','o','g'][v]} ${i+1==NOWM?'now':''} ${i+1==S.month&&S.month!=NOWM?'pk':''}"></i>`).join('')}</div>`;
const mm=(m,v,txt)=>`<div class="mo ${['','o','g'][v]} ${m==NOWM?'now':''}"><b>${MON[S.lang][m-1]}</b>${txt||''}${m==NOWM?`<em>${t('nowhere')}</em>`:''}</div>`;
const months=p=>`<div class="ms">${season(p).map((v,i)=>mm(i+1,v)).join('')}</div>`;
/* one plain sentence for the real current month */
function advice(p){const s=season(p),v=s[NOWM-1];let k=0;while(k<12&&s[(NOWM-1+k)%12]!=2)k++;const nx=k<12?MON[S.lang][(NOWM-1+k)%12]:'';
 return v==2?['g',t('gonow',MON[S.lang][NOWM-1])]:v==1?['o',nx?t('gook',nx):t('okk')]:['r',nx?t('wait',nx):t('offs')]}
const adv=p=>{const[a,b]=advice(p);return`<p class="adv ${a}">${b}</p>`};
const key=()=>`<div class="kg"><span><i style="background:var(--good)"></i>${t('best')}</span><span><i style="background:var(--ok)"></i>${t('okk')}</span><span><i style="background:var(--off)"></i>${t('offs')}</span></div>`;
const carTag=p=>p.car=='4x4'?`<span class="tag x">${t('c4')}</span>`:p.car?`<span class="tag g">${t('cany')}</span>`:`<span class="tag">${t('cunk')}</span>`;
/* google links */
const gq=p=>p.ap?encodeURIComponent(p.n[2]+' Oman'):p.p.join(',');
const gdir=(p,o)=>`https://www.google.com/maps/dir/?api=1${o?`&origin=${WILAYATS_P(o)}`:''}&destination=${gq(p)}&travelmode=driving`;
const WILAYATS_P=i=>GEO.w[i].p.join(',');
const gs=(q,at)=>`https://www.google.com/maps/search/${encodeURIComponent(q)}${at?`/@${at.join(',')},13z`:''}`;
const go1=p=>`https://www.google.com/maps/dir/?api=1&destination=${p}&travelmode=driving`,ap1=p=>`https://maps.apple.com/?daddr=${p}&dirflg=d`;
const nav=p=>`<div class="two nav">${A(go1(p),'<i class="gm"></i>'+t('gmap'),'bt k3')}${A(ap1(p),'<i class="am"></i>'+t('amap'),'bt l k3')}</div>`;
const A=(h,x,c='bt')=>`<a class="${c}" target="_blank" rel="noopener" href="${esc(h)}">${x}</a>`;

/* ---------- map ---------- */
const map=L.map('map',{zoomControl:false,attributionControl:false,minZoom:7,maxZoom:18,zoomSnap:.25,maxBounds:[[20.6,54.6],[26,61.4]],maxBoundsViscosity:.6});
L.control.attribution({prefix:false,position:'bottomleft'}).addAttribution('© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>, Overture Maps, geoBoundaries').addTo(map);
for(const[n,z]of[['relief',200],['wil',300],['lift',330],['road',350],['edge',380],['route',420]]){map.createPane(n).style.zIndex=z}
for(const n of['road','edge','route','lift'])map.getPane(n).style.pointerEvents='none';
const relief=L.imageOverlay('relief.jpg?v=4',[[22.59372606392931,55.8984375],[25.165173368663936,59.765625]],{pane:'relief',className:'relief',attribution:'Terrain Tiles'});
const nbL=L.layerGroup();
for(const n of GEO.nb)L.polygon(n.g,{pane:'wil',stroke:false,fillColor:'#D9DAD5',fillOpacity:.42,interactive:false}).addTo(nbL);
const poly={};
for(const i in WILAYATS)poly[i]=L.polygon(GEO.w[i].g,{pane:'wil',color:'#fff',weight:2,fillColor:WILAYATS[i].c,fillOpacity:.82}).on('click',()=>go('t',i)).addTo(map);
const rc=L.canvas({pane:'road',padding:.3}),roads=[];
[[2.6,'#fff',1.4,'#55503F'],[2,'#fff',1.1,'#6B6655'],[0,'',.9,'#7D7867'],[0,'',.6,'#8D8878']].forEach((s,k)=>{const l=GEO.roads[k].map(dec),g=L.layerGroup();if(s[0])g.addLayer(L.polyline(l,{renderer:rc,color:s[1],weight:s[2]+s[0],interactive:false}));g.addLayer(L.polyline(l,{renderer:rc,color:s[3],weight:s[2],interactive:false}));roads.push(g)});
const govL=Object.values(GEO.gov).map(g=>L.polygon(g,{pane:'edge',fill:false,color:'#14343A',weight:3,interactive:false}).addTo(map));
const labels=L.layerGroup().addTo(map),pins=L.layerGroup().addTo(map),routeL=L.layerGroup().addTo(map);let spot;const selEdge=L.layerGroup().addTo(map),bulkL=L.layerGroup().addTo(map),dotR=L.canvas({padding:.2});
const hov=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(hov)for(const i in poly){poly[i].bindTooltip(()=>nm(i),{sticky:true,className:'tip',direction:'top',offset:[0,-10]});poly[i].on('mouseover',()=>{if(S.sel?.id!=i)poly[i].setStyle({weight:3.6,dashArray:null})}).on('mouseout',()=>{if(S.sel?.id!=i)drawFill()})}
const mk=(ll,html,cb,z=0)=>{const m=L.marker(ll,{icon:L.divIcon({className:'',html,iconSize:[0,0]}),interactive:!!cb,keyboard:!!cb,zIndexOffset:z});if(cb)m.on('click',cb);return m};
const tip=(m,n,s)=>{if(hov)m.bindTooltip(`<b>${esc(n)}</b>${s?`<br>${s}`:''}`,{direction:'top',offset:[0,-17],className:'tip'});return m};
const SMALL=['msc','mut','awa','maa','ame','baw'];
function drawLabels(){labels.clearLayers();const z=map.getZoom(),far=z<9.6,sel=S.sel?.k=='t'?S.sel.id:null;
 if(S.base=='plain'||S.base=='hyb')for(const n of GEO.nb)if(NEIGHBOURS[n.id])labels.addLayer(mk({'OM-DA':[23.0,57.75],'OM-ZA':[23.35,56.55],'OM-SS':[22.9,58.55],'OM-BU':[24.12,56.14],AE:[24.93,56.13]}[n.id]||n.c,`<span class="lb nb">${t(NEIGHBOURS[n.id])}</span>`));
 for(const i in WILAYATS){if((z<9.6&&SMALL.includes(i)||z<9.1&&i=='see')&&sel!=i&&S.home!=i)continue;labels.addLayer(mk(GEO.w[i].p,`<span class="lb tw ${S.home==i?'home':''} ${far?'small':''} ${sel==i?'sel':sel?'dim':''}">${nm(i)}</span>`,()=>go('t',i),4000))}
 document.body.classList.toggle('far',z<11.25);document.body.classList.toggle('vfar',z<9.25)}
const tier=p=>p.l!='health'?'':p.t=='ref'?'h1':p.t=='hc'?'h3':'h2';
const sub=p=>({health:()=>hsub(p),trips:()=>t(UI.K[p.k])+(p.car=='4x4'?sep()+'4x4':''),ev:()=>chg(p)+(p.plug?sep()+p.plug:''),hotel:()=>t(UI.L.hotel)})[p.l]?.()||t(UI.L[p.l]);
const far1=p=>{if(S.ref=='me'&&S.me)return kmt(hav(S.me,p));return''};
function drawPins(){pins.clearLayers();const sid=S.sel?.k=='p'?S.sel.id:null,seen=new Set;
 const add=(p,s)=>{if(!p.p||seen.has(p.id))return;seen.add(p.id);const on=p.id==sid,k=p.id=='x_airport'?'air':p.svc?'svc':p.l,r=rt(S.home,p.id);
  pins.addLayer(tip(mk(p.p,`<span class="pin ${tier(p)} ${k=='air'?'air':''} ${s?'s':''} ${on?'on':''} ${p.ap?'ap':''}" style="--c:${k=='air'?'#14343A':p.soon?'#8B8B99':LAY[p.l]}">${icon(k)}<b>${esc(k=='air'?t(UI.Lg.air):t(p.n))}</b></span>`,()=>tap(p),on?6000:k=='air'?5000:p.t=='ref'?1200:1000),t(p.n),sub(p)+(r?`<br>${nm(S.home)}: ${kmt(r[0])}${sep()}${dur(r[1])}`:'')))};
 const on=S.mode=='trips'?[...new Set([...S.on,'trips'])]:S.on;
 for(const p of ALL.values())if(on.includes(p.l))add(p);
 add(ALL.get('x_airport'));
 if(on.includes('trips')&&map.getZoom()>=9.25)for(const k of PEAKS)pins.addLayer(tip(mk([k[3],k[4]],`<span class="pin s" style="--c:#6B5B45">${icon('trips')}<b>${k[S.lang]} ${nf(k[5])} ${t('m')}</b></span>`,()=>{}),k[S.lang],`${t('peak')}${sep()}${nf(k[5])} ${t('m')}`));
 if(sid)add(ALL.get(sid));
 for(const x of S.sel?.stops||[])x.k=='ev'?add(x.c,1):pins.addLayer(tip(mk(x.p,`<span class="pin s" style="--c:${ST[x.k]}">${icon(x.k)}<b>${esc(x.n)}</b></span>`,()=>card({k:x.k,p:x.p,n:x.n}),900),x.n,t(UI.T[x.k])));
 if(S.me)pins.addLayer(mk(S.me,'<span class="me"></span>',null,3000));drawBulk()}
/* fuel, cafes, restaurants, toilets: only what is in view, dots when there are many */
function drawBulk(){bulkL.clearLayers();const z=map.getZoom(),b=map.getBounds().pad(.05);let c=0;pins.eachLayer(m=>{if(b.contains(m.getLatLng()))c++});document.body.classList.toggle('nolb',c>22&&z<14);
 for(const k of BULK)if(S.on.includes(k)){if(z<(k=='fuel'||k=='wc'?8.5:10.5))continue;const a=GEO[k].filter(f=>b.contains([f[0],f[1]])),n=f=>f[2]||t(UI.T[k]);
  for(const f of a.slice(0,400)){const cb=()=>card({k,p:[f[0],f[1]],n:n(f)});
   if(a.length<=45)bulkL.addLayer(tip(mk([f[0],f[1]],`<span class="pin s" style="--c:${LAY[k]}">${icon(k)}<b>${esc(n(f))}</b></span>`,cb,600),n(f),t(UI.T[k])));
   else{const d=L.circleMarker([f[0],f[1]],{renderer:dotR,radius:5,weight:1.5,color:'#fff',fillColor:LAY[k],fillOpacity:1,bubblingMouseEvents:false}).on('click',cb);bulkL.addLayer(tip(d,n(f),t(UI.T[k])))}}}}
/* small card: first tap on a phone, and every stop that has no page of its own */
function card(x){const p=x.id?x:null,ll=x.p,r=p&&rt(S.home,p.id),k=p?p.l:x.k,e=$('card');if(!e)return;
 e.innerHTML=`<button class="ch" data-cx aria-label="${t('close')}">×</button><div class="ct"><i class="cd" style="--c:${LAY[k]||ST[k]}">${icon(p?.id=='x_airport'?'air':k)}</i><span><b>${esc(p?t(p.n):x.n)}</b><small>${p?sub(p):t(UI.T[k])}${p?.w?sep()+nm(p.w):''}</small></span></div>
 <p class="cl1">${r?`${nm(S.home)}: ${kmt(r[0])}${sep()}${dur(r[1])}`:S.me?`${kmt(hav(S.me,ll))} (${t('sl')})`:`${nm(S.home)}: ${kmt(hav(GEO.w[S.home].p,ll))} (${t('sl')})`}</p>${nav(p?gq(p):ll.join(','))}${p?`<button class="bt l k3" data-p="${p.id}">${t('more')}</button>`:''}`;e.hidden=false}
const uncard=()=>{$('card').hidden=true};
const tap=p=>wide()?go('p',p.id):card(p);
const wideQ=matchMedia('(min-width:1000px),(min-width:800px) and (orientation:landscape)'),wide=()=>wideQ.matches;
function pad(){if(wide()){const w=$('panel').offsetWidth,r=document.dir=='rtl';return{paddingTopLeft:[r?30:w+30,185],paddingBottomRight:[r?w+30:30,40]}}return{paddingTopLeft:[24,120],paddingBottomRight:[24,$('panel').dataset.h=='peek'?150:Math.min(innerHeight*.52,innerHeight-230)+16]}}
function fit(b,z){z=Math.min(z||12,ZM[S.base]);map.fitBounds(b,Object.assign({maxZoom:z||12,animate:!matchMedia('(prefers-reduced-motion:reduce)').matches},pad()))}
/* backgrounds: OpenStreetMap streets; EOxCloudless Sentinel-2 (non-commercial use) */
const sat={u:'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2023_3857/default/g/{z}/{y}/{x}.jpg',o:{maxNativeZoom:14,attribution:'<a href="https://cloudless.eox.at" target="_blank" rel="noopener">EOxCloudless</a> by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2023)'}};
const TILE={street:{u:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',o:{}},sat,hyb:sat},ZM={plain:14,street:18,sat:16,hyb:16};
let tiles;
function drawBase(){const b=S.base,p=b=='plain';tiles?.remove();tiles=null;
 for(const l of[relief,nbL])p?l.addTo(map):l.remove();
 const photo=b=='sat'||b=='hyb';govL.forEach(l=>l.setStyle({color:photo?'#FFD84D':'#14343A'}));map.setMaxZoom(ZM[b]);document.body.dataset.base=b;
 if(!p){let ok=false,bad=0;tiles=L.tileLayer(TILE[b].u,Object.assign({pane:'relief',maxZoom:18,referrerPolicy:'strict-origin-when-cross-origin'},TILE[b].o));
  tiles.on('tileload',()=>ok=true).on('tileerror',()=>{if(!ok&&++bad==3){S.base='plain';drawBase();drawRoute();render();toast(t('tileno'))}});tiles.addTo(map)}
 drawRoads()}
function drawRoads(){const on=S.roads&&(S.base=='plain'||S.base=='hyb'),z=map.getZoom();roads.forEach((g,i)=>on&&(i<3||z>=10.5)?g.addTo(map):g.remove())}
/* town fill and border for the current settings; dim 1 chosen, 2 the others */
const wst=(i,dim)=>{const pl=S.base=='plain',ph=S.base=='sat'||S.base=='hyb',e={color:ph?'#fff':'#14343A',weight:dim==2?1.2:2.2,dashArray:dim==1?null:'7 5',opacity:dim==2?.55:1};
 if(dim==1)return{...e,weight:0,fillColor:WILAYATS[i].c,fillOpacity:.01};
 if(dim==2)return{...e,fillColor:ph?'#0B1D22':'#8FA0A0',fillOpacity:ph?.42:.5};
 return S.colors?{color:'#fff',weight:2.4,dashArray:null,opacity:1,fillColor:WILAYATS[i].c,fillOpacity:pl?.82:.5}:{...e,fillColor:'#fff',fillOpacity:.01}};
const drawFill=()=>{const s=S.sel?.k=='t'?S.sel.id:null;for(const i in poly)poly[i].setStyle(wst(i,s?(s==i?1:2):0))};
const dark=c=>'#'+[1,3,5].map(k=>Math.round(parseInt(c.slice(k,k+2),16)*.48).toString(16).padStart(2,'0')).join('');
/* the chosen town: its colour, a bold border and a raised edge (three offset copies, no filters) */
function lift(i){const g=GEO.w[i].g,c=WILAYATS[i].c,ph=S.base!='plain';for(const k of[3,2,1])L.polygon(g,{pane:'lift',fill:false,color:dark(c),weight:3,className:'lf lf'+k,interactive:false}).addTo(selEdge);
 L.polygon(g,{pane:'lift',fillColor:c,fillOpacity:ph?.3:.74,color:'#14343A',weight:6,interactive:false}).addTo(selEdge);L.polygon(g,{pane:'lift',fill:false,color:'#fff',weight:2.6,interactive:false}).addTo(selEdge)}
let toastT;const toast=m=>{const e=$('toast');e.textContent=m;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,7000)};
const HOMEB=[[23.0,56.2],[24.95,58.75]];
map.on('zoomend',()=>{drawLabels();if(S.on.includes('trips'))drawPins()}).on('moveend',drawBulk).on('click',uncard);

/* ---------- views ---------- */
const opts=v=>Object.keys(REGIONS).map(r=>`<optgroup label="${t(REGIONS[r])}">${Object.keys(WILAYATS).filter(i=>GEO.w[i].r==r).map(i=>`<option value="${i}" ${i==v?'selected':''}>${nm(i)}</option>`).join('')}</optgroup>`).join('');
const pick=(id,l,v)=>`<label class="sel"><span>${t(l)}</span><select id="${id}" data-set="${id}">${opts(v)}</select></label>`;
const refkm=p=>S.ref=='me'&&S.me?[hav(S.me,p.p||p),null]:p.id?rt(S.home,p.id):[hav(GEO.w[S.home].p,p),null];
const rv=r=>!r?'':r[1]==null?kmt(r[0]):dv(r);
const li=(id,b,s,v)=>`<button class="li" data-p="${id}"><span><b>${esc(b)}</b><small>${s||''}</small></span><span class="v">${v||''}</span></button>`;
const tl=i=>{const c=WILAYATS[i].c;return`--c:${c};--ci:${inkOn(c)}`};
function climate(i){const c=CLIMATE[WILAYATS[i].clim],W=360,st=W/12,rtl=S.lang<2,X=k=>rtl?W-(k+.5)*st:(k+.5)*st,Y=v=>128-(v-10)*3.2;let o='';const hx=c.hi.indexOf(Math.max(...c.hi)),lx=c.lo.indexOf(Math.min(...c.lo)),rx=c.r.indexOf(Math.max(...c.r));
 for(let k=0;k<12;k++){const x=X(k);o+=`<rect x="${x-6}" y="${Y(c.hi[k])}" width="12" height="${Y(c.lo[k])-Y(c.hi[k])}" rx="4" fill="#C4571B"/>`;
  if(k==hx||k==lx)o+=`<text class="v" x="${x}" y="${Y(c.hi[k])-5}" text-anchor="middle">${nf(c.hi[k])}</text><text class="v" x="${x}" y="${Y(c.lo[k])+14}" text-anchor="middle">${nf(c.lo[k])}</text>`;
  const h=Math.max(c.r[k]*1.7,.8);o+=`<rect x="${x-6}" y="${204-h}" width="12" height="${h}" rx="${Math.min(3,h/2)}" fill="#1F78A8"/>${k==rx?`<text class="v" x="${x}" y="${200-h}" text-anchor="middle">${nf(c.r[k])}</text>`:''}<text class="mn ${k+1==NOWM?'v':''}" x="${x}" y="220" text-anchor="end" transform="rotate(-52 ${x} 220)">${MON[S.lang][k]}</text>`}
 return`<div class="cl"><h3>${t('clim')}</h3><div class="kv"><div><b>${nf(c.hi[hx])}°</b>${t('hot')}${sep()}${MON[S.lang][hx]}</div><div><b>${nf(c.lo[lx])}°</b>${t('cold')}${sep()}${MON[S.lang][lx]}</div><div><b>${nf(c.y)} ${t('mm')}</b>${t('climy')}</div></div><p class="lead" style="margin-top:8px">${t('climt')}</p><svg viewBox="0 6 360 146" role="img" aria-label="${t('climt')}">${o.replace(/<rect[^>]*#1F78A8[^>]*>(<text[^>]*>[^<]*<\/text>)?<text class="mn[^"]*" x="[^"]*" y="220"[^>]*>[^<]*<\/text>/g,'')}</svg><p class="lead">${t('climr')}</p><svg viewBox="0 152 360 104" role="img" aria-label="${t('climr')}">${(o.match(/<rect[^>]*#1F78A8[^>]*>(<text class="v"[^>]*>[^<]*<\/text>)?<text class="mn[^"]*" x="[^"]*" y="220"[^>]*>[^<]*<\/text>/g)||[]).join('')}<path d="M0 204.5H360" stroke="#B9C4C2"/></svg><p class="src" style="margin-top:4px">${t('climn')}${t(c.n)}</p></div>`}
const hsub=p=>[t(UI.H[p.t]),!p.p?t('nolo'):p.ap?t('apx'):'',p.guess?t('guess'):''].filter(Boolean).join('، ').replace(/، /g,S.lang==2?', ':'، ');
function town(i){const w=WILAYATS[i],g=GEO.w[i],h=HEALTH.filter(x=>x.w==i),m=nearest(i,SHOPS.filter(s=>s.mall).map(s=>s.id)),e=nearest(i,evs.map(c=>c.id)),d=nearest(i,evs.filter(c=>c.cur.startsWith('DC')).map(c=>c.id));
 const tr=PLACES.map(p=>[p,rt(i,p.id)]).sort((a,b)=>a[1][1]-b[1][1]).slice(0,7);
 return`${bar(nm(i),`${[...new Set(w.n)].filter(x=>x!=nm(i)).join(sep())}${sep()}${t(REGIONS[g.r])}`,tl(i))}
 <div class="kv"><div>${t('pop')} (${dig(w.py||2020)})<b>${nf(w.pop)}</b></div><div>${t('ele')}<b>${nf(g.e)} ${t('m')}</b></div><div>${t('area')}<b>${nf(Math.round(g.km2/10)*10)}</b>${t('km2')}</div></div>
 <button class="bt k3 ${S.home==i?'l':''}" data-home="${i}">${t(S.home==i?'ishome':'sethome')}</button>${nav(WILAYATS_P(i))}<p class="src" style="margin:6px 0 0">${t('navp')}</p>${wxBox(g.p)}
 <h3>${t('dist')}</h3>${li('x_airport',t('air'),'',dv(rt(i,'x_airport')))}${i=='mut'?'':`<div class="li"><span><b>${t('mct')}</b></span><span class="v">${dv(rt(i,'mut'))}</span></div>`}${li(m[0],nm(m[0]),t('mall'),dv(m[1]))}${li(e[0],nm(e[0]),t('evn')+', '.replace(',',S.lang==2?',':'،')+chg(ALL.get(e[0])),dv(e[1]))}${d[0]!=e[0]?li(d[0],nm(d[0]),t('evdc')+(S.lang==2?', ':'، ')+chg(ALL.get(d[0])),dv(d[1])):''}${li('v_svc',t('svc'),'',dv(rt(i,'v_svc')))}
 ${i!=S.home?`<h3>${t('route')} (${nm(S.home)})</h3><p>${kmt(rt(S.home,i)[0])}${sep()}${dur(rt(S.home,i)[1])}</p>${A(`https://www.google.com/maps/dir/?api=1&origin=${WILAYATS_P(S.home)}&destination=${WILAYATS_P(i)}&travelmode=driving`,t('gdir'))}${stopsBlock(S.home,rt(S.home,i),dec(rt(S.home,i)[2]||''))}`:''}
 <h3>${t('worksec')} (${nf(h.length)})</h3>${h.map(p=>li(p.id,t(p.n),hsub(p))).join('')||`<p class="lead">${t('none')}</p>`}${g.r=='ma'?`<p class="lead">${t('mainonly')}</p>`:''}
 <h3>${t('shops')}</h3>${w.shop.map(s=>li(s,nm(s),'',dv(rt(i,s)))).join('')||`<p class="lead">${t('none')}</p>`}${A(gs('supermarket',g.p),t(UI.live2)+nm(i),'li ib')}
 <h3>${t(UI.L.hotel)}</h3>${HOTELS.map(p=>[p,rt(i,p.id)]).sort((a,b)=>a[1][0]-b[1][0]).slice(0,4).map(([p,r])=>li(p.id,t(p.n),p.w!=i?nm(p.w):'',dv(r))).join('')}
 <h3>${t('tripsec')}</h3>${tr.map(([p,r])=>li(p.id,t(p.n),t(UI.K[p.k]),dv(r))).join('')}
 ${climate(i)}`}
const chg=c=>`${c.kw?`${nf(c.kw)} ${t('kw')}`:t('unk')}${c.cur!='?'?' '+c.cur:''}${c.soon?sep()+t('soon'):''}`;
function onRoute(pts,list,max){const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+hav(pts[i-1],pts[i]));const T=cum.at(-1)||1,o=[];
 for(const c of list){const p=c.p||c;let bd=1e9,bk=0;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],q=Math.cos(a[0]*Math.PI/180),dx=(b[1]-a[1])*q,dy=b[0]-a[0],u=Math.max(0,Math.min(1,((p[1]-a[1])*q*dx+(p[0]-a[0])*dy)/(dx*dx+dy*dy||1))),d=hav(p,[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]);if(d<bd){bd=d;bk=cum[i-1]+(cum[i]-cum[i-1])*u}}if(bd<=max)o.push([c,bk/T])}
 return o.sort((a,b)=>a[1]-b[1])}
const SM={fuel:[.4,3],ev:[2.5,0],wc:[.5,1],cafe:[.35,4],rest:[.35,4]};
function stopsOn(pts,km){const o=[];for(const k of S.st){let last=-99;for(const[c,u]of onRoute(pts,k=='ev'?evs:GEO[k],SM[k][0])){const at=u*km;if(at-last<SM[k][1])continue;last=at;o.push({k,at,c,p:c.p||[c[0],c[1]],n:c.p?t(c.n):c[2]||t(UI.T[k])})}}return o.sort((a,b)=>a.at-b.at)}
function stopsBlock(h,r,pts){const st=S.sel.stops=stopsOn(pts,r[0]);
 return`<h3>${t('stops')}</h3><div class="chips">${Object.keys(ST).map(k=>`<button data-st="${k}" aria-pressed="${S.st.includes(k)}"><i class="cd" style="--c:${ST[k]}">${icon(k)}</i>${t(UI.T[k])}</button>`).join('')}</div>${st.map(x=>{const s=`<i class="cd" style="--c:${ST[x.k]}">${icon(x.k)}</i><span class="g"><b>${esc(x.n)}</b><small>${t(UI.T[x.k])}${x.k=='ev'?sep()+chg(x.c)+(x.c.plug?sep()+x.c.plug:''):''}</small></span><span class="v"><b>${nf(x.at)}</b> ${t('km')}</span>`;return x.k=='ev'?`<button class="li st" data-p="${x.c.id}">${s}</button>`:`<a class="li st" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${x.p.join(',')}">${s}</a>`}).join('')||`<p class="lead">${t('nost')}</p>`}<p class="src" style="margin:6px 0">${t('stopsp')}${S.st.includes('wc')?' '+t('wcp'):''}</p>`}
let prof=null;
function profile(r){const[km,,,ev,un]=r,W=360,H=118,rtl=S.lang<2,lo=Math.min(0,...ev),hi=Math.max(...ev,100),X=k=>{const x=34+k*(W-44);return rtl?W-x:x},Y=v=>H-20-(v-lo)/(hi-lo)*(H-38);
 const P=ev.map((v,i)=>`${X(i/(ev.length-1)).toFixed(1)} ${Y(v).toFixed(1)}`).join('L'),mx=ev.indexOf(Math.max(...ev)),tick=[0,.5,1].map(k=>`<text x="${X(k)}" y="${H-3}" text-anchor="${k==.5?'middle':(k==0)!=rtl?'start':'end'}">${nf(km*k)} ${t('km')}</text>`).join('');
 const gl=[lo,hi].map(v=>`<path d="M${X(0)} ${Y(v)}H${X(1)}" stroke="#D5DEDD"/><text x="${rtl?W:0}" y="${Y(v)+4}" text-anchor="${rtl?'end':'start'}" direction="ltr">${nf(Math.round(v))}</text>`).join('');
 prof={km,ev,X,rtl,W};
 return`<div class="prof" id="prof"><svg viewBox="0 0 ${W} ${H}" direction="ltr" role="img" aria-label="${t('prof')}: ${ev[0]} – ${ev.at(-1)} m">${gl}<path d="M${X(0)} ${Y(lo)}L${P}L${X(1)} ${Y(lo)}Z" fill="#C9D9CC"/><path d="M${P}" fill="none" stroke="#2F6B3C" stroke-width="2.4" stroke-linejoin="round"/>${un.map(([a,b])=>`<rect x="${Math.min(X(a/km),X(b/km))}" y="${Y(lo)-1}" width="${Math.max(3,Math.abs(X(b/km)-X(a/km)))}" height="5" fill="#B5521B"/>`).join('')}<circle cx="${X(mx/(ev.length-1))}" cy="${Y(ev[mx])}" r="4" fill="#2F6B3C" stroke="#fff" stroke-width="1.5"/>${tick}<path id="cur" d="" stroke="#A81B4F" stroke-width="2"/></svg></div><p class="rd" id="rd"></p>`}
function place(id){const p=ALL.get(id),h=S.home,r=p.p&&rt(h,id),trip=p.l=='trips',w=p.w&&WILAYATS[p.w];
 const pts=r?.[2]?dec(r[2]):[],way=r?onRoute(pts,evs,2.5):[];
 let o=bar(esc(t(p.n)),esc(p.n[S.lang==2?1:2])+(w?sep()+nm(p.w):''),w?tl(p.w):`--c:${LAY[p.l]}`);
 if(p.l=='health')o+=`<p><span class="tag">${t(UI.H[p.t])}</span>${p.ap?`<span class="tag y">${t(p.p?'apx':'nolo')}</span>`:''}</p>${p.guess?`<p class="lead">${t('guess')}</p>`:''}`;
 if(trip)o+=`<p><span class="tag">${t(UI.K[p.k])}</span>${carTag(p)}</p><p class="lead" style="color:var(--ink)">${t(p.d)}</p>`;
 if(p.l=='ev')o+=`<div class="kv"><div>${t('power')}<b>${p.kw?`${nf(p.kw)} ${t('kw')}`:t('unk')}</b></div><div>${t('plug')}<b>${p.plug||(p.cur=='AC'?'AC':t('unk'))}</b></div><div>${t('op')}<b style="font-size:15px">${p.op||t('unk')}</b></div></div>${p.soon?`<p class="tag y">${t('soon')}</p>`:''}<p class="nt">${t('evnote')}</p>`;
 if(['car','office','ev'].includes(p.l)&&p.d&&t(p.d))o+=`<p class="lead" style="color:var(--ink)">${esc(t(p.d))}</p>${p.ap?`<span class="tag y">${t('apx')}</span>`:''}`;
 if(p.l=='hotel')o+=`<p><span class="tag">${t(UI.L.hotel)}</span></p><p class="lead">${t('hotelp')}</p>`;
 if(p.p){const a=GEO.air[id];o+=nav(gq(p))+`<p class="src" style="margin:6px 0 0">${t('navp')}</p><div class="kv k2"><div>${t('nearhome')} (${nm(h)})<b>${r?`${nf(r[0],r[0]<10?1:0)} ${t('km')}`:'—'}</b>${r?dur(r[1]):''}</div>${a?`<div>${t('toair')}<b>${nf(a[0],a[0]<10?1:0)} ${t('km')}</b>${dur(a[1])}</div>`:''}</div>`}
 if(trip)o+=`<h3>${t('when')}</h3>${adv(p)}${months(p)}${key()}<p class="src" style="margin:0">${p.all?'':t(p.best?'ssrc':'calc')}</p>`;
 if(!p.p)return o+A(gs(p.n[2]+' Oman'),t('gsee'),'bt k3');
 o+=wxBox(p.p,p.flood);
 o+=`<h3>${t('route')}</h3><label class="sel"><span>${t('from')}</span><select id="home" data-set="home">${opts(h)}</select></label>`;
 if(r){o+=`<p>${kmt(r[0])}${S.lang==2?', ':'، '}${dur(r[1])}</p>${p.r?`<p class="lead" style="color:var(--ink)">${t(p.r)}</p>`:''}`}
 o+=A(gdir(p,h),t('gdir'),'bt l k3');
 if(r?.[3]&&r[0]>3){const a=r[3][0],b=r[3].at(-1),un=r[4].reduce((s,x)=>s+x[1]-x[0],0);
  o+=`<h3>${t('prof')}</h3>${profile(r)}<p class="src" style="margin:0 0 8px">${t('profp')}</p><div class="kv"><div>${t('es')}<b>${nf(GEO.w[h].e)} ${t('m')}</b></div><div>${t('ed')}<b>${nf(GEO.ev[id])} ${t('m')}</b></div><div>${t('emax')}<b>${nf(Math.max(r[7],GEO.ev[id]))} ${t('m')}</b></div><div>${t('up')}<b>${nf(r[5])} ${t('m')}</b></div><div>${t('dn')}<b>${nf(r[6])} ${t('m')}</b></div><div>${t('dirt')}<b style="color:${un?'var(--dirt)':'inherit'}">${un?`${nf(un,1)} ${t('km')}`:'—'}</b></div></div>${p.off&&!un?`<p class="src" style="margin-top:4px">${t('dirtno')}</p>`:''}`}
 if(p.flood)o+=`<div class="wn"><b>${t('fl')}</b>${t('flp')}</div>`;
 if(p.b5)o+=`<div class="nt"><b>${t('b5')}</b><br>${t('b5p')}</div>`;
 if(r?.[3]&&r[0]>3){o+=stopsBlock(h,r,pts);
  if(p.l!='ev'&&!way.length){const c=evs.map(c=>[c,hav(c.p,p.p)]).sort((a,b)=>a[1]-b[1])[0];o+=`<p class="lead">${t('onno')}</p>`+li(c[0].id,t(c[0].n),`${t('nearline')}<br>${chg(c[0])}`,kmt(c[1]))}}
 if(trip){const f=onRoute(pts,GEO.fuel,.7).at(-1),q=HEALTH.filter(x=>x.p).map(x=>[x,hav(x.p,p.p)]).sort((a,b)=>a[1]-b[1])[0];
  if(f&&r&&r[0]>15)o+=`<h3>${t('fuel')}</h3><a class="li" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${f[0][0]},${f[0][1]}"><span><b>${esc(f[0][2])}</b><small>${t('atkm',nf(r[0]*f[1]),nm(h),`${nf(r[0]*(1-f[1]))} ${t('km')}`)}</small></span></a>`;
  o+=`<h3>${t('nh')}</h3>${li(q[0].id,t(q[0].n),`${t(UI.H[q[0].t])} (${t('sl')})`,kmt(q[1]))}`}
 if(p.s)o+=`<p class="src">${t('src')}${p.s.map(u=>`<a target="_blank" rel="noopener" href="${esc(u)}">${esc(new URL(u).hostname.replace('www.',''))}</a>`).join(', ')}</p>`;
 return o}
const seg=(d,v,a)=>`<div class="seg" style="--n:${a.length}">${a.map(([k,l])=>`<button data-${d}="${k}" aria-pressed="${k==v}">${l}</button>`).join('')}</div>`;
function group(k){const bulk=BULK.includes(k),a=(bulk?GEO[k]:[...ALL.values()].filter(p=>p.l==k)).map(p=>[p,bulk||p.p?refkm(p):null]).sort((x,y)=>(x[1]?.[0]??1e4)-(y[1]?.[0]??1e4)),n=S.all[k]?(bulk?60:999):6,op=S.opn?S.opn[k]!==false:true;
 const row=([p,r])=>bulk?`<a class="li" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${p[0]},${p[1]}"><span><b>${esc(p[2]||t(UI.T[k]))}</b><small>${t('sl')}</small></span><span class="v">${rv(r)}</span></a>`:li(p.id,t(p.n),p.l=='health'||p.l=='trips'?sub(p)+(p.w?sep()+nm(p.w):''):p.l=='ev'?sub(p)+(p.op?sep()+p.op:''):p.l=='hotel'?nm(p.w):p.d?esc(t(p.d)):'',rv(r));
 return`<details class="grp" data-g="${k}" ${op?'open':''}><summary><i class="cd" style="--c:${LAY[k]}">${icon(k)}</i><b>${t(UI.L[k])}</b><span>${nf(a.length)}</span></summary>${k=='ev'?A(gs('EV charging station'),t('evlive'),'bt l k3'):''}${k=='health'?`<p class="lead">${t('mainonly')}</p>`:k=='hotel'?`<p class="lead">${t('hotelp')}</p>`:k=='wc'?`<p class="lead">${t('wcp')}</p>`:''}${a.slice(0,n).map(row).join('')}${a.length>6?`<button class="ib" data-more="${k}">${S.all[k]?t('lessq'):t('moreq',nf(Math.min(a.length,bulk?60:999)))}</button>`:''}${k=='ev'?`<p class="nt">${t('evnote')}</p>`:''}</details>`}
function mapView(){return`<h1 class="h">${t('start')}</h1><p class="lead">${t('startp')}</p>${pick('home','home',S.home)}${seg('ref',S.ref,[['home',t('fromhome')],['me',t('fromme')]])}
 <h3>${t('groups')}</h3><p class="lead">${t('groupsp')}</p>${S.on.map(group).join('')||`<p class="lead">${t('nonep')}</p>`}
 <h2 class="h" style="margin-top:22px">${t('towns')}</h2>`+Object.keys(REGIONS).map(r=>`<h3>${t(REGIONS[r])}</h3>${Object.keys(WILAYATS).filter(i=>GEO.w[i].r==r).map(i=>`<button class="li" data-t="${i}"><span style="display:flex;gap:10px;align-items:center"><i class="dot" style="--c:${WILAYATS[i].c}"></i><b>${nm(i)}</b></span><span class="v">${i==S.home?t('ishome'):dv(rt(S.home,i))}</span></button>`).join('')}`).join('')+about()}
/* weather: Open-Meteo, by the place's own coordinates */
const wxC={},WK=c=>c==0?'clear':c<=3?'cloud':c<=48?'fog':c>=95?'storm':'rain';
const wxBox=(p,wadi)=>`<div id="wx" data-ll="${p.map(v=>v.toFixed(2)).join(',')}" ${wadi?'data-wadi':''}><h3>${t('wx')}</h3><div class="wxb"><p class="lead">${t('wxl')}</p></div></div>`;
async function weather(){const e=$('wx');if(!e)return;const ll=e.dataset.ll,[la,lo]=ll.split(',');let d=wxC[ll];
 if(!d||Date.now()-d.at>18e5){try{const c=new AbortController,q=setTimeout(()=>c.abort(),9e3),r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&timezone=Asia%2FMuscat&forecast_days=7`,{signal:c.signal});clearTimeout(q);if(!r.ok)throw 0;d=await r.json();if(!d.daily)throw 0;d.at=Date.now();wxC[ll]=d}catch{d=null}}
 const b=$('wx');if(!b||b.dataset.ll!=ll)return;const x=b.querySelector('.wxb');if(!d){x.innerHTML=`<p class="lead">${t('wxno')}</p>`;return}
 const D=d.daily,day=i=>i?new Date(D.time[i]+'T12:00').toLocaleDateString(['fa-IR','ar-EG','en-GB'][S.lang],{weekday:'long'}):t('today'),wet=D.time.map((_,i)=>i).filter(i=>D.precipitation_sum[i]>=1||(D.precipitation_probability_max[i]??0)>=40);
 x.innerHTML=`<div class="wn0">${icon(WK(d.current.weather_code))}<b>${nf(d.current.temperature_2m)}°</b><span>${t(UI.W[WK(d.current.weather_code)])}<br>${t('wind')} ${nf(d.current.wind_speed_10m)} ${t('kmh')}</span></div>
 <div class="wd">${D.time.map((_,i)=>`<div class="${wet.includes(i)?'wet':''}"><small>${day(i)}</small>${icon(WK(D.weather_code[i]))}<b>${nf(D.temperature_2m_max[i])}°</b><span>${nf(D.temperature_2m_min[i])}°</span><small title="${t('rainp')}">${D.precipitation_probability_max[i]!=null?nf(D.precipitation_probability_max[i])+(S.lang==2?'%':'٪'):''}</small></div>`).join('')}</div>
 ${'wadi'in b.dataset?(wet.length?`<div class="wn"><b>${t('wxw')}</b>${t('wxwp',wet.slice(0,3).map(day).join(sep()))}</div>`:`<p class="nt">${t('wxok')}</p>`):''}<p class="src" style="margin:4px 0 0">${t('rainp')}: ${S.lang==2?'%':'٪'}${sep()}${A('https://open-meteo.com/','Weather data by Open-Meteo.com','')}</p>`}
const about=()=>`<h3>${t('about')}</h3>${UI.ab[S.lang].map(x=>`<p class="src" style="margin:6px 0">${x}</p>`).join('')}<p class="src">${ABS.map(u=>`<a target="_blank" rel="noopener" href="${u}">${new URL(u).hostname.replace('www.','')}</a>`).join(', ')}</p>`;
function tripsView(){let a=PLACES.map(p=>[p,rt(S.home,p.id),season(p)[S.month-1]]).filter(([p])=>(S.kind=='all'||(S.kind=='off'?p.off:p.k==S.kind))&&(!S.no4||p.car=='any'));
 a.sort((x,y)=>y[2]-x[2]||x[1][1]-y[1][1]);
 return`<h1 class="h">${t('where')}</h1>${pick('home','home',S.home)}<label class="sel"><span>${t('mon')}</span><select id="month" data-set="month">${MON[S.lang].map((m,i)=>`<option value="${i+1}" ${i+1==S.month?'selected':''}>${m}</option>`).join('')}</select></label>
 <div class="chips"><button data-k="all" aria-pressed="${S.kind=='all'}">${t('anyk')}</button><button data-k="off" aria-pressed="${S.kind=='off'}">${t(['آفرود','دفع رباعي','Off-road'])}</button>${Object.keys(UI.K).map(k=>`<button data-k="${k}" aria-pressed="${S.kind==k}">${t(UI.K[k])}</button>`).join('')}<button data-no4 aria-pressed="${S.no4}">${t('no4')}</button></div>${key()}
 ${a.map(([p,r])=>`<button class="li trip" data-p="${p.id}"><span><b>${t(p.n)}</b><small>${t(UI.K[p.k])}${S.lang==2?', ':'، '}${nf(r[0])} ${t('km')}${S.lang==2?', ':'، '}${dur(r[1])}</small>${p.car=='4x4'?`<span class="tag x">4x4</span>`:''}<span class="ad ${advice(p)[0]}">${advice(p)[1]}</span></span>${strip(p)}</button>`).join('')||`<p class="lead">${t('none')}</p>`}`}
function liveView(){const c=[S.h1,S.h2],num=[];
 const row=(l,f,best)=>{const v=c.map(f);let w=-1;if(best&&v[0][0]!=v[1][0])w=(v[0][0]<v[1][0])==(best<0)?0:1;return`<tr><th>${t(l)}</th>${v.map((x,i)=>`<td class="${w==i?'win':''}">${x[1]}</td>`).join('')}</tr>`};
 const r=id=>h=>{const x=rt(h,id);return[x?x[0]:0,x?dv(x):t('inside')]},nr=a=>h=>{const n=nearest(h,a);return[n[1][0],`${dv(n[1])}<small>${esc(nm(n[0]))}</small>`]};
 return`<h1 class="h">${t('live')}</h1><p class="lead">${t('livep')}</p>${pick('work','work',S.work)}${pick('h1','h1',S.h1)}${pick('h2','h2',S.h2)}
 <table><thead><tr><th></th>${c.map(i=>`<th><button class="ib" data-t="${i}" style="font-size:16px">${nm(i)}</button></th>`).join('')}</tr></thead><tbody>
 ${row('commute',r(S.work),-1)}${row('mct',r('mut'),-1)}${row('air',r('x_airport'),-1)}${row('worksec',h=>{const n=HEALTH.filter(p=>p.w==h).length;return[n,`<b>${nf(n)}</b>`]},1)}${row('mall',nr(SHOPS.filter(s=>s.mall).map(s=>s.id)),-1)}${row('evn',nr(evs.map(c=>c.id)),-1)}${row('evdc',nr(evs.filter(c=>c.cur.startsWith('DC')).map(c=>c.id)),-1)}${row('svc',r('v_svc'),-1)}
 ${row('near45',h=>{const n=PLACES.filter(p=>rt(h,p.id)[1]<=45).length;return[n,`<b>${nf(n)}</b> ${t('places')}`]},1)}${row('temp',h=>{const k=CLIMATE[WILAYATS[h].clim];return[0,`<b>${nf(Math.min(...k.lo))}°</b> ${t('to')} <b>${nf(Math.max(...k.hi))}°</b>`]})}${row('climy',h=>{const k=CLIMATE[WILAYATS[h].clim];return[0,`${nf(k.y)} ${t('mm')}`]})}${row('ele',h=>[0,`${nf(GEO.w[h].e)} ${t('m')}`])}${row('pop',h=>[0,nf(WILAYATS[h].pop)])}</tbody></table>
 <div class="two">${c.map(i=>S.work==i?'<span></span>':A(`https://www.google.com/maps/dir/?api=1&origin=${WILAYATS_P(i)}&destination=${WILAYATS_P(S.work)}&travelmode=driving`,`${nm(i)} ${t('to')} ${nm(S.work)}`,'bt l')).join('')}</div>`}

/* the fixed bar above the panel's scrolling part: always the way back */
let barH='';const bar=(h,p,st)=>{barH=`<div class="hd" style="${st}"><button class="back k3" data-back>${icon('back')}<span>${t('back')}</span></button><div><h2>${h}</h2>${p?`<p>${p}</p>`:''}</div></div>`;return''};
const hdr=x=>bar(t(x),'','--c:#14343A');
const sw=(k,on,l,c)=>`<button class="li" role="switch" aria-checked="${on}" data-sw="${k}"><span style="display:flex;gap:10px;align-items:center">${c||''}<b>${l}</b></span><i class="sw"></i></button>`;
const optView=()=>`${hdr('opt')}<h3 style="margin-top:4px">${t('base')}</h3><div class="bases">${Object.keys(UI.B).map(k=>`<button data-b="${k}" aria-pressed="${S.base==k}"><i class="${k}"></i>${t(UI.B[k])}</button>`).join('')}</div><p class="src" style="margin:6px 0">${t('basep')}</p><h3>${t('show')}</h3>${sw('colors',S.colors,t('colors'),'<i class="dot" style="--c:linear-gradient(#E8923F 33%,#8A74C6 33% 66%,#6CC08A 66%)"></i>')}${sw('roads',S.roads,t('roadsw'))}${GR.map(k=>sw('on-'+k,S.on.includes(k),t(UI.L[k]),`<i class="cd" style="--c:${LAY[k]}">${icon(k)}</i>`)).join('')}<h3>${t('stops')}</h3>${Object.keys(ST).map(k=>sw('st-'+k,S.st.includes(k),t(UI.T[k]),`<i class="cd" style="--c:${ST[k]}">${icon(k)}</i>`)).join('')}<button class="bt l" data-o="leg">${t('leg')}</button>`;
function legView(){const row=(x,l)=>`<div class="li lg"><span class="lx">${x}</span><span class="g">${t(l)}</span></div>`,pin=(c,k,z='')=>`<span class="pin ${z}" style="--c:${c}">${icon(k)}</span>`,ln=x=>`<svg width="46" height="14" viewBox="0 0 46 14">${x}</svg>`,G=UI.Lg;
 return`${hdr('leg')}<h3 style="margin-top:4px">${t('symb')}</h3>${row('<i class="td h"></i>',G.home)}${row('<i class="td"></i>',G.town)}${row(pin('#14343A','air','air'),G.air)}${row(pin(LAY.health,'health','h1'),UI.Hs.ref)}${row(pin(LAY.health,'health','h2'),UI.Hs.mid)}${row(pin(LAY.health,'health','h3'),UI.Hs.hc)}${GR.filter(k=>k!='health').map(k=>row(pin(LAY[k],k,BULK.includes(k)?'s':''),UI.L[k])).join('')}${row(pin('#6B5B45','trips','s'),G.peak)}${row(pin(LAY.health,'health','ap'),G.ap)}${row(pin('#8B8B99','ev'),G.soon)}${row('<span class="me"></span>',G.pt)}
 <h3>${t('lines')}</h3>${row(ln(`<path d="M1 7h44" stroke="${S.base=='sat'||S.base=='hyb'?'#E0B400':'#14343A'}" stroke-width="3"/>`),G.gov)}${row(ln(S.colors?'<rect width="46" height="14" fill="#8A74C6"/><path d="M1 7h44" stroke="#fff" stroke-width="2"/>':'<path d="M1 7h44" stroke="#14343A" stroke-width="1.6" stroke-dasharray="5 4"/>'),G.wil)}${row(ln('<rect x="2" y="3" width="42" height="10" fill="#7C6410"/><rect x="2" y="1" width="42" height="9" fill="#E2BF45" stroke="#14343A" stroke-width="2"/>'),G.selw)}${row(ln('<path d="M1 7h44" stroke="#A81B4F" stroke-width="4.500"/>'),G.rt)}${row(ln('<path d="M1 7h44" stroke="#6A3FB5" stroke-width="4.500"/>'),G.r2)}${row(ln('<path d="M1 7h44" stroke="#55503F" stroke-width="1.600"/>'),G.hw)}${row(ln('<path d="M1 7h44" stroke="#8D8878" stroke-width=".8"/>'),G.sm)}
 <h3>${t('seas')}</h3>${key()}${S.colors?`<h3>${t('colors')}</h3>${Object.keys(WILAYATS).map(i=>`<div class="li lg"><span class="lx"><i class="dot" style="--c:${WILAYATS[i].c}"></i></span><span class="g">${nm(i)}</span></div>`).join('')}`:''}`}
function meView(){const m=S.me;let o=hdr('me');if(S.meErr)return o+`<p>${t('gpsno')}</p>${A(gs('EV charging station'),t('evlive'))}${A(gs('petrol station'),t(UI.T.fuel)+' Google Maps','bt l')}`;if(!m)return o+`<p>${t('gpsw')}</p>`;
 const near=(a,n)=>a.map(c=>[c,hav(c.p||c,m)]).sort((x,y)=>x[1]-y[1]).slice(0,n);
 const sec=(k,a,n)=>`<h3>${t(UI.T[k]||UI.L[k])}</h3>${near(a,n).map(([c,d])=>{const p=c.p||[c[0],c[1]];return`<a class="li st" target="_blank" rel="noopener" href="${go1(p.join(','))}"><i class="cd" style="--c:${ST[k]||LAY[k]}">${icon(k)}</i><span class="g"><b>${esc(c.p?t(c.n):c[2]||t(UI.T[k]))}</b><small>${k=='ev'?chg(c)+(c.plug?sep()+c.plug:''):k=='health'?hsub(c):''}</small></span><span class="v">${kmt(d)}</span></a>`}).join('')}`;
 return o+`<p class="lead">${t('mep')}</p>${sec('ev',evs,4)}${sec('fuel',GEO.fuel,3)}${sec('health',HEALTH.filter(p=>p.p),3)}${sec('wc',GEO.wc,2)}${sec('cafe',GEO.cafe,3)}${sec('rest',GEO.rest,3)}`}
function locate(){S.me=null;S.meErr=false;const bad=()=>{S.meErr=true;if(S.sel?.k=='m')render();else if(S.ref=='me'){S.ref='home';keep();toast(t('gpsno'))}};
 if(!navigator.geolocation)return bad();
 try{navigator.geolocation.getCurrentPosition(p=>{S.me=[p.coords.latitude,p.coords.longitude];if(S.sel?.k=='m')render(true);else if(S.ref=='me')keep()},bad,{enableHighAccuracy:true,timeout:15000,maximumAge:60000})}catch{bad()}}

/* ---------- routing on the map ---------- */
let routePts=[];
function drawRoute(move){routeL.clearLayers();spot=null;routePts=[];selEdge.clearLayers();drawFill();
 const line=(a,b,c)=>{const r=rt(a,b);if(!r?.[2])return[];const q=dec(r[2]);routeL.addLayer(L.polyline(q,{pane:'route',color:'#fff',weight:8}));routeL.addLayer(L.polyline(q,{pane:'route',color:c,weight:4.5}));return q};
 if(S.sel?.k=='t'){const i=S.sel.id;lift(i);if(i!=S.home)line(S.home,i,'#A81B4F');if(move)fit(poly[i].getBounds(),12)}
 else if(S.sel?.k=='m'){if(move&&S.me){const c=evs.map(c=>[c.p,hav(c.p,S.me)]).sort((a,b)=>a[1]-b[1])[0];fit(L.latLngBounds([S.me,c[0]]).pad(.1),14)}}
 else if(S.sel?.k=='p'){const p=ALL.get(S.sel.id);if(p.p){routePts=line(S.home,p.id,'#A81B4F');if(move)fit(L.latLngBounds([p.p,GEO.w[S.home].p,...routePts]),13)}}
 else if(S.mode=='live'){const b=[GEO.w[S.work].p,GEO.w[S.h1].p,GEO.w[S.h2].p,...line(S.h2,S.work,'#6A3FB5'),...line(S.h1,S.work,'#A81B4F')];if(move)fit(L.latLngBounds(b).pad(.15),11)}
 else if(move)fit(HOMEB)}
function probe(k){if(!prof||!routePts.length)return;k=Math.max(0,Math.min(1,k));const{km,ev,X}=prof,v=ev[Math.round(k*(ev.length-1))];$('cur').setAttribute('d',`M${X(k)} 14V98`);$('rd').textContent=`${t('km')} ${nf(k*km,1)}: ${nf(v)} ${t('m')}`;
 let d=[0];for(let i=1;i<routePts.length;i++)d.push(d[i-1]+hav(routePts[i-1],routePts[i]));const g=k*d.at(-1);let i=1;while(i<d.length-1&&d[i]<g)i++;const u=(g-d[i-1])/((d[i]-d[i-1])||1),a=routePts[i-1],b=routePts[i]||a,ll=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
 if(!spot)spot=L.circleMarker(ll,{pane:'route',radius:9,color:'#fff',weight:3,fillColor:'#A81B4F',fillOpacity:1}).addTo(routeL);else spot.setLatLng(ll)}

/* ---------- render ---------- */
function render(move){const[c]=LANGS[S.lang];document.documentElement.lang=c;document.documentElement.dir=document.dir=S.lang<2?'rtl':'ltr';
 $('q').placeholder=t('q');$('q').setAttribute('aria-label',t('q'));$('qx').textContent='×';$('qx').setAttribute('aria-label',t('close'));$('grab').setAttribute('aria-label',t('size'));
 $('langs').innerHTML=LANGS.map((l,i)=>`<button data-l="${i}" aria-pressed="${i==S.lang}" lang="${l[0]}">${l[1]}</button>`).join('');
 $('layers').innerHTML=`<button data-allon aria-pressed="${GR.every(k=>S.on.includes(k))}">${t('all')}</button><button data-alloff aria-pressed="${!S.on.length}">${t('nonep')}</button>`+GR.map(k=>`<button data-y="${k}" aria-pressed="${S.on.includes(k)}" style="--c:${LAY[k]}">${icon(k)}${t(UI.L[k])}</button>`).join('');
 $('tools').innerHTML=['opt','leg','me'].map(k=>`<button data-o="${k}" aria-label="${t(k)}" title="${t(k)}">${icon(k)}</button>`).join('');
 $('modes').innerHTML=['map','live','trips'].map(m=>`<button data-m="${m}" aria-pressed="${S.mode==m}">${t(m)}</button>`).join('');
 prof=null;barH='';const vh=S.sel?({t:town,p:place,o:optView,g:legView,m:meView})[S.sel.k](S.sel.id):S.mode=='live'?liveView():S.mode=='trips'?tripsView():mapView();$('view').innerHTML=vh;$('bar').innerHTML=barH;$('modes').hidden=!!barH;uncard();weather();
 const ms=[S.home,...(S.mode=='live'&&!S.sel?[S.h1,S.h2]:[])].filter(h=>!RT[h]);if(ms.length)Promise.all(ms.map(need)).then(a=>{if(a.some(Boolean)){keep();if(move)drawRoute(true)}});
 drawRoute(move);drawLabels();drawPins();store.set()}
const keep=()=>{const y=$('view').scrollTop,a=document.activeElement?.dataset,q=a&&['b','st','sw','more','ref','y'].find(k=>a[k]);const v=q&&`[data-${q}="${a[q]}"]`;render();$('view').scrollTop=y;v&&$('view').querySelector(v)?.focus({preventScroll:true})},tog=k=>S.st=S.st.includes(k)?S.st.filter(x=>x!=k):[...S.st,k];
const hash=()=>S.sel?S.sel.id?(S.sel.k=='t'?'town-':'place-')+S.sel.id.replace(/_/g,'-'):'':S.mode=='map'?'':S.mode;
function setHash(){const h=hash();try{history.replaceState(null,'',h?'#'+h:location.pathname+location.search)}catch{}}
/* history: every page is one entry, so the browser's own back works */
const snap=()=>({sel:S.sel&&{k:S.sel.k,id:S.sel.id},mode:S.mode,y:0}),H=[];let hist=true;
const quiet=k=>k=='o'||k=='g';
function push(){H.push(snap());const h=hash();try{history.pushState({i:H.length-1},'',h?'#'+h:location.pathname+location.search)}catch{hist=false}}
function go(k,id){if(H.length)H.at(-1).y=$('view').scrollTop;S.sel={k,id};open('half');render(!quiet(k));$('view').scrollTop=0;push()}
function restore(b){const mv=!quiet(S.sel?.k);S.sel=b.sel;S.mode=b.mode;render(mv);$('view').scrollTop=b.y}
function back(){if(H.length<2){S.sel=null;render(true);H[0]=snap();setHash();return}if(hist)history.back();else{H.pop();restore(H.at(-1))}}
addEventListener('popstate',e=>{const i=e.state?.i??0;if(i<H.length-1){H.length=i+1;restore(H[i])}});
function open(h){if($('panel').dataset.h=='peek'||h=='full')$('panel').dataset.h=h}
function fromHash(){const h=location.hash.slice(1),m=h.match(/^(town|place)-([\w-]+)$/);S.sel=null;if(m){const id=m[2].replace(/-/g,'_');if(m[1]=='town'?WILAYATS[id]:ALL.has(id))S.sel={k:m[1][0],id}}else if(['live','trips'].includes(h))S.mode=h}
const onoff=k=>{S.on=S.on.includes(k)?S.on.filter(x=>x!=k):GR.filter(x=>x==k||S.on.includes(x));const z=map.getZoom();if(S.on.includes(k)&&(k=='cafe'||k=='rest')&&z<10.5)toast(t('zoomin',t(UI.L[k])))};
const chips=()=>{const x=$('layers').scrollLeft;keep();$('layers').scrollLeft=x};
document.addEventListener('toggle',e=>{const g=e.target.dataset?.g;if(g)(S.opn??={})[g]=e.target.open},true);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('cx'in d)return uncard();
 if(d.p){uncard();closeQ();go('p',d.p)}else if(d.t){closeQ();go('t',d.t)}
 else if('back'in d)back();
 else if(d.o){const k={opt:'o',leg:'g',me:'m'}[d.o];if(S.sel?.k!=k||k=='m'){if(k=='m')locate();if(S.sel?.k==k)render(true);else go(k)}}
 else if(d.b){S.base=d.b;drawBase();keep()}
 else if(d.st){tog(d.st);keep()}
 else if(d.sw){if(d.sw.startsWith('st-'))tog(d.sw.slice(3));else if(d.sw.startsWith('on-'))onoff(d.sw.slice(3));else S[d.sw]=!S[d.sw];drawRoads();keep()}
 else if(d.home){S.home=d.home;render()}
 else if(d.l){S.lang=+d.l;$('toast').hidden=true;const y=$('view').scrollTop;render();$('view').scrollTop=y}
 else if(d.m){if(S.mode==d.m&&!S.sel){open('half');return}if(H.length)H.at(-1).y=$('view').scrollTop;S.mode=d.m;S.sel=null;open('half');render(true);$('view').scrollTop=0;push()}
 else if(d.y){onoff(d.y);chips()}
 else if('allon'in d){S.on=[...GR];chips()}else if('alloff'in d){S.on=[];chips()}
 else if(d.more){S.all[d.more]=!S.all[d.more];keep()}
 else if(d.ref){S.ref=d.ref;if(d.ref=='me'&&!S.me){toast(t('gpsw'));locate()}keep()}
 else if(d.k){S.kind=d.k;render()}else if('no4'in d){S.no4=!S.no4;render()}
 else if(b.id=='qx'){$('q').value='';closeQ()}});
document.addEventListener('change',e=>{const k=e.target.dataset?.set;if(!k)return;S[k]=k=='month'?+e.target.value:e.target.value;const y=$('view').scrollTop;render(k!='month');$('view').scrollTop=y;$(k)?.focus({preventScroll:true})});
const pr=e=>{if(!prof)return;const s=$('prof')?.firstElementChild.getBoundingClientRect();if(!s)return;const x=(e.clientX-s.left)/s.width*prof.W,k=(x-prof.X(0))/(prof.X(1)-prof.X(0));probe(k)};
$('view').addEventListener('pointermove',e=>{if(e.target.closest('#prof'))pr(e)});$('view').addEventListener('pointerdown',e=>{if(e.target.closest('#prof'))pr(e)});
/* sheet */
{const g=$('grab'),p=$('panel');let y0,h0,mv;g.addEventListener('pointerdown',e=>{y0=e.clientY;h0=p.offsetHeight;mv=0;g.setPointerCapture(e.pointerId);p.classList.add('drag')});
 g.addEventListener('pointermove',e=>{if(y0==null)return;mv=e.clientY-y0;p.style.height=Math.max(96,Math.min(innerHeight-72,h0-mv))+'px'});
 const end=()=>{if(y0==null)return;p.classList.remove('drag');const h=p.offsetHeight/innerHeight,o=['peek','half','full'];if(mv>40&&p.offsetHeight<135&&S.sel){p.dataset.h='peek';back()}else if(Math.abs(mv)>8)p.dataset.h=h<.33?'peek':h<.7?'half':'full';p.style.height='';y0=null};g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);
 g.addEventListener('click',()=>{if(Math.abs(mv||0)<=8){const o=['peek','half','full'];p.dataset.h=o[(o.indexOf(p.dataset.h)+1)%3]}mv=0})}
{const c=$('card');let y=null;c.addEventListener('pointerdown',e=>y=e.clientY);c.addEventListener('pointerup',e=>{if(y!=null&&e.clientY-y>45)uncard();y=null})}
/* search */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u064B-\u065F\u0670\u0300-\u036f]/g,'').replace(/[يىئ]/g,'ی').replace(/ك/g,'ک').replace(/[أإآٱ]/g,'ا').replace(/[ةهۀ]/g,'ه').replace(/ؤ/g,'و').replace(/[\u200c\u200e\u200f\s_-]+/g,' ').trim();
const SV={wash:['car wash','کارواش شستشوی ماشین غسیل سیارات مغسله car wash'],fuel:['petrol station','پمپ بنزین سوخت محطه وقود بترول fuel petrol gas station'],pharm:['pharmacy','داروخانه دارو صیدلیه pharmacy chemist'],garage:['car repair','تعمیرگاه مکانیک ورشه کراج garage repair mechanic'],food:['restaurant','رستوران غذا مطعم restaurant food'],school:['school','مدرسه school'],bank:['bank','بانک بنک bank atm'],rent:['apartments for rent','خانه اجاره اجاره ای شقق للایجار سکن rent apartment house']};
const IDX=[...Object.keys(WILAYATS).map(i=>({k:'t',id:i,n:WILAYATS[i].n,c:WILAYATS[i].c,s:norm(WILAYATS[i].n.join(' '))})),...[...ALL.values()].map(p=>({k:'p',id:p.id,n:p.n,c:LAY[p.l],l:p.l,w:p.w,s:norm(p.n.join(' ')+' '+UI.L[p.l].join(' ')+' '+(p.k?UI.K[p.k].join(' '):'')+(p.off?' آفرود offroad off-road 4x4':'')+(p.t?UI.H[p.t].join(' ')+' درمانگاه بهداشت clinic':'')+(p.l=='car'?' نمایندگی ماشین dealer وکیل byd denza دنزا':'')+(p.l=='ev'?' شارژ charger ccs2 type 2':'')+(p.mall?' مال مرکز خرید mall':''))}))];
function search(){const q=norm($('q').value),R=$('results');$('qx').hidden=!q;if(!q){R.hidden=true;return}
 const ws=q.split(' '),near=S.sel?.k=='t'?S.sel.id:S.home,at=GEO.w[near].p;
 const sv=Object.keys(SV).filter(k=>{const s=norm(SV[k][1]);return ws.every(w=>s.includes(w))&&q.length>1});
 const hit=IDX.filter(x=>ws.every(w=>x.s.includes(w))).map(x=>[x,(x.k=='t'?0:1)+(x.n.some(n=>norm(n).startsWith(q))?-2:x.n.some(n=>norm(n).includes(q))?-1:1)]).sort((a,b)=>a[1]-b[1]).slice(0,14);
 let o=sv.map(k=>`${A(gs(SV[k][0],at),`<span><b>${t(UI.S[k])}</b><small>${t('live2')}${nm(near)}</small></span>`,'')}${(GEO[k]||[]).map(f=>[f,hav(f,at)]).sort((a,b)=>a[1]-b[1]).slice(0,4).map(([f,d])=>`<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${f[0]},${f[1]}"><i class="dot" style="--c:#6B7280"></i><span>${esc(f[2])}<small>${nf(d,1)} ${t('km')}${sep()}${t('sl')}</small></span></a>`).join('')}`).join('');
 o+=hit.map(([x])=>`<button data-${x.k}="${x.id}"><i class="dot" style="--c:${x.c}"></i><span>${esc(t(x.n))}<small>${x.k=='t'?t(REGIONS[GEO.w[x.id].r]):t(UI.L[x.l])+(x.w?(S.lang==2?', ':'، ')+nm(x.w):'')}</small></span></button>`).join('');
 R.innerHTML=o||`<p>${t('nores')}</p>${A(gs($('q').value+' Oman',at),`<b>${esc($('q').value)}</b>`,'')}`;R.hidden=false}
const closeQ=()=>{$('results').hidden=true;$('qx').hidden=!$('q').value;$('q').blur()};
$('q').addEventListener('input',search);$('q').addEventListener('focus',search);
$('q').addEventListener('keydown',e=>{if(e.key=='Escape')closeQ();if(e.key=='Enter')$('results').querySelector('button,a')?.click()});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#top'))$('results').hidden=true});
addEventListener('hashchange',()=>{if(location.hash.slice(1)==hash())return;fromHash();open('half');render(true);H.push(snap());try{history.replaceState({i:H.length-1},'')}catch{}});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{map.invalidateSize();drawRoute(true)},200)});
fromHash();if(!S.sel&&S.mode=='map'&&!wide())$('panel').dataset.h='peek';H.push(snap());try{history.replaceState({i:0},'')}catch{hist=false}document.dir=S.lang<2?'rtl':'ltr';map.setView([23.9,57.5],8);
map.on('zoomend',drawRoads);drawBase();
render(true);
}
