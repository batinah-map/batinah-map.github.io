/* Editable content. Every name and note is [Persian, Arabic, English].
   To add a governorate: add it to REGIONS, its wilayats to WILAYATS, and their borders and routes to geo.js. */
const REGIONS={
 bj:['باطنهٔ جنوبی','جنوب الباطنة','South Batinah'],
 ma:['مسقط','مسقط','Muscat']};
const NEIGHBOURS={'OM-BS':['باطنهٔ شمالی','شمال الباطنة','North Batinah'],'OM-DA':['داخلیه','الداخلية','Dakhiliyah'],'OM-ZA':['ظاهره','الظاهرة','Dhahirah'],'OM-SS':['شمال شرقیه','شمال الشرقية','North Sharqiyah'],'OM-SJ':['جنوب شرقیه','جنوب الشرقية','South Sharqiyah']};
// pop: census 2020. clim: nearest climate point.
const WILAYATS={
 rus:{n:['رستاق','الرستاق','Rustaq'],c:'#E8923F',pop:117899,clim:'rus',shop:['s_lulur']},
 awa:{n:['عوابی','العوابي','Al Awabi'],c:'#F5C1D2',pop:18802,clim:'rus',shop:[]},
 nak:{n:['نخل','نخل','Nakhal'],c:'#8A74C6',pop:28037,clim:'rus',shop:[]},
 maa:{n:['وادی‌المعاول','وادي المعاول','Wadi Al Maawil'],c:'#F8E88A',pop:20174,clim:'rus',shop:[]},
 bar:{n:['برکاء','بركاء','Barka'],c:'#6CC08A',pop:181630,clim:'see',shop:['s_barka','s_lulub','s_carb']},
 mus:{n:['مصنعه','المصنعة','Al Musannah'],c:'#6FB1EA',pop:99008,clim:'suw',shop:[]},
 see:{n:['السیب','السيب','Seeb'],c:'#C9566F',pop:478517,clim:'see',shop:['s_ccm','s_mmuscat']},
 baw:{n:['بوشر','بوشر','Bawshar'],c:'#F2CF63',pop:382184,clim:'msc',shop:['s_moman','s_aven','s_grand']},
 mut:{n:['مطرح','مطرح','Mutrah'],c:'#3E7FB8',pop:230881,clim:'msc',shop:['s_ccq']},
 msc:{n:['مسقط قدیم','مسقط','Old Muscat'],c:'#E9A0B8',pop:31317,clim:'msc',shop:[]},
 ame:{n:['العامرات','العامرات','Al Amerat'],c:'#7FB55A',pop:121103,clim:'msc',shop:[]},
 qur:{n:['قریات','قريات','Qurayyat'],c:'#8C83C9',pop:58438,clim:'msc',shop:[]}};
// Monthly means 1991-2020, weatherandclimate.com (ERA5). e = elevation of the point.
const CLIMATE={
 rus:{n:['رستاق','الرستاق','Rustaq'],e:341,hi:[24.4,26.5,29.9,35.1,39.9,41.2,40.3,39.3,37.9,34.9,29.6,25.9],lo:[15.2,16.8,20,24.7,29,31,31.3,30.1,28,24.5,20.2,16.8],r:[14,14,20,13,2.3,5,6,1,1.7,2.7,11,14],y:104},
 see:{n:['السیب','السيب','Seeb'],e:7,hi:[25.8,27.7,30.7,35.4,39.9,41.1,40.2,39.2,38,35.7,30.9,27.3],lo:[17.6,19,22.1,26.7,31.1,32.8,32.9,31.5,29.2,26.1,22.1,19],r:[17,11,16,6.5,.9,8.5,3.4,.6,.1,.7,11,12],y:88},
 msc:{n:['مسقط','مسقط','Muscat'],e:10,hi:[25.4,27.1,30,34.6,39.1,39.9,38.8,37.7,36.9,35,30.4,26.9],lo:[17.8,19.2,22.1,26.7,31.1,32.7,32.6,31.3,29.5,26.5,22.5,19.3],r:[18,11,18,7,.9,11,4.2,1,.2,1.3,12,13],y:97},
 suw:{n:['السویق','السويق','As Suwayq'],e:10,hi:[25.6,27.3,30.5,36,40.8,41.5,40.2,39.1,38.1,36,30.9,27.2],lo:[16.5,18,20.7,25,29,30.7,30.6,29.4,27.9,25.1,21.2,18],r:[7,4.7,7.3,2.3,.4,2.5,3.8,.1,.1,.7,4,5.2],y:38},
 ja:{n:['جبل اخضر','الجبل الأخضر','Jabal Akhdar'],e:2000,hi:[16.2,18.6,21.7,26,30.1,32.4,31.7,30.6,29,25.6,20.9,17.9],lo:[6,7.6,10.7,15.4,19.3,21.3,21.1,19.8,18.2,15.1,10.8,7.6],r:[7,5.9,20,12,5,6.6,15,14,1.4,6.5,11,6.2],y:110}};
// Government facilities. t: ref | local | poly | hc. No point = location not confirmed.
const HEALTH=[
 {id:'h_rus',w:'rus',t:'ref',n:['بیمارستان رستاق','مستشفى الرستاق','Rustaq Hospital']},
 {id:'h_rusp',w:'rus',t:'poly',n:['مجتمع درمانی رستاق','مجمع الرستاق الصحي','Rustaq Polyclinic']},
 {id:'h_ghaf',w:'rus',t:'local',n:['بیمارستان وادی بنی غافر','مستشفى وادي بني غافر','Wadi Bani Ghafir Hospital']},
 {id:'h_haim',w:'rus',t:'local',n:['بیمارستان وادی الحیملی','مستشفى وادي الحيملي','Wadi Al Haimli Hospital']},
 {id:'h_rusc',w:'rus',t:'hc',n:['مرکز صحی رستاق','مركز الرستاق الصحي','Rustaq Health Centre']},
 {id:'h_hoq',w:'rus',t:'hc',n:['مرکز صحی الحوقین','مركز الحوقين الصحي','Al Hoqain Health Centre']},
 {id:'h_sah',w:'rus',t:'hc',n:['مرکز صحی وادی السحتن','مركز وادي السحتن الصحي','Wadi Al Sahtan Health Centre']},
 {id:'h_razi',w:'rus',t:'hc',n:['مرکز صحی الرازی','مركز الرازي الصحي','Al Razi Health Centre'],guess:1},
 {id:'h_khar',w:'awa',t:'local',n:['بیمارستان وادی بنی خروص','مستشفى وادي بني خروص','Wadi Bani Kharus Hospital']},
 {id:'h_awa',w:'awa',t:'hc',n:['مرکز صحی عوابی','مركز العوابي الصحي','Al Awabi Health Centre']},
 {id:'h_awf',w:'awa',t:'hc',n:['مرکز صحی وادی بنی عوف','مركز وادي بني عوف الصحي','Wadi Bani Awf Health Centre']},
 {id:'h_mis',w:'nak',t:'local',n:['بیمارستان وادی مستل','مستشفى وادي مستل','Wadi Mistal Hospital']},
 {id:'h_nak',w:'nak',t:'hc',n:['مرکز صحی نخل','مركز نخل الصحي','Nakhal Health Centre']},
 {id:'h_aby',w:'nak',t:'hc',n:['مرکز صحی الابیض','مركز الأبيض الصحي','Al Abyad Health Centre']},
 {id:'h_maa',w:'maa',t:'hc',n:['مرکز صحی وادی‌المعاول','مركز وادي المعاول الصحي','Wadi Al Maawil Health Centre']},
 {id:'h_barp',w:'bar',t:'poly',n:['مجتمع درمانی برکاء','مجمع بركاء الصحي','Barka Polyclinic']},
 {id:'h_bar',w:'bar',t:'hc',n:['مرکز صحی برکاء','مركز بركاء الصحي','Barka Health Centre']},
 {id:'h_nas',w:'bar',t:'hc',n:['مرکز صحی النسیم','مركز النسيم الصحي','Al Naseem Health Centre']},
 {id:'h_saw',w:'bar',t:'hc',n:['مرکز صحی السوادی','مركز السوادي الصحي','Al Sawadi Health Centre']},
 {id:'h_musp',w:'mus',t:'poly',n:['مجتمع درمانی مصنعه','مجمع المصنعة الصحي','Al Musannah Polyclinic']},
 {id:'h_mus',w:'mus',t:'hc',n:['مرکز صحی مصنعه','مركز المصنعة الصحي','Al Musannah Health Centre']},
 {id:'h_wud',w:'mus',t:'hc',n:['مرکز صحی ودام','مركز ودام الصحي','Wudam Health Centre']},
 {id:'h_royal',w:'baw',t:'ref',n:['بیمارستان سلطنتی','المستشفى السلطاني','Royal Hospital']},
 {id:'h_khoula',w:'mut',t:'ref',n:['بیمارستان خوله','مستشفى خولة','Khoula Hospital']},
 {id:'h_nahdha',w:'mut',t:'ref',n:['بیمارستان النهضه','مستشفى النهضة','Al Nahdha Hospital']},
 {id:'h_squh',w:'see',t:'ref',n:['بیمارستان دانشگاه سلطان قابوس','مستشفى جامعة السلطان قابوس','Sultan Qaboos University Hospital']},
 {id:'h_masarra',w:'ame',t:'ref',n:['بیمارستان المسره (روان‌پزشکی)','مستشفى المسرة (نفسي)','Al Masarra Hospital (psychiatry)']}];
const OT='https://omantripper.com/',OE='https://www.oman-explorer.com/post/',EO='https://experienceoman.om/destinations/muscat';
const OW='https://omanwanderlust.com/what-to-see-in-rustaq-one-of-omans-historic-capitals/',OS='https://www.oman-spirit.com/guides/wadi-bani-awf-off-road/',WT='https://omanwanderlust.com/wadis-in-oman-tips-for-visiting/';
// k: village|wadi|spring|fort|beach|sight. car: '4x4' | 'any' | null (unknown). best/ok: months from a source; without them the season is worked out from temperature.
const PLACES=[
 {id:'wakan',w:'nak',k:'village',car:'4x4',off:1,best:[2,3],ok:[1,4,11,12],flood:1,n:['روستای وکان','قرية وكان','Wakan village'],d:['روستای کوهستانی با باغ‌های زردآلو و حدود ۷۰۰ پله تا برج دیدبانی. شکوفه از فوریه تا نیمهٔ مارس است.','قرية جبلية ببساتين المشمش ونحو ٧٠٠ درجة حتى برج المراقبة. الإزهار من فبراير إلى منتصف مارس.','Mountain village with apricot terraces and about 700 steps to a watchtower. Blossom runs from February to mid-March.'],r:['از جادهٔ ۱۳ نخل به عوابی به وادی مستل بپیچ، از دشت غبره بگذر و از جادهٔ تند و باریک بالا برو.','من طريق ١٣ بين نخل والعوابي انعطف إلى وادي مستل، ثم اعبر سهل الغبرة واصعد الطريق الضيق الحاد.','From Route 13 (Nakhal to Awabi) turn into Wadi Mistal, cross the Ghubrah bowl, then climb the steep narrow road.'],s:[OT+'wakan-village/',OE+'wadi-mistal','https://en.wikipedia.org/wiki/Wakan,_Oman']},
 {id:'hadash',w:'nak',k:'village',car:null,off:1,flood:1,n:['روستای حدش','قرية حدش','Hadash village'],d:['روستای کوهستانی بالای وادی مستل که با مسیر پیاده به وکان وصل است.','قرية جبلية فوق وادي مستل يربطها درب مشي بوكان.','Mountain village above Wadi Mistal, linked to Wakan by a walking trail.'],s:[OT+'wakan-village/']},
 {id:'awf',w:'rus',k:'wadi',car:'4x4',off:1,b5:1,best:[11,12,1,2],ok:[10,3,4],flood:1,n:['وادی بنی عوف و دره مار کوچک','وادي بني عوف ووادي الحية الصغير','Wadi Bani Awf and Little Snake Canyon'],d:['معروف‌ترین مسیر آفرود این منطقه. دره باریک، صخره‌ای و سیلاب‌خیز است.','أشهر مسار للدفع الرباعي في المنطقة. الوادي ضيق وصخري وعرضة للسيول.','The best-known off-road route in the area. The canyon is narrow, rocky and prone to flash floods.'],r:['بعد از عوابی به وادی بپیچ. تا طیخه آسفالت است و بعد شوسه می‌شود.','بعد العوابي انعطف إلى الوادي. الطريق معبد حتى الطيخة ثم ترابي ممهد.','Turn into the wadi after Al Awabi. Paved to Tikhah, then graded gravel.'],s:[OT+'wadi-bani-awf/',OS]},
 {id:'bilad',w:'rus',k:'village',car:'4x4',off:1,b5:1,best:[11,12,1,2,3],ok:[10,4],flood:1,n:['روستای بلد سیت','بلد سيت','Bilad Sayt village'],d:['روستای پلکانی در دل کوه. رستوران و پمپ بنزین ندارد، پس آب و غذا ببر و باک را پر کن.','قرية مدرجات في قلب الجبل. لا مطاعم ولا محطات وقود، فاحمل الماء والطعام واملأ الخزان.','Terraced village deep in the mountains. No restaurants or fuel, so bring food and water and fill the tank.'],s:[OE+'bilad-sayt',OS]},
 {id:'sharaf',w:'rus',k:'mountain',car:'4x4',off:1,b5:1,best:[11,12,1,2],ok:[10,3,4],flood:1,n:['گردنهٔ شرف العلمین','شرف العلمين','Sharaf Al Alamayn pass'],d:['بلندترین نقطهٔ جادهٔ کوهستانی بین بلد سیت و الحمراء، حدود ۲۰۰۰ متر.','أعلى نقطة في الطريق الجبلي بين بلد سيت والحمراء، نحو ٢٠٠٠ متر.','Highest point of the mountain road between Bilad Sayt and Al Hamra, about 2,000 m.'],r:['شیب تند و پیچ‌های بسته دارد. بدون تجربهٔ رانندگی کوهستانی توصیه نمی‌شود.','انحدارات حادة ومنعطفات ضيقة. لا ينصح به دون خبرة في القيادة الجبلية.','Steep grades and tight bends. Not advised without mountain-driving experience.'],s:[OT+'wadi-bani-awf/',OS]},
 {id:'kharus',w:'awa',k:'wadi',car:null,off:1,best:[11,12,1,2,3,4],flood:1,n:['وادی بنی خروص','وادي بني خروص','Wadi Bani Kharus'],d:['وادی کوهستانی با روستاهای قدیمی، جنوب عوابی.','واد جبلي بقرى قديمة جنوب العوابي.','Mountain wadi with old villages, south of Al Awabi.'],s:[WT]},
 {id:'sahtan',w:'rus',k:'wadi',car:null,off:1,best:[11,12,1,2,3,4],flood:1,n:['وادی السحتن','وادي السحتن','Wadi Al Sahtan'],d:['کاسهٔ کوهستانی با روستاها و نخلستان‌ها، جنوب رستاق.','حوض جبلي بقرى وبساتين نخيل جنوب الرستاق.','Mountain bowl of villages and palm groves, south of Rustaq.'],s:[WT,'https://www.omanobserver.om/article/50334/Features/5-things-to-not-miss-when-in-rustaq']},
 {id:'hoqain',w:'rus',k:'wadi',car:'any',best:[10,11,12,1,2,3,4],ok:[5,6,7,8,9],flood:1,n:['وادی و آبشار الحوقین','وادي وشلال الحوقين','Wadi Al Hoqain waterfall'],d:['حوضچه‌های آبی و آبشار. تا محل اصلی آسفالت است و آب بیشتر سال جاری است. سنگ‌ها لیزند.','برك زرقاء وشلال. الطريق معبد حتى الموقع والماء يجري معظم السنة. الصخور زلقة.','Blue pools and a waterfall. Paved to the main spot, and water runs most of the year. Rocks are slippery.'],s:[OE+'wadi-hoqain',OW]},
 {id:'abyad',w:'nak',k:'wadi',car:null,off:1,best:[11,12,1,2,3,4],flood:1,n:['وادی الابیض','وادي الأبيض','Wadi Al Abyad'],d:['وادی میان نخل و رستاق که تورهای آفرود به آن می‌روند.','واد بين نخل والرستاق تقصده رحلات الدفع الرباعي.','Wadi between Nakhal and Rustaq, visited by 4x4 tours.'],s:[WT]},
 {id:'thowarah',w:'nak',k:'spring',car:'any',n:['چشمهٔ آب‌گرم الثوارة','عين الثوارة','Al Thowarah hot spring'],d:['چشمهٔ آب‌گرم کنار نخلستان‌های نخل.','عين حارة قرب بساتين نخل.','Hot spring beside the palm groves of Nakhal.'],s:[OE+'wadi-mistal']},
 {id:'kasfah',w:'rus',k:'spring',car:'any',n:['چشمهٔ آب‌گرم الکسفه','عين الكسفة','Al Kasfah hot spring'],d:['چشمهٔ مرکز رستاق. آب بسیار داغ است و شنا در سرچشمه ممنوع است.','عين في وسط الرستاق. الماء شديد السخونة والسباحة في المنبع ممنوعة.','Spring in central Rustaq. The water is very hot and swimming at the source is forbidden.'],s:[OW,'https://www.omanobserver.om/article/50334/Features/5-things-to-not-miss-when-in-rustaq']},
 {id:'rusfort',w:'rus',k:'fort',car:'any',n:['قلعهٔ رستاق','قلعة الرستاق','Rustaq Fort'],d:['از بزرگ‌ترین قلعه‌های عمان. طبق منبع، در حال بازسازی است و فقط از بیرون دیده می‌شود.','من أكبر قلاع عمان. بحسب المصدر هي قيد الترميم وترى من الخارج فقط.','One of the largest forts in Oman. The source says it is under renovation and seen only from outside.'],s:[OW]},
 {id:'nakfort',w:'nak',k:'fort',car:'any',n:['قلعهٔ نخل','قلعة نخل','Nakhal Fort'],d:['قلعهٔ تاریخی روی صخره، داخل شهر نخل.','قلعة تاريخية فوق صخرة داخل نخل.','Historic fort on a rock inside Nakhal town.'],s:[OE+'wadi-mistal']},
 {id:'hazm',w:'rus',k:'fort',car:'any',n:['قلعهٔ الحزم','حصن الحزم','Al Hazm Castle'],d:['دژ قرن هجدهم سلسلهٔ یعاربه، نزدیک جادهٔ ۱۱.','حصن يعربي من القرن الثامن عشر قرب طريق ١١.','18th-century Yaruba stronghold just off Route 11.'],s:[OW]},
 {id:'sawadi',w:'bar',k:'beach',car:'any',n:['ساحل السوادی','شاطئ السوادي','Al Sawadi beach'],d:['ساحل شنی با جزیره‌های صخره‌ای روبه‌روی آن.','شاطئ رملي تقابله جزر صخرية.','Sandy beach facing rocky islets.'],s:['https://www.roughguides.com/oman/al-batinah-al-dhahirah/north-barka-sohar/']},
 {id:'daym',w:'see',k:'beach',car:'any',best:[11,12,1,2,3,4],ok:[5,6,7,8,9,10],n:['جزایر دیمانیات (مارینای الموج)','جزر الديمانيات (مرسى الموج)','Daymaniyat Islands (Al Mouj Marina)'],d:['غواصی و لاک‌پشت. فقط با قایق. پیاده شدن در جزیره از ۱ مه تا ۳۱ اکتبر ممنوع است.','غوص وسلاحف. بالقارب فقط. النزول إلى الجزر ممنوع من ١ مايو إلى ٣١ أكتوبر.','Snorkelling and turtles, by boat only. Landing is closed from 1 May to 31 October.'],s:['https://daymaniyatislands.net/best-time-to-visit-daymaniyat-islands/']},
 {id:'aquarium',w:'see',k:'sight',car:'any',all:1,n:['آکواریوم عمان (مال مسقط)','أكواريوم عمان (مول مسقط)','Oman Aquarium (Mall of Muscat)'],d:['آکواریوم سرپوشیده، مناسب همهٔ سال.','أكواريوم مغلق يناسب كل السنة.','Indoor aquarium, fine all year.'],s:[EO+'/mall-of-muscat']},
 {id:'mosque',w:'baw',k:'sight',car:'any',n:['مسجد جامع سلطان قابوس','جامع السلطان قابوس الأكبر','Sultan Qaboos Grand Mosque'],d:['مهم‌ترین بنای مسقط. پیش از رفتن ساعت بازدید را ببین.','أهم معالم مسقط. تحقق من أوقات الزيارة قبل الذهاب.','The landmark of Muscat. Check visiting hours before you go.'],s:[EO+'/sultan-qaboos-grand-mosque']},
 {id:'bsands',w:'baw',k:'mountain',car:null,n:['تپه‌های شنی بوشر','رمال بوشر','Bawshar sands'],d:['تپه‌های شنی داخل شهر.','كثبان رملية داخل المدينة.','Sand dunes inside the city.'],s:['https://www.openstreetmap.org']},
 {id:'opera',w:'baw',k:'sight',car:'any',all:1,n:['اپراخانهٔ سلطنتی مسقط','دار الأوبرا السلطانية','Royal Opera House Muscat'],d:['موسیقی و نمایش در ساختمانی دیدنی.','موسيقى وعروض في مبنى مميز.','Music and shows in a striking building.'],s:[EO]},
 {id:'qurumb',w:'baw',k:'beach',car:'any',n:['ساحل القرم','شاطئ القرم','Qurum beach'],d:['پیاده‌روی کنار دریا و کافه‌ها.','ممشى بحري ومقاه.','Seafront walks and cafes.'],s:[EO+'/qurum-beach']},
 {id:'qurump',w:'mut',k:'sight',car:'any',n:['پارک طبیعی القرم','حديقة القرم الطبيعية','Qurum Natural Park'],d:['پارک بزرگ شهری.','حديقة كبيرة في المدينة.','Large city park.'],s:[EO]},
 {id:'mutsouq',w:'mut',k:'sight',car:'any',n:['سوق و کورنیش مطرح','سوق وكورنيش مطرح','Mutrah Souq and corniche'],d:['بازار سنتی کنار بندر.','سوق تقليدي قرب الميناء.','Traditional market by the harbour.'],s:[EO+'/mutrah-souq']},
 {id:'museum',w:'msc',k:'sight',car:'any',all:1,n:['موزهٔ ملی و قصر العلم','المتحف الوطني وقصر العلم','National Museum and Al Alam Palace'],d:['موزهٔ ملی روبه‌روی قصر سلطنتی.','المتحف الوطني مقابل القصر السلطاني.','The national museum facing the royal palace.'],s:[EO+'/al-alam-palace']},
 {id:'qantab',w:'msc',k:'beach',car:'any',n:['ساحل قنتب','شاطئ قنتب','Qantab beach'],d:['خلیج کوچک میان صخره‌ها.','خليج صغير بين الصخور.','Small bay between cliffs.'],s:[EO]},
 {id:'yiti',w:'msc',k:'beach',car:'any',n:['ساحل یتی','شاطئ يتي','Yiti beach'],d:['ساحل آرام بیرون شهر.','شاطئ هادئ خارج المدينة.','Quiet beach outside the city.'],s:[EO]},
 {id:'khairan',w:'msc',k:'beach',car:null,n:['بندر الخیران','بندر الخيران','Bandar Al Khairan'],d:['خلیج‌های صخره‌ای و چشم‌انداز دریا. بیشتر گشت‌ها با قایق است.','خلجان صخرية وإطلالة بحرية. معظم الجولات بالقارب.','Rocky inlets and a sea viewpoint. Most tours go by boat.'],s:[EO]},
 {id:'sifah',w:'msc',k:'beach',car:'any',n:['ساحل السیفه','شاطئ السيفة','As Sifah beach'],d:['ساحل و استراحتگاه در پایان جادهٔ کوهستانی.','شاطئ ومنتجع في نهاية طريق جبلي.','Beach and resort at the end of a mountain road.'],s:[EO]},
 {id:'dayqah',w:'qur',k:'wadi',car:'any',flood:1,n:['سد وادی ضیقه','سد وادي ضيقة','Wadi Dayqah Dam'],d:['دریاچهٔ سد و پارک. برای رفتن داخل خود وادی 4x4 لازم است.','بحيرة السد وحديقة. دخول الوادي نفسه يحتاج 4x4.','Reservoir and park. Entering the wadi itself needs a 4x4.'],s:['https://en.wikipedia.org/wiki/Wadi_Dayqah',WT]},
 {id:'bimmah',w:'qur',k:'sight',car:'any',n:['فروچالهٔ بمه (پارک هویه نجم)','هوية نجم','Bimmah Sinkhole'],d:['فروچالهٔ پرآب کنار جادهٔ ساحلی قریات به صور.','حفرة مائية قرب الطريق الساحلي بين قريات وصور.','Water-filled sinkhole near the coast road to Sur.'],s:[EO]}];
// Peaks: name and height from OpenStreetMap. Shown on the map, no driving route.
const PEAKS=[['جبل نخل','جبل نخل','Jabal Nakhl',23.33054,57.88054,2065],['قرن وکان','قرن وكان','Qarn Wukan',23.13255,57.72041,2498],['رأس الحرق','رأس الحرق','Ras Al Haraq',23.19475,57.34455,2409],['جبل القیوت','جبل قيوت','Jebel Qiyut',23.1527,57.46618,2382],['قرن الحمام','قرن الحمام','Qarn Al Hammam',23.27256,57.78752,2344],['جبل سرین','جبل سرين','Jabal Serin',23.17359,58.67662,1963],['جبل مسفاة','جبل مسفاة','Jabal Misfah',23.42,58.28,1018]];
const SHOPS=[
 {id:'s_moman',w:'baw',mall:1,n:['مال عمان','مول عمان','Mall of Oman']},{id:'s_mmuscat',w:'see',mall:1,n:['مال مسقط','مول مسقط','Mall of Muscat']},
 {id:'s_ccm',w:'see',mall:1,n:['سیتی سنتر مسقط','سيتي سنتر مسقط','City Centre Muscat']},{id:'s_ccq',w:'baw',mall:1,n:['سیتی سنتر القرم','سيتي سنتر القرم','City Centre Qurum']},
 {id:'s_aven',w:'baw',mall:1,n:['عمان اونیوز مال','عمان أفنيوز مول','Oman Avenues Mall']},{id:'s_grand',w:'baw',mall:1,n:['مسقط گرند مال','مسقط جراند مول','Muscat Grand Mall']},
 {id:'s_barka',w:'bar',mall:1,n:['مال برکاء','بركاء مول','Barka Mall']},{id:'s_lulub',w:'bar',n:['لولو برکاء','لولو بركاء','LuLu Barka']},{id:'s_carb',w:'bar',n:['کارفور برکاء','كارفور بركاء','Carrefour Barka']},{id:'s_lulur',w:'rus',n:['لولو هایپرمارکت رستاق','لولو هايبرماركت الرستاق','LuLu Hypermarket Rustaq']}];
const OFFICES=[
 {id:'x_airport',w:'see',n:['فرودگاه بین‌المللی مسقط','مطار مسقط الدولي','Muscat International Airport'],d:['','','']},
 {id:'o_moh',w:'baw',n:['وزارت بهداشت','وزارة الصحة','Ministry of Health'],d:['','','']},
 {id:'o_omsb',w:'baw',n:['شورای تخصص‌های پزشکی عمان (OMSB)','المجلس العماني للاختصاصات الطبية','Oman Medical Specialty Board'],d:['آموزش و آزمون‌های تخصصی پزشکی','التدريب والامتحانات الطبية','Medical training and exams']},
 {id:'o_iran',w:'baw',n:['سفارت ایران','سفارة إيران','Embassy of Iran'],d:['خیابان جامعة الدول العربیة، منطقهٔ دیپلماتیک. تلفن: ۲۴۶۹۶۹۴۴ ۹۶۸+. پیش از رفتن تماس بگیر.','شارع جامعة الدول العربية، الحي الدبلوماسي. هاتف: ٢٤٦٩٦٩٤٤ ٩٦٨+. اتصل قبل الزيارة.','Jamiat Al Duwal Al Arabiya Street, diplomatic area. Phone +968 2469 6944. Call before you go.'],s:['https://embassies.net/iran-in-oman/muscat']},
 {id:'o_rop',w:'see',n:['ادارهٔ کل احوال مدنی پلیس، السیب','الإدارة العامة للأحوال المدنية، السيب','ROP Civil Status, Seeb'],d:['کارت اقامت و مدارک هویتی','بطاقة المقيم ووثائق الهوية','Resident cards and identity documents']}];
const CARS=[
 {id:'v_wat',w:'mut',n:['نمایشگاه BYD و Denza، الوطیه','معرض BYD وDenza، الوطية','BYD and Denza showroom, Wattayah'],d:['یکشنبه تا پنجشنبه ۸:۳۰ تا ۱۹:۳۰، شنبه ۸:۳۰ تا ۱۳ و ۱۶ تا ۱۹:۳۰، جمعه تعطیل. تلفن 72225925','الأحد إلى الخميس ٨:٣٠ إلى ١٩:٣٠، السبت ٨:٣٠ إلى ١٣ و١٦ إلى ١٩:٣٠، الجمعة مغلق. هاتف 72225925','Sun to Thu 8:30 to 19:30, Sat 8:30 to 13:00 and 16:00 to 19:30, Fri closed. Phone 72225925']},
 {id:'v_svc',w:'baw',svc:1,n:['تعمیرگاه رسمی BYD، غلا','مركز خدمة BYD، غلا','BYD Service Center, Ghala'],d:['تنها مرکز خدمات فهرست‌شده در سایت BYD عمان. برای Denza پیش از رفتن تماس بگیر. تلفن 24625027','مركز الخدمة الوحيد المذكور في موقع BYD عمان. لسيارات Denza اتصل قبل الزيارة. هاتف 24625027','The only service centre listed by BYD Oman. For a Denza, call before you go. Phone 24625027']},
 {id:'v_nizwa',n:['نمایندگی تازهٔ BYD و Denza، نزوا','وكالة BYD وDenza الجديدة، نزوى','New BYD and Denza dealer, Nizwa'],d:['خبر باز شدنش ۲۴ دسامبر ۲۰۲۶ رسیده است. هنوز در سایت BYD عمان و Google Maps نیست. جای دقیق و داشتن تعمیرگاه تأیید نشده؛ پیش از رفتن با 72225925 تماس بگیر.','ورد خبر افتتاحها في ٢٤ ديسمبر ٢٠٢٦. لم تظهر بعد في موقع BYD عمان ولا في خرائط Google. الموقع ووجود مركز خدمة غير مؤكدين؛ اتصل على 72225925 قبل الذهاب.','Reported as opened on 24 December 2026. Not yet on the BYD Oman site or Google Maps. Its location, and whether it has a workshop, are unconfirmed; call 72225925 before going.']},
 {id:'v_mouj',w:'see',n:['نمایشگاه BYD و Denza، الموج','معرض BYD وDenza، الموج','BYD and Denza showroom, Al Mouj'],d:['هر روز ۱۰ تا ۲۲. تلفن 91206901','يوميا ١٠ إلى ٢٢. هاتف 91206901','Daily 10:00 to 22:00. Phone 91206901']},
 {id:'v_moman',w:'baw',n:['نمایشگاه BYD و Denza، مال عمان','معرض BYD وDenza، مول عمان','BYD and Denza showroom, Mall of Oman'],d:['داخل مال عمان. تلفن 72225925','داخل مول عمان. هاتف 72225925','Inside Mall of Oman. Phone 72225925']}];
// cur: DC | AC | ? . plug: only where a source names it.
const OCM='https://openchargemap.org/poi/details/',IE='https://ievolt.com/en/ev-charging-station/oman/muscat';
const CHARGERS=[
 {id:'c_rustaq',kw:183,cur:'DC',plug:'CCS2',op:'EVO / Oman Oil',n:['پمپ Oman Oil رستاق، حی السرح','محطة نفط عمان الرستاق، حي السرح','Oman Oil Rustaq, Hay Al Sarh'],d:['۲۴ ساعته. دو کانکتور؛ کانکتور ۱ در برنامهٔ Shahin با CCS2 و ۱۸۳ کیلووات ثبت است (۲۴ دسامبر ۲۰۲۶). یک نظر در Google Maps در میانهٔ ۲۰۲۶ گفته فقط یکی از دو کابل کار می‌کند.','مفتوحة ٢٤ ساعة. موصلان؛ الموصل ١ مسجل في تطبيق Shahin بمقبس CCS2 وقدرة ١٨٣ كيلوواط (٢٤ ديسمبر ٢٠٢٦). ذكر أحد التعليقات في خرائط Google منتصف ٢٠٢٦ أن كابلا واحدا فقط يعمل.','Open 24 hours. Two connectors; the Shahin app lists connector 1 as CCS2, 183 kW (24 December 2026). A Google Maps review from mid-2026 says only one of the two cables works.'],s:['https://play.google.com/store/apps/details?id=com.shahin.app']},
 {id:'c_halban',kw:180,cur:'DC',plug:'CCS2',op:'EVO / Oman Oil',n:['پمپ Oman Oil حلبان','محطة نفط عمان حلبان','Oman Oil Halban'],s:[OCM+312672,'https://www.plugshare.com/location/480749']},
 {id:'c_hoor',kw:180,cur:'DC',plug:'CCS2',op:'Shell',n:['پمپ Shell الهور (باطنهٔ شمالی)','محطة شل الهور (شمال الباطنة)','Shell Al Hoor (North Batinah)'],s:[OCM+312673]},
 {id:'c_oldair',kw:180,cur:'DC',op:'Shell',n:['پمپ Shell فرودگاه قدیم','محطة شل المطار القديم','Shell Old Airport'],s:[OCM+312741]},
 {id:'c_qurum',kw:180,cur:'DC',op:'Shell',n:['پمپ Shell القرم','محطة شل القرم','Shell Al Qurum'],s:[OCM+312739]},
 {id:'c_rusayl',kw:50,cur:'DC',op:'EVO / Oman Oil',n:['پمپ Oman Oil الرسیل','محطة نفط عمان الرسيل','Oman Oil Rusayl'],s:[OCM+312738]},
 {id:'c_square',kw:50,cur:'DC + AC 22',op:'EVO / Oman Oil',n:['پمپ Oman Oil اسکوئر، الخوض','محطة نفط عمان سكوير، الخوض','Oman Oil SQUare, Al Khoudh'],s:[OCM+312737]},
 {id:'c_mazoun',kw:22,cur:'AC',op:'EVO / Oman Oil',n:['پمپ Oman Oil میدان مزون','محطة نفط عمان دوار مزون','Oman Oil Mazoun Roundabout'],s:[OCM+312736]},
 {id:'c_bustan2',kw:50,cur:'DC',n:['قصر البستان (۵۰ کیلووات)','قصر البستان (٥٠ كيلوواط)','Al Bustan Palace (50 kW)'],s:[IE]},
 {id:'c_bustan',kw:22,cur:'AC',n:['قصر البستان (۲۲ کیلووات)','قصر البستان (٢٢ كيلوواط)','Al Bustan Palace (22 kW)'],s:[IE]},
 {id:'c_hgi',kw:50,cur:'?',n:['هتل هیلتون گاردن این، الخویر','هيلتون جاردن إن، الخوير','Hilton Garden Inn, Al Khuwair'],s:[IE]},
 {id:'c_muzn',kw:22,cur:'AC',n:['المزن مال','المزن مول','Al Muzn Mall'],s:[IE]},{id:'c_aloft',kw:22,cur:'AC',n:['هتل آلوفت','فندق ألوفت','Aloft hotel'],s:[IE]},
 {id:'c_park',kw:22,cur:'AC',n:['پارک القرم','حديقة القرم','Qurum Park'],s:[IE]},{id:'c_souq',kw:22,cur:'AC',n:['سوق مطرح','سوق مطرح','Mutrah Souq'],s:[IE]},
 {id:'c_pano',kw:22,cur:'AC',n:['روبه‌روی پانوراما مال','مقابل بانوراما مول','Opposite Panorama Mall'],s:[IE]},{id:'c_crowne',kw:22,cur:'AC',n:['هتل کراون پلازا','كراون بلازا','Crowne Plaza'],s:[IE]},
 {id:'c_inter',kw:22,cur:'AC',n:['هتل اینترکانتیننتال','إنتركونتيننتال','InterContinental'],s:[IE]},{id:'c_shangri',kw:22,cur:'AC',n:['شانگری‌لا، بر الجصه','شانغريلا، بر الجصة','Shangri-La Barr Al Jissah'],s:[IE]},
 {id:'c_oaa',kw:22,cur:'AC',n:['انجمن اتومبیل عمان','الجمعية العمانية للسيارات','Oman Automobile Association'],s:[IE]},{id:'c_ccq',kw:12,cur:'AC',n:['سیتی سنتر القرم','سيتي سنتر القرم','City Centre Qurum'],s:[IE]},
 {id:'c_osm1',kw:0,cur:'?',n:['شارژر بی‌نام، جنوب السیب','شاحن بلا اسم، جنوب السيب','Unnamed charger, south Seeb'],s:['https://www.openstreetmap.org']},{id:'c_osm2',kw:0,cur:'?',n:['شارژر بی‌نام، بوشر','شاحن بلا اسم، بوشر','Unnamed charger, Bawshar'],s:['https://www.openstreetmap.org']},
 {id:'c_ansab',kw:22,cur:'DC',soon:1,n:['الانصب','الأنصب','Al Ansab'],s:[IE]},{id:'c_sarooj',kw:120,cur:'DC',soon:1,op:'Shell',n:['پمپ Shell الساروج','محطة شل الصاروج','Shell Sarooj'],s:[IE]}];
