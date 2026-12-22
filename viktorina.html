<!doctype html>
<html lang="az">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Viktorina</title>
<style>
:root{--bg:#0f172a;--card:#1e293b;--line:#475569;--text:#f8fafc;--soft:#94a3b8;--acc:#f97316;--num:#f87171;--ok:#15803d;--bad:#b91c1c;--fs:17px;color-scheme:dark;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font:var(--fs)/1.45 Roboto,system-ui,sans-serif}
header{padding:20px 16px 16px;border-bottom:4px solid var(--acc)}
h1{font-size:1.6em;font-weight:500;margin:0 0 16px}
main{padding:20px 16px;max-width:700px;margin:auto}
.row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
button,input{font:inherit;color:inherit}
button{background:none;border:1.5px solid var(--line);border-radius:30px;padding:10px 15px;cursor:pointer}
header button{border-color:#cbd5e1}
header .on{background:#fff;color:#0f172a}
.chip.on{background:var(--acc);border-color:var(--acc)}
input{flex:1;min-width:0;border:0;border-radius:18px;padding:14px 18px;background:#fff;color:#0f172a}
.soft{color:var(--soft)}
.q{background:var(--card);border-left:5px solid var(--acc);border-radius:18px;margin-bottom:14px}
.q summary{list-style:none;display:flex;gap:10px;padding:18px;cursor:pointer}
.q summary::after{content:"▼";margin-left:auto;font-size:.8em}
.q[open] summary::after{content:"▲"}
.q b{color:var(--num);font-weight:500}
.v{margin:0 14px 10px;padding:10px 14px;border-radius:12px;border:1px solid var(--line)}
.q .v:last-child{margin-bottom:0}.q[open]{padding-bottom:14px}
.ok{background:var(--ok)!important;border-color:var(--ok)!important}
.bad{background:var(--bad)!important;border-color:var(--bad)!important}
.opt{display:block;width:100%;text-align:left;border-radius:14px;margin-bottom:10px}
.opt:disabled{opacity:1;cursor:default}
.stat{display:flex;justify-content:space-between;margin-bottom:14px}
.main{background:var(--acc);border-color:var(--acc);width:100%;padding:14px}
.card{background:var(--card);border-left:5px solid var(--acc);border-radius:22px;padding:18px}.card h2{font-size:1.25em;margin:0}.card .stat{gap:8px;align-items:center}.two,.four{display:grid;gap:8px;grid-template-columns:1fr 1fr}.four{grid-template-columns:repeat(4,1fr)}.four button{padding:10px 2px;border-radius:14px}.box{background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:12px}.big{color:var(--acc);font-size:1.6em}.rank{color:#4ade80;font-size:1.2em}.cap{letter-spacing:.08em;margin:20px 0 8px}select{width:100%;font:inherit;color:inherit;background:var(--bg);border:2px solid var(--acc);border-radius:16px;padding:14px}.sel{border-color:var(--acc);background:#7c2d12}.mode{display:block;width:100%;text-align:left;border-radius:16px;padding:16px;margin-top:14px}.mode span{display:block}button:disabled:not(.opt){opacity:.45}.card>.main,.card>button{margin-top:8px}header a{text-decoration:none;color:inherit;border:1.5px solid #cbd5e1;border-radius:30px;padding:10px 15px}header a.on{background:#fff;color:#0f172a}
</style>
</head>
<body>
<header>
<h1>Avtovağzal st. A. Babayev</h1>
<div class="row" style="flex-wrap:nowrap"><input id="find" type="search" placeholder="Axtar: sürət, tunel, svetofor..." aria-label="Axtar"><button id="minus">A−</button><button id="plus">A+</button></div>
<nav class="row" style="margin:0"><a href="suallar.html">Suallar</a><a href="viktorina.html" class="on">Viktorina</a><a href="movzular.html">Mövzular</a><a href="xerite.html">Bakı xəritəsi</a></nav>
</header>
<main id="main"></main>
<script>
const $=id=>document.getElementById(id);
function el(tag,cls,text,parent){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;(parent||$("main")).append(e);return e}
function btn(cls,text,fn,parent){const b=el("button",cls,text,parent);b.onclick=fn;return b}
let fs=17;const size=d=>{fs=Math.min(24,Math.max(13,fs+d));document.documentElement.style.setProperty("--fs",fs+"px")};
$("minus").onclick=()=>size(-2);$("plus").onclick=()=>size(2);
const K=["1. Svetoforlar və ALİ Göstəriciləri","2. İşarə Nişanları və Çəpərləmə","3. Səs, Əl və İşıq İşarələri","4. Qatarların Nişanlanması və Təlimat Qaydaları"];
const B=[
[2,"0.040-dan artıq maillikdə maneə yeri necə çəpərlənir?","Hər iki tərəfdən 75 m-dən az olmayaraq və hər iki stansiyada platformanın baş tərəfində daşınan dayanma işarəsi qoyulmaqla","Yalnız yaxınlaşma tərəfindən 50 m məsafədə qırmızı bayraqla","Yalnız yol mənzili bağlandıqda 100 m məsafədə sarı fənərlə","Yalnız çıxış svetoforunun qarşısında avtostopla"],
[2,"«5» işarə nişanı nəyi bildirir?","5 vaqondan ibarət qatarın birinci vaqonunun dayanma yerini","5 km/saat sürət məhdudiyyətini","5 dəqiqəlik dayanma müddətini","5-ci blok-sahənin sərhəddini"],
[1,"ALİ göstəriciləri harada yerləşdirilir?","Elektrik hərəkət qatarının idarəetmə kabinasında","Platformanın sonunda divarda","Yalnız stansiya növbətçisinin pultunda","Dalan dirəyinin üzərində"],
[1,"ALİ-nin 40, 60, 70, 80 işarə göstəricilərinin mənası nədir?","Göstərilən sürətdən artıq olmayan sürətlə hərəkətə icazə verilir","Yalnız manevr rejiminə keçid tələb olunur","Təcili əyləcləmə tətbiq edilməlidir","Yalnız növbəti stansiyaya qədər dayanmadan keçidə icazə verilir"],
[1,"ALİ qurğusunun «0» və ya «TO» göstəricisi nəyi tələb edir?","Dayanmağı (yol tutulub/marşrut hazır deyil və ya SAT-ALİ nasaz/kodlanmır)","Sürəti 60 km/saata çatdırmağı","Yalnız səs siqnalı verərək keçməyi","Ehtiyat svetoforu söndürməyi"],
[1,"Avtobloklama svetoforları necə nişanlanır?","Rəqəmlərlə","«M» hərfi ilə","«MK» hərfi ilə","İki çarpaz tamasa ilə"],
[2,"Aşağıdakılardan hansılar daimi işarə nişanlarına aiddir?","«Hüdud» dirəkləri, «Hüdud» tamasaları, stansiyanın sərhəddi nişanları","Qırmızı bayraqlar və əl diskləri","Üçayaqlı üzərində fənərlər","Yalnız yanğın həyəcanı lövhələri"],
[1,"Avtobloklama svetoforunun hansı göstəricisi onun normal vəziyyətidir?","İcazə verici","Qırmızı işıq","Sönmüş vəziyyət","Sayrışan ağ-bəyaz"],
[1,"Avtobloklama svetoforu hansı svetofordur?","Avtomat təsirli svetofor","Müstəqil svetofor","Yalnız əl ilə idarə olunan svetofor","Ehtiyat svetofor"],
[3,"Birinci xəbərdarlıq işarəsi necə verilir?","Tuneldəki işçi işıqlarının 5 saniyə müddətində fasilə ilə iki dəfə söndürülüb-yandırılması ilə","Üç qısa fitlə","Qəza işıqlarının 1 dəqiqə yanıb-sönməsi ilə","Sirenaların fasiləsiz səsləndirilməsi ilə"],
[3,"Birinci xəbərdarlıq işarəsini kim verir?","Stansiya növbətçisi","Maşinist köməkçisi","Elektrik mexaniki","Yol ustası"],
[3,"Birinci xəbərdarlıq işarəsi nə zaman verilir?","Vaxt işarəsindən 10 dəqiqə sonra","İkinci xəbərdarlıqdan 15 dəqiqə sonra","Vaxt işarəsindən 2 dəqiqə əvvəl","Yalnız qəza zamanı"],
[3,"Birinci xəbərdarlıq işarəsinin tələbi nədir?","Bütün işlərin dayandırılması və adamların tuneldən çıxması","Təmas relsinə gərginlik vermək","Qatarın sürətini artırmaq","Manevrə başlamaq"],
[1,"Bir svetofor bir neçə təyinatı yerinə yetirə bilərmi?","Bəli (məsələn: giriş və manevr, keçid və çəpərləmə, çıxış və çəpərləmə)","Xeyr, heç vaxt","Yalnız depoda","Yalnız yerüstü xətlərdə"],
[3,"Bir uzun və iki qısa səs qrupu (── • •) ilə verilən işarənin mənası nədir?","Yanğın həyəcanı","Ümumi həyəcan","Məlumatlandırma","Dayanma"],
[3,"Bir uzun və üç qısa səs qrupu (── • • •) ilə verilən işarənin mənası nədir?","Ümumi həyəcan","Yanğın həyəcanı","Sayıqlıq işarəsi","Manevr icazəsi"],
[1,"Çəpərləmə svetoforları necə nişanlanır?","Düzgün istiqamətdə «M» + nömrə, düzgün olmayan istiqamətdə «MK» + nömrə","Yalnız rəqəmlərlə","«E» hərfi ilə","«S» hərfi ilə"],
[1,"Çəpərləmə svetoforlarının normal vəziyyəti hansıdır?","İşıqları sönmüş olur","Daimi yaşıl yanır","Sayrışan ağ-bəyaz yanır","İki sarı yanır"],
[1,"Normal vəziyyətdə sönmüş olan çəpərləmə svetoforunun mənası nədir?","İşarə mənası vermir","Dayan","20 km/saat məhdudiyyət","Yol bağlıdır"],
[1,"Çəpərləmə svetoforunun işarə işığının (bir qırmızı) tələbi nədir?","Dayan! İşarəni keçmək qadağandır","35 km/saat ilə yan yola keç","Sayıqlıq düyməsi ilə keç","Yalnız təsərrüfat qatarı keçə bilər"],
[1,"Çıxış svetoforu hansı svetofordur?","Qatarın stansiyadan mənzilə yola düşməsinə icazə verir və ya qadağan edir","Yalnız manevr hərəkətlərini tənzimləyir","Yalnız metal konstruksiyanı çəpərləyir","Yalnız depoya girişə icazə verir"],
[2,"Daimi işarələrə hansılar aiddir?","Svetoforlar və elektrik qatarının kabinasındakı ALİ göstəriciləri","Qırmızı bayraqlar və şüvüllər","Səs fitləri","Xəbərdarlıq lövhələri"],
[2,"Dalan dayaqları üzərində tirin sağında bərkidilmiş qırmızı işıqlı fənər nəyi göstərir?","Yolun sonunu","Yan yolun başlanğıcını","Gərginliyin kəsildiyini","Sürət məhdudiyyətinin bitdiyini"],
[2,"Dalan dayaqları üzərində tirin sağında bərkidilmiş qırmızı işıqlı fənərin tələbi nədir?","Dayanmağı tələb edir","20 km/saat-a qədər sürət","Manevrə davam","Məlumatlandırma fiti"],
[3,"Daşınan dayanma işarəsinə yaxınlaşanda maşinist hansı səs işarəsi verməlidir?","• • • (üç qısa səs qrupu) və təcili dayandırma tədbiri görməlidir","── (bir uzun fit)","── ── (iki uzun fit)","• ── (bir qısa, bir uzun)"],
[2,"«Dayan! Təmas relsi gərginlik altındadır» lövhələri harada qoyulur?","Hərəkət bitdikdən sonra platformanın baş tərəfində və gərginlik altında olan sahəyə keçid istiqamətində","Yalnız depo darvazasında","Yalnız tunelin ortasında","Yalnız bilet kassasının yanında"],
[4,"Depo yollarında (qanovalarında) gərginliyin olmasını necə təyin etmək olar?","Yol üzərində, qanovada və ayırıcının pultunda qırmızı işarə lampalarının yanması ilə","Səs siqnalı ilə","Yalnız vaqonun işıqları ilə","Relslərin rənginə görə"],
[1,"Dəvətedici işarə manevr zamanı qatara hara qədər hərəkət etməyə icazə verir?","Növbəti svetofora və ya texniki sərəncam aktındakı manevr marşrutunun sonuna qədər (max 20 km/saat)","Bütün xətt boyu məhdudiyyətsiz","Yalnız 5 metr irəli","Yalnız depoya qədər"],
[1,"Dəvətedici svetoforun icazəverici göstəricisi hansıdır?","Bir ağ-bəyaz sayrışan işıq","İki yaşıl işıq","Bir göy işıq","Qırmızı və sarı işıq"],
[1,"Dəvətedici işarə hansı sürətlə hərəkətə icazə verir?","20 km/saatdan çox olmayan sürətlə","40 km/saatdan çox olmayan sürətlə","60 km/saat sürətlə","35 km/saat sürətlə"],
[3,"«Diqqət, adamlar var» işarəsi necə verilir?","Yaxınlaşan qatar istiqamətində ağ şəffaf işıqlı əl fənərini tutmaqla","Qırmızı bayrağı yelləməklə","İki uzun fitlə","İşçi işıqlarını söndürməklə"],
[3,"«Diqqət, adamlar var» işarəsini kim verir?","Qrupun rəhbəri və ya müşahidəçisi","Stansiya növbətçisi","Qatar dispetçeri","Növbətçi çilingər"],
[3,"İşarəni verməzdən əvvəl qrup rəhbəri nəyə əmin olmalıdır?","Bütün üzvlərin hərəkət qatarının əndazəsindən kənarda olmasına","Təmas relsinin sönülü olmasına","Svetoforun yaşıl yanmasına","Rabitin kəsilməsinə"],
[3,"«Diqqət, adamlar var» işarəsini görən maşinist hansı səs işarəsi ilə cavab verir?","• ── (bir qısa, bir uzun sayıqlıq işarəsi)","• • • (üç qısa)","── ── (iki uzun)","Cavab vermir"],
[3,"Düzgün olmayan istiqamətdə hərəkət zamanı qatar hansı səs işarəsi verir?","── (bir uzun məlumatlandırma işarəsi)","• • (iki qısa)","── • • • (ümumi həyəcan)","── • • (yanğın həyəcanı)"],
[2,"Düzgün istiqamətdə hərəkət edən təsərrüfat qatarı məcburi dayandıqda necə çəpərlənir?","Arxa tərəfindən 50 m-dən az olmayan məsafədə","Hər iki tərəfdən 100 m məsafədə","Yalnız qabaqdan 20 m məsafədə","Çəpərlənmir"],
[2,"Düzgün olmayan istiqamətdə hərəkət edən təsərrüfat qatarı məcburi dayandıqda necə çəpərlənir?","Hər iki tərəfdən 50 m-dən az olmayan məsafədə","Yalnız arxadan 25 m məsafədə","Yalnız stansiya pultundan","Yalnız 75 m arxadan"],
[4,"Ehtiyat idarəetmə düyməsi ilə idarə olunan qatarın başı necə nişanlanır?","Aşağıda iki ağ şəffaf, yuxarıda iki qırmızı işıqla (projektor varsa ağ)","Yalnız bir yaşıl işıqla","Yalnız sönmüş faralarla","Yalnız sağ tərəfdə sarı işıqla"],
[1,"Ehtiyat svetoforun normal göstəricisi hansıdır?","Sönmüş olur, işarə göstəricisi olmur","Daimi qırmızı yanır","Daimi göy yanır","Sayrışan sarı yanır"],
[1,"Ehtiyat svetoforu harada quraşdırılır?","Əsas sol tərəfli svetoforla bir layda (sağ əyrilərdə əks tərəfdə, 2 maili zolaqla)","Yalnız tunel çıxışında","Yalnız depoda","Platformanın ortasında"],
[3,"Elektrik qatarı sürət məhdudiyyəti olan yerə yaxınlaşanda hansı səs işarəsi verməlidir?","• ── (bir qısa, bir uzun sayıqlıq işarəsi)","• • • (üç qısa)","── ── (iki uzun)","── • • (yanğın)"],
[3,"Fənərin qırmızı işığının tələbi nədir?","Dayan!","Sürəti artır","Yan yola keç","Sayıqlığı yoxla"],
[4,"Əks istiqamətdə hərəkət edən elektrik qatarının başı necə nişanlanır?","Solda qırmızı, sağda şəffaf ağ işıq (projektor varsa ağ)","İki yaşıl işıqla","Yalnız solda ağ işıqla","İki sarı işıqla"],
[4,"Təsərrüfat qatarının arxası istənilən istiqamətdə necə nişanlanır?","İki qırmızı işıqla","Bir ağ işıqla","Bir yaşıl işıqla","Nişanlanmır"],
[3,"Əks istiqamətdə qəbul edilən qatarın maşinisti hansı səs işarəsi verməlidir?","• ── (bir qısa, bir uzun sayıqlıq işarəsi)","── ── (iki uzun)","• • • (üç qısa)","── • • • (həyəcan)"],
[3,"Mərkəzində qara dairə olan ağ əl diskinin yuxarı qaldırılmasının mənası nədir?","«Qatar yola düşməyə hazırdır» / «Qapını bağla»","«Dayan, təcili əyləc»","«Təmas relsində gərginlik var»","«Manevrə geri qayıt»"],
[3,"Ağ işıqla işarə verən adamlara yaxınlaşarkən maşinist hansı səs işarəsi verir?","• ── (bir qısa, bir uzun sayıqlıq işarəsi)","• • • (üç qısa)","── (bir uzun)","── ── (iki uzun)"],
[1,"Giriş svetoforu hansı svetofordur?","Qatarın mənzildən stansiyaya daxil olmasına icazə verir və ya qadağan edir","Yalnız depodan çıxışı tənzimləyir","Yalnız yanğın zamanı yanır","Yalnız blok-sahəni ayırır"],
[2,"Görünən işarələrə hansılar daxildir?","Svetoforlar, ALİ göstəriciləri, lövhələr, fənərlər, əl diskləri, bayraqlar, göstəricilər və nişanlar","Yalnız fit və sirena","Yalnız radiorabitə","Yalnız manometrlər"],
[2,"Görünən işarələr nə ilə ifadə olunur?","Rəngi, forması, vəziyyəti, göstəricilərin sayı və hərflərlə","Yalnız səs tezliyi ilə","Yalnız temperatura ilə","Yalnız elektrik cərəyanı ilə"],
[2,"Gündüz işarələrinə hansılar aiddir?","Günün işıqlı vaxtı yerüstü və park yollarında lövhə, disk, bayraq və işarə göstəriciləri","Yalnız tunel fənərləri","Yalnız səs fitləri","Yalnız ALİ rəqəmləri"],
[2,"Gecə işarələrinə hansılar aiddir?","Tunellərdə və qaranlıqda əl/qatar fənərləri, şüvül/üçayaqlı fənərlər və rəngli göstəricilər","Yalnız sarı bayraqlar","Yalnız yol xəritələri","Yalnız məlumat lövhələri"],
[2,"Gecə-gündüz işarələrinə hansılar aiddir?","Svetofor işıqları, ALİ göstəriciləri, marşrut göstəriciləri və işıqlı nişanlar","Yalnız əl diskləri","Yalnız sirena səsləri","Yalnız müvəqqəti çəpərləmələr"],
[1,"Avtomat giriş və çıxış svetoforlarının işıqları söndürüldükdə qatarların qəbulu və yola salınması necə icra olunur?","ALİ-nin işarə göstəricisi ilə","Yalnız dayandırılaraq","Yalnız telefon əlaqəsi ilə","Manevr svetoforu söndürülərək"],
[4,"Gündüz vaxtı yerüstü yollarda yol arabacıqları necə nişanlanır?","Hər iki tərəfdən qırmızı rəngli düzbucaqlı lövhə və ya tam açılmış qırmızı bayraqla","Sarı fənərlə","Ağ bayraqla","Nişanlanmır"],
[4,"Günün işıqlı vaxtında park yollarında manevr edən təsərrüfat qatarının başı necə nişanlanır?","Nişanlanmır","İki qırmızı işıqla","Bir göy işıqla","Sarı bayraqla"],
[1,"Hansı halda elektrik qatarının hərəkəti zamanı avtomat təsirli svetoforların işıqları söndürülür?","SAT-ALİ-nin əsas işarəvermə vasitəsi olduğu xətlərdə","Yalnız depoya girişdə","Yalnız yağışlı havada","Sönmür"],
[2,"Hansı hallarda gündüz vaxtı yerüstü sahələrdə gecə işarələri tətbiq olunur?","Duman, çən və əlverişsiz havada görünmə 200 m-dən az olduqda","Hər gün saat 12:00-dan sonra","Yalnız yay aylarında","Görünmə 500 m olduqda"],
[1,"Marşrut göstəriciləri hansı hallarda tətbiq edilir?","Qatarın qəbul olunduğu yolu və ya hərəkət istiqamətini göstərmək lazım olduqda","Yalnız gərginlik kəsildikdə","Yalnız tunel təmizlənərkən","Yalnız ehtiyat qatar üçün"],
[1,"Hansı svetoforlar çəpərləmə svetoforu adlanır?","Metal konstruksiyanı çəpərləyən müstəqil svetoforlar","Avtobloklama svetoforları","Təkraredici svetoforlar","Manevr svetoforları"],
[1,"Ehtiyat svetoforu hansı xüsusiyyətə malikdir?","Normalda sönmüş olur, əsas svetofor sönəndə qoşulur, 2 maili zolaqla nişanlanır","Həmişə qırmızı yanır","Yalnız 1 maili zolaqla nişanlanır","Yalnız manevr üçün işləyir"],
[1,"Hansı svetofor keçid svetoforu adlanır?","Qatarın bir blok-sahədən digər blok-sahəyə keçməsinə icazə verən və ya qadağan edən","Yalnız depoya giriş svetoforu","Yalnız platforma işığı","Yalnız çəpərləmə svetoforu"],
[1,"Hansı svetofor manevr svetoforu adlanır?","Manevr hərəkətinə icazə verən və ya qadağan edən svetofor","Yalnız mənzilə yola salan svetofor","Yalnız ehtiyat svetofor","Yalnız təkraredici svetofor"],
[1,"Təkraredici svetofor nədir və necə nişanlanır?","Əsas svetoforun görünməsi məhdud olanda sol tərəfdə qoyulur, 1 maili zolaqlı lövhəciklə nişanlanır","2 maili zolaqla nişanlanır","Yalnız sağ tərəfdə qoyulur","Yalnız qırmızı işıq verir"],
[3,"«Hava həyəcanı» işarəsi necə verilir?","Sirena ilə (uzun-uzadı) və ya 2-3 dəqiqə fasiləsiz qısa səslərlə","İki qısa fitlə","Bir uzun fitlə","Əl diski ilə"],
[2,"Hər iki tərəfi qırmızı rəngli düzbucaqlı lövhələr hansı işarələrə aiddir?","Daşınan işarələrə","Daimi işarələrə","Səs işarələrinə","ALİ işarələrinə"],
[3,"HSM və ya HSQY tərəfindən təsərrüfat qatarlarının hərəkəti ilə bağlı əl işarələri nə ilə verilir?","Əl fənəri ilə","Telefonla","Sirena ilə","Rels dövrəsi ilə"],
[4,"Hüdud tamasası harada quraşdırılır?","Tunellərdə iki birləşən yolun oxları arasında müəyyən edilmiş məsafədə","Platformanın ortasında","Depo darvazasında","Svetoforun arxasında"],
[2,"Xəbərdarlıq olduqda qatar təhlükəli yerdə hansı sürətlə hərəkət etməlidir?","Xəbərdarlıqda göstərilən azaldılmış sürətlə","Maksimal sürətlə","5 km/saat ilə","35 km/saat ilə"],
[2,"Xəbərdarlıq olmadıqda qatar təhlükəli yerdə hansı sürətlə hərəkət etməlidir?","20 km/saatdan çox olmayan sürətlə","50 km/saatdan çox olmayan sürətlə","60 km/saat sürətlə","3 km/saat sürətlə"],
[4,"İşarə nəyə xidmət edir?","Hərəkət təhlükəsizliyinin təmin olunmasına, hərəkətin və manevr işinin dəqiq təşkilinə","Yalnız sərnişin məlumatlandırılmasına","Yalnız enerji qənaətinə","Yalnız reklam məqsədinə"],
[1,"İdarə olunma üsuluna görə svetoforların növləri hansılardır?","Avtomat təsirli, yarımavtomat təsirli və müstəqil (çəpərləmə)","Yalnız elektrik və mexaniki","Yalnız qülləli və cırtdan","Yalnız giriş və çıxış"],
[3,"İkinci xəbərdarlıq işarəsi necə verilir?","İşçi işıqlarının 5 saniyə fasilə ilə üç dəfə söndürülüb-yandırılması ilə","İki dəfə söndürülüb-yandırılması ilə","Bir dəfə söndürülüb-yandırılması ilə","1 dəqiqə fasiləsiz yanıb-sönməsi ilə"],
[3,"İkinci xəbərdarlıq işarəsini kim verir?","Stansiya növbətçisi","Maşinist","Elektrik mexaniki","Dəmiryolçu"],
[3,"İkinci xəbərdarlıq işarəsi nə zaman verilir?","Birinci xəbərdarlıq işarəsindən 15 dəqiqə sonra","Vaxt işarəsindən 5 dəqiqə sonra","1 saat sonra","Dərhal"],
[3,"İkinci xəbərdarlıq işarəsi nəyi bildirir?","Bundan sonra təmas relsi gərginlik altında hesab olunur","İşlərin başlandığını","Qatarın ləğv edildiyini","Yolun bağlandığını"],
[2,"İstifadə vaxtına görə görünən işarələr hansılardır?","Gündüz, gecə və gecə-gündüz işarələri","Daimi və müvəqqəti","Əl və səs","İşıqlı və sönük"],
[4,"İşarəvermə üzrə təlimat kimin icazəsi ilə dəyişdirilə bilər?","Yalnız metropoliten QSC-nin sədrinin icazəsi ilə","Stansiya növbətçisinin qərarı ilə","Maşinistin təklifi ilə","Depo rəisinin əmri ilə"],
[3,"İşçi işıqları nasaz olduqda gərginlik barədə işarələr necə verilir?","Qəza işıqları vasitəsilə","Fitlə","Bayraqla","Verilmir"],
[1,"İşləməyən svetoforun normal vəziyyəti hansıdır?","Söndürülmüş vəziyyəti","Qırmızı işıq","Yaşıl işıq","Göy işıq"],
[1,"İşləməyən svetoforlar necə nişanlanır?","İki çarpaz tamasa ilə","Bir maili zolaqla","Rəqəmlə","«M» hərfi ilə"],
[1,"İşıqlanan şaquli ox şəkilli marşrut göstəricisinin mənası nədir?","Marşrut baş yol üzrə hərəkət üçün hazırlanmışdır","Marşrut yan yol üzrə hazırlanmışdır","Yol bağlıdır","Manevr qadağandır"],
[1,"İşıqlanan üfüqi ox şəkilli marşrut göstəricisinin mənası nədir?","Marşrut yan yol üzrə hərəkət üçün hazırlanmışdır","Marşrut baş yol üzrə hazırlanmışdır","Dayanma tələb olunur","Gərginlik yoxdur"],
[1,"Konstruksiyasına görə svetoforların hansı növləri var?","Qülləli, cırtdan, kronşteyn və körpücüklərdə quraşdırılan svetoforlar","Yalnız qülləli və ehtiyat","Yalnız cırtdan və manevr","Yalnız tunel və depo"],
[2,"Kvadrat formalı, bir tərəfi sarı, digər tərəfi yaşıl lövhələr hansı işarələrə aiddir?","Daşınan işarələrə","Daimi işarələrə","ALİ işarələrinə","Səs işarələrinə"],
[3,"Qatara «qapıları bağla» işarəsi necə verilir?","Mərkəzində qara dairə olan ağ əl diskini baş üzərində şaquli qaldırmaqla","Qırmızı bayrağı dairəvi hərəkət etdirməklə","İki uzun fitlə","Sarı fənəri aşağıda yelləməklə"],
[3,"Qatara «qapıları aç» işarəsi necə verilir?","Əl diskinin qırmızı tərəfi maşinistə çevrilmiş halda əlləri baş üzərində çarpaz hərəkət etdirməklə","Ağ diski şaquli saxlamaqla","Bir uzun fitlə","Göy işıqla"],
[3,"Qatara «qatar yola düşməyə hazırdır» işarəsi necə verilir?","Mərkəzində qara dairə olan ağ əl diskini baş üzərində şaquli qaldırmaqla","Üç qısa fitlə","Qırmızı lövhə göstərməklə","Ayaqlar qarşısında fənərlə"],
[3,"Qatara «stansiyanı dayanmadan keç» işarəsi necə verilir?","Mərkəzində qara dairə olan ağ əl diskini baş üzərində sağa-sola hərəkət etdirməklə","Qırmızı diski dairəvi fırlatmaqla","İki qısa fitlə","İşçi işıqlarını söndürməklə"],
[4,"Qatarların hərəkətinə və manevr işinə aid işarələr sistemini hansı sənəd müəyyənləşdirir?","İşarəvermə üzrə təlimat","Əmək məcəlləsi","Yanğın jurnalı","Cədvəl qrafiki"],
[4,"İşarə cihazlarını hansı sənəd müəyyənləşdirir?","İşarəvermə üzrə təlimat","Texniki pasport","İstehsalat planı","Kadr əmri"],
[3,"Keçid svetoforunun başa düşülməyən işarəsini keçərkən maşinist hansı səs işarəsi verir?","• ── (bir qısa, bir uzun sayıqlıq işarəsi)","── • • • (ümumi həyəcan)","• • (iki qısa)","── ── (iki uzun)"],
[3,"Əyləc effekti itdikdə və maneəyə çıxma təhlükəsi yarandıqda hansı səs işarəsi verilir?","── • • • (bir uzun, üç qısa ümumi həyəcan)","• ── (sayıqlıq)","── (məlumatlandırma)","• • (telefon çağırışı)"],
[1,"Əsas işarəvermə vasitəsi SAT-ALİ olan xətlərdə avtotəsirli svetoforlar nə edir?","İşarə işıqları söndürülür","Daimi yaşıl yanır","Daimi qırmızı yanır","Sayrışan ağ yanır"],
[1,"Qarşıdakı rels dövrəsində qatar olduqda ALİ hansı işarəni verir?","«0» — Dayan! Dayanmaq tələb olunur","«80» — Maksimal sürət","«60» — Azaldılmış sürət","Yaşıl ox"],
[3,"Qəza məlumatlandırma işarəsi nə əsasla verilir?","Qatar dispetçerinin göstərişi əsasında","Maşinistin öz təşəbbüsü ilə","Sərnişin siqnalı ilə","Plan üzrə"],
[3,"Qəza məlumatlandırma işarəsini kim verir?","Stansiya növbətçisi","Elektrik mexaniki","Yol fəhləsi","Təhlükəsizlik müfəttişi"],
[3,"Qəza xəbərdarlıq işarəsi nəyə xidmət edir?","Gecə vaxtı tuneldə olan müəyyən kateqoriyalı işçilərin çağırılmasına","Qatarın sürətini ölçməyə","Qapıları açmağa","Ventilyasiyanı söndürməyə"],
[3,"Qəza məlumatlandırma işarəsi necə verilir?","İşçi işıqlarının 1 dəqiqə müddətində söndürülüb-yandırılması ilə","Üç qısa fitlə","Qırmızı bayraqla","İki uzun fitlə"],
[2,"Qırmızı rəngli düzbucaqlı lövhənin tələbi nədir?","Dayan! İşarəni keçmək qadağandır","20 km/saat ilə keç","Sayıqlıqla keç","Yalnız manevr et"],
[2,"Qırmızı rəngli açıq işarə bayrağının tələbi nədir?","Gündüz yerüstü yollarda «Dayan!» işarəsi","Gərginlik yoxdur","Yola düşməyə hazırdır","Sürəti artır"],
[3,"Manevr edən tərkib verilən işarədən əks istiqamətdə hərəkət etsin səs işarəsi necədir?","── ── (iki uzun səs qrupu)","── (bir uzun)","• • • (üç qısa)","• ── (bir qısa, bir uzun)"],
[3,"Manevr edən tərkib verilən işarəyə tərəf hərəkət etsin səs işarəsi necədir?","── (bir uzun səs işarəsi)","── ── (iki uzun)","• • (iki qısa)","── • • • (həyəcan)"],
[3,"Manevr edən tərkib işarəyə tərəf hərəkət etsin əl işarəsi necə verilir?","Sarı bayrağı/diski və ya ağ fənəri baş üzərində sağa-sola hərəkət etdirməklə","Fənəri ayaqlar qarşısında yelləməklə","Qırmızı bayrağı dairəvi fırlatmaqla","Əlləri şaquli yuxarı tutmaqla"],
[3,"Manevr edən tərkib işarədən əks istiqamətə hərəkət etsin əl işarəsi necə verilir?","Sarı bayrağı/diski və ya ağ fənəri ayaqlar qarşısında sağa-sola hərəkət etdirməklə","Baş üzərində yelləməklə","Qırmızı disklə","İki əllə yuxarı"],
[3,"Əks istiqamətə manevr işarəsinin anlaşıldığını maşinist necə təsdiq edir?","── ── (iki uzun səs işarəsi ilə)","• (bir qısa)","── • • (yanğın)","Fit vermir"],
[1,"Manevr svetoforu hansı svetofordur?","Manevr hərəkətinə icazə verir və ya qadağan edir","Yalnız keçidə icazə verir","Yalnız gərginliyi göstərir","Yalnız ehtiyat işığıdır"],
[1,"Manevr svetoforunun icazəverici göstəricisi hansıdır?","Bir ağ-bəyaz işıq (baş yollar istiqamətində iki ağ-bəyaz işıq)","Bir qırmızı işıq","İki yaşıl işıq","Bir göy işıq"],
[1,"Marşrut göstəriciləri nə zaman işə qoşulmalıdır?","Qəbul olunan yolu və ya hərəkət istiqamətini göstərmək lazım olduqda","Yalnız gecələr","Yalnız sınaq vaxtı","Həmişə sönülü qalır"],
[1,"Marşrut göstəriciləri harada quraşdırılır?","Tunellərdə başlıqda/yanında, yerüstü yollarda əsas başlığın altında","Platformanın sonunda","Kabinada","Depo damında"],
[1,"Marşrut hazır olmadıqda ALİ hansı işarəni verir?","«0» — Dayan! Dayanmaq tələb olunur","«70»","«40»","«TO»"],
[3,"Maşinist stansiya növbətçisini tunel telefonuna hansı səs işarəsi ilə çağırır?","• • (iki qısa fitlə)","── ── (iki uzun)","• • • (üç qısa)","── • • • (həyəcan)"],
[2,"Material boşaltmaq üçün dayanmış təsərrüfat qatarını çəpərləmək lazımdırmı?","Bəli, dayanma 5 dəqiqədən artıq olarsa","Xeyr, heç vaxt","Yalnız 1 saatdan sonra","Yalnız tuneldə"],
[4,"Mənzil yolunda məcbur dayandıqda təsərrüfat qatarını kim çəpərləyir?","Maşinist köməkçisi","Stansiya növbətçisi","Dispetçer","Sərnişin"],
[2,"Mənzil yolunda hər hansı maneə hansı işarə ilə çəpərlənməlidir?","Daşınan dayanmağı tələb edən işarələrlə","Sarı bayraqla","Məlumat lövhəsi ilə","Çəpərlənmir"],
[2,"Mənzil yolunda icra olunan iş yerləri necə çəpərlənməlidir?","Dayandırma tələb olunursa, dayanmağı tələb edən maneələr kimi","Yalnız şifahi xəbərdarlıqla","Yalnız yaşıl fənərlə","Yalnız stansiya tərəfdən"],
[1,"Müstəqil svetofor hansıdır?","Metal konstruksiyanın qarşısında quraşdırılan çəpərləmə svetoforu","Avtobloklama svetoforu","Ehtiyat svetoforu","Manevr svetoforu"],
[1,"Ox şəkilli marşrut göstəriciləri nə zaman işıqlanmalıdır?","Yalnız dəvət edici işarə açıq olduğu zaman","Həmişə","Yalnız gərginlik kəsildikdə","Heç vaxt"],
[2,"Sarı/yaşıl fənərlər təhlükəli yerin sərhədlərindən nəyə görə 100 m məsafədə quraşdırılır?","5 vaqonlu qatarın təqribi uzunluğuna görə (tam keçidi göstərmək üçün)","Səs eşidilsin deyə","Kabel uzunluğuna görə","Svetofor standartına görə"],
[2,"Sarı rəngli kvadrat lövhə harada quraşdırılır?","Gündüz yerüstü yollarda sürət məhdudiyyəti olan yerlərdə","Tunelin ortasında","Depo girişində","Platformada"],
[2,"Sarı işıqlı fənər harada quraşdırılır?","Gecə və ya tuneldə","Yalnız stansiya kassasında","Yalnız park yolunun sonunda","Quraşdırılmır"],
[2,"«S» işarə nişanı harada quraşdırılır?","Əyri sahənin, yolayırıcı qurğunun və tunelə giriş yerinin qarşısında","Platformanın sonunda","Yalnız depoda","Svetoforun arxasında"],
[3,"Dayanmadan keçən qatarı dayandırmaq üçün hansı işarə verilir?","Dayan! — Əl diskinin qırmızı tərəfi ilə dairə boyunca hərəkət etdirməklə","Sarı bayraqla","Bir uzun fitlə","Ağ fənərlə"],
[3,"«Stansiyanı dayanmadan keç» işarəsinə maşinist hansı səs işarəsi ilə cavab verir?","── (bir uzun məlumatlandırma fiti)","• • • (üç qısa)","── ── (iki uzun)","• ── (sayıqlıq)"],
[2,"Stansiyanın sərhəddi nişanı harada quraşdırılır?","Stansiyanın birləşdirici qolları və ya mənzillə sərhəddində","Platformanın ortasında","Depo içində","Kabinada"],
[2,"Sürət məhdudiyyəti işarəsi təhlükəli yerdən hansı məsafədə quraşdırılır?","100 m məsafədə (5 vaqonlu qatar üçün, vaqon sayına görə dəyişir)","10 m məsafədə","500 m məsafədə","5 m məsafədə"],
[1,"Svetofor bir göy işıq verərkən ALİ «TO» olduqda qatar necə hərəkət etməlidir?","Dayandıqdan sonra icazəverici göstərici görünənə qədər sayıqlıq düyməsi ilə max 20 km/saat","Dayanmadan 60 km/saat ilə","Yalnız geri hərəkətlə","35 km/saat ilə"],
[1,"Svetoforlarda hansı işarə işıqları tətbiq olunur?","Normal yanan/yanmayan, sayrışan/sayrışmayan işıqlar","Yalnız yaşıl və qırmızı","Yalnız sarı","Yalnız flüoresan"],
[1,"Svetoforun bir ağ-bəyaz işığının mənası nədir?","Manevr etməyə icazə verilir","Dayan","Maksimal sürətlə keç","Gərginlik kəsilib"],
[1,"Sayrışan bir ağ-bəyaz işığın («Dəvətedici») mənası nədir?","Qadağanedici svetoforu keçməklə ALİ icazəsinə qədər max 20 km/saat hərəkətə icazə","60 km/saat hərəkətə icazə","Təcili dayandırma","Yan yola 35 km/saat"],
[3,"Səs işarələri hansılardır?","Qatar/lokomotiv fitləri, əl fitləri, sirena və zənglər","Yalnız bayraqlar","Yalnız svetoforlar","Yalnız lövhələr"],
[3,"Səs işarələri nə ilə ifadə olunur?","Müxtəlif saylı və davamiyyətli səslərin birləşməsi ilə (gündüz/gecə eynidir)","Rənglərlə","Rəqəmlərlə","Yalnız gecə mənası var"],
[1,"Svetoforun bir göy işığının mənası nədir?","Kabinadakı ALİ göstəricisinin işarələri üzrə hərəkətə icazə","Dayan","Manevr qadağandır","Yan yola 20 km/saat"],
[1,"Svetoforun bir yaşıl işığı nəyi tələb edir?","Təyin olunmuş sürətlə hərəkətə icazə","Dayanmağı","20 km/saat məhdudiyyəti","Ehtiyat rejimini"],
[1,"Eyni zamanda yanan bir qırmızı və bir yaşıl işığın mənası nədir?","Max 60 km/saat; sarı göstəricili növbəti svetoforu 35 (yerüstü 25) km/saat ilə keçməyə icazə","Dayan","Max 10 km/saat","Yalnız depoya giriş"],
[1,"Svetoforun iki sarı işığı nəyi tələb edir?","Max 35 km/saat sürətlə yolayırıcı üzrə yan yola hərəkət","Dayan","Max 5 km/saat","Əks istiqamətdə hərəkət"],
[2,"Şüvülə bərkidilmiş qırmızı fənər hansı işarələrə aiddir?","Daşınan işarələrə","Daimi işarələrə","Səs işarələrinə","ALİ işarələrinə"],
[2,"Şüvül/üçayaqlı üzərində qırmızı fənər tuneldə hansı hündürlükdə qurulur?","Rels başlığından 1,5 m hündürlükdə","2,0 m hündürlükdə","0,5 m hündürlükdə","3,0 m hündürlükdə"],
[2,"Yerüstü və park yollarında qırmızı fənər hansı hündürlükdə qurulur?","2 m hündürlükdə","1,5 m hündürlükdə","1,0 m hündürlükdə","0,8 m hündürlükdə"],
[2,"«Təhlükə» işarə nişanının altındakı rəqəm nəyi bildirir?","Təhlükəli ərazinin uzunluğunu","Sürət həddini","Vaqon sayını","Stansiya nömrəsini"],
[2,"«Təhlükə» işarə nişanı harada quraşdırılır?","Sağ tərəfdə sıxılmış əndazəli tunellərdə və adamların olması təhlükəli yerlərdə","Platformanın girişində","Depo darvazasında","Yalnız sol tərəfdə"],
[2,"«Telefon» işarə nişanının təyinatı nədir?","Yaxınlıqdakı telefon rabitəsinin yerini göstərmək","Sürəti azaltmaq","Gərginliyi kəsmək","Dayanma yerini göstərmək"],
[1,"«Təhlükə işarəsi»nin (Tİ) göstəricisi necə olur?","Daimi yanan bir qırmızı işıq","Sayrışan ağ","İki sarı","Sönmüş"],
[1,"«Təhlükə işarəsi» necə nişanlanır?","Altında «Tİ» yazılmış lövhəciklə","«M» hərfi ilə","Rəqəmlə","Çarpaz tamasa ilə"],
[1,"«Təhlükə işarəsi» nəyi tələb edir?","Dayan! İşarəni keçmək qadağandır","20 km/saat ilə keç","Manevrə davam","Sayıqlıq fiti"],
[1,"«Təhlükə işarəsi» harada quraşdırılır?","Düzgün olmayan istiqamətdə baş yola verilmiş marşrutun sonunu göstərmək üçün","Yalnız depoda","Platformanın ortasında","Mənzilin ortasında"],
[1,"Təkraredici svetofor harada quraşdırılır?","Əsas svetoforun görünməsi məhdud olanda yolun solunda","Yalnız sağ tərəfdə","Depoda","Tunel çıxışında"],
[1,"Təkraredici svetofor necə nişanlanır?","Bir maili zolaqlı lövhəcik və təkrarladığı svetoforun şərti işarələri ilə","İki maili zolaqla","Çarpaz tamasa ilə","«MK» ilə"],
[1,"Təkraredici svetofor hansı işarəni verir?","Əsas svetoforun bütün göstəricilərini təkrar edir","Yalnız qırmızı","Yalnız ağ-bəyaz","Heç bir göstərici vermir"],
[3,"Təmas relsindən gərginliyin çıxarılması stansiya işçilərinə necə bildirilir?","Əl fitinin iki uzun səsi və ya ucadandanışan şəbəkəsi ilə","Üç qısa fitlə","Qırmızı bayraqla","İşçi işıqlarını söndürməklə"],
[3,"Təmas relsindən gərginliyin çıxarılması zərurəti yaranarsa hansı səs işarəsi verilir?","── • • • (bir uzun, üç qısa ümumi həyəcan)","• • (iki qısa)","── (bir uzun)","• ── (sayıqlıq)"],
[2,"Təmas relsində gərginlik olması barədə xəbərdarlıq lövhələri hansı işarələrə aiddir?","Daşınan işarələrə","Daimi işarələrə","Səs işarələrinə","İşıqlı göstəricilərə"],
[4,"Təsərrüfat qatarını kim çəpərləməlidir?","Maşinist köməkçisi","Stansiya növbətçisi","Elektrik mexaniki","Növbətçi polis"],
[3,"Tuneldə adamlar olanda «S» nişanına yaxınlaşarkən maşinist hansı səs işarəsi verir?","── (bir uzun məlumatlandırma fiti)","• • • (üç qısa)","── ── (iki uzun)","── • • (yanğın)"],
[2,"Tuneldə dayanmağı tələb edən daşınan işarə hansı hündürlükdə qurulur?","Rels başlığından 1,5 m hündürlükdə","2,0 m hündürlükdə","1,0 m hündürlükdə","2,5 m hündürlükdə"],
[2,"Tunellərdə hansı işarələrdən istifadə olunur?","Gecə və gecə-gündüz işarələrindən","Yalnız gündüz işarələrindən","Yalnız bayraqlardan","Yalnız səs siqnallarından"],
[4,"Tuneldə yol arabacıqları yolda olarkən necə nişanlanır?","Qabaq və arxadan görünən, rels başlığından 1,8 m hündürlükdə qırmızı fənərlə","Sarı bayraqla","Ağ fənərlə","Nişanlanmır"],
[1,"Təyinatına görə svetoforların növləri hansılardır?","Giriş, çıxış, keçid, manevr, təkraredici, ehtiyat və çəpərləmə","Qülləli və cırtdan","Avtomat və yarımavtomat","Daimi və müvəqqəti"],
[3,"Üç qısa fit (• • •) nəyi tələb edir?","Dayan! Dayanmaq tələb olunur","Sürəti artır","Yan yola keç","Manevrə başla"],
[2,"Üfüqi qara zolaqlı ağ dairənin mənası nədir?","Yol çəpərlənib","Gərginlik yoxdur","Sürət 60 km/saat","Depoya giriş"],
[3,"Ümumi həyəcan işarəsini kim verə bilər?","Lazım gəldikdə metropolitenin hər bir işçisi","Yalnız stansiya növbətçisi","Yalnız dispetçer","Yalnız maşinist"],
[3,"Ümumi həyəcan işarəsi necə verilir?","── • • • (bir uzun, üç qısa səs qrupu)","── • • (bir uzun, iki qısa)","• • • (üç qısa)","── ── (iki uzun)"],
[3,"Ümumi həyəcan işarəsi hansı hallarda verilir?","Maneə/nasazlıq, gərginliyin kəsilməsi zərurəti, toqquşma/kömək və ya əyləc itkisi zamanı","Yalnız növbə dəyişəndə","Yalnız sınaq zamanı","Yalnız stansiyaya girişdə"],
[3,"Vaxt işarəsini kim verir?","Stansiya növbətçisi","Maşinist köməkçisi","Yol ustası","Sərnişin"],
[3,"Vaxt işarəsi necə verilir?","İşçi işıqlarının 5 saniyə müddətində bir dəfə söndürülüb-yandırılması ilə","İki dəfə söndürülüb-yandırılması ilə","Üç dəfə söndürülüb-yandırılması ilə","Fitlə"],
[3,"Vaxt işarəsi nə zaman verilir?","Birinci xəbərdarlıq işarəsindən 10 dəqiqə qabaq","Birinci xəbərdarlıqdan 10 dəqiqə sonra","İkinci xəbərdarlıqdan sonra","Gecə yarısı"],
[3,"Vaxt işarəsinin tələbi nədir?","İşlərin başa çatdırılmasını tələb edir","Gərginlik verməyi","Qatarı dayandırmağı","Tuneli boşaltmağı"],
[3,"Yanğın həyəcan işarəsi necə verilir?","── • • (bir uzun, iki qısa səs qrupu)","── • • • (bir uzun, üç qısa)","• • (iki qısa)","── (bir uzun)"],
[3,"Yanğın həyəcan işarəsi nə zaman verilir?","Yanğın baş verdikdə","Sürət məhdudiyyətində","Manevr zamanı","Gecə növbəsində"],
[3,"Yanğın həyəcanı işarəsini kim verə bilər?","Lazım gəldikdə metropolitenin hər bir işçisi","Yalnız yanğınsöndürən","Yalnız dispetçer","Yalnız stansiya rəisi"],
[2,"Yaşıl rəngli kvadrat lövhə və ya fənərin yaşıl işığı nəyi bildirir?","Qatar tam tərkibdə təhlükəli yerdən keçmişdir, sürəti artırmaq olar","Dayan","20 km/saat məhdudiyyət","Təmas relsində gərginlik var"],
[2,"Yaşıl rəngli kvadrat lövhə və ya fənərin yaşıl işığı harada quraşdırılır?","Təhlükəli ərazinin sərhədlərindən 100 m məsafədə","10 m məsafədə","50 m məsafədə","Platformanın əvvəlində"],
[2,"Yaşıl işıqlı fənərlər təhlükəli yerin sərhədlərindən nəyə görə 100 m məsafədə quraşdırılır?","Beş vaqondan ibarət qatarın uzunluğuna görə","Kabel qənaətinə görə","Svetofor aralığına görə","Tunel əyriliyinə görə"]
];
const Q=B.map(r=>({k:K[r[0]-1],s:r[1],v:r.slice(2),d:0}));
const low=s=>s.toLocaleLowerCase("az");
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let g=null,timer=null,cat="",sec=30,snd=load("snd",true),best=load("best",0),wrong=load("wrong",[]),ac;
const RANKS=["HSPN","HSM","HSMM","HSRM","HS","H"];
let total=load("total",0); // bütün oyunlardakı düzgün cavabların sayı
const rank=()=>RANKS[Math.min(RANKS.length-1,total/10|0)];
function audio(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=ac||new C();if(ac.state!="running")ac.resume().catch(()=>{});return ac}
function beep(...notes){if(!snd)return;try{const x=audio();if(!x)return;notes.forEach((f,i)=>{const o=x.createOscillator(),v=x.createGain(),t=x.currentTime+.05+i*.18;o.type="triangle";o.frequency.value=f;v.gain.setValueAtTime(.7,t);v.gain.exponentialRampToValueAtTime(.001,t+.17);o.connect(v);v.connect(x.destination);o.start(t);o.stop(t+.18)})}catch(e){}}
document.addEventListener("pointerdown",()=>{if(snd)try{audio()}catch(e){}});
const pool=()=>{const f=low($("find").value.trim());return Q.map((q,i)=>i).filter(i=>(!cat||Q[i].k==cat)&&(!f||low(Q[i].s+" "+Q[i].v[0]).includes(f)))};
function start(ids){if(!ids.length)return;g={ids:mix(ids),i:0,score:0,lives:3,combo:0,half:true,time:true,friend:true,over:false};next()}
function next(){const q=Q[g.ids[g.i]];g.opts=mix(q.v.map((v,j)=>j));g.pick=null;g.tip=null;g.left=sec;clearInterval(timer);
 if(sec)timer=setInterval(()=>{g.left--;const t=$("time");if(t)t.textContent="⏱ "+g.left;if(g.left<=0)answer(-1)},1000);render()}
function answer(j){const id=g.ids[g.i];
 clearInterval(timer);g.pick=j;
 if(j==0){total++;save("total",total);g.combo++;g.score+=10+Math.min(g.combo-1,4)*5;wrong=wrong.filter(x=>x!=id);beep(660,990);if(g.score>best){best=g.score;save("best",best)}}
 else{g.combo=0;g.lives--;if(!wrong.includes(id))wrong.push(id);beep(220,160)}
 save("wrong",wrong);render()}
function menu(){
 const c=el("div","card"),top=el("div","stat",null,c);el("h2","","Viktorina rejimini seçin",top);
 btn("",snd?"🔊 Səs: ON":"🔇 Səs: OFF",()=>{snd=!snd;save("snd",snd);beep(660,880,1100);render()},top);
 el("p","soft","3 can (♥), kombo bonusu, 3 kömək və səs effektləri",c);
 const two=el("div","two",null,c),a=el("div","box",null,two),b=el("div","box",null,two);
 el("div","soft","Rekord (Best Score)",a);el("div","big",best+" xal",a);el("div","soft","Cari Rütbə",b);el("div","rank",rank(),b);if(total<50)el("div","soft",`${RANKS[(total/10|0)+1]}: ${10-total%10} düzgün cavab qalıb`,b);
 el("p","cap","KATEQORİYA",c);
 const s=el("select","",null,c);
 ["",...K].forEach(k=>{const o=el("option","",k||`Bütün suallar (1–${Q.length})`,s);o.value=k});
 s.value=cat;s.onchange=()=>{cat=s.value;render()};
 el("p","cap","SUAL TAYMERİ",c);
 const t=el("div","four",null,c);
 [20,30,45,0].forEach(n=>btn(n==sec?"sel":"",n?n+" san":"Limitsiz",()=>{sec=n;render()},t));
 const p=pool(),w=p.filter(i=>wrong.includes(i));
 const mode=(name,text,ids,go)=>{const m=btn("mode","",()=>start(go()),c);el("strong","",name,m);el("span","soft",text,m);m.disabled=!ids.length};
 mode("Təsadüfi 50 sual","Seçilmiş kateqoriyadan qarışıq 50 test sualı",p,()=>mix(p).slice(0,50));
 mode(`Bütün suallar (${p.length})`,"Seçilmiş kateqoriyanın tam sınağı",p,()=>p);
 mode(`Səhv etdiklərim (${w.length})`,"Yalnız əvvəl səhv cavab verdiyiniz sualları təkrarlayın",w,()=>w);
}
function game(){
 const c=el("div","card");
 if(g.over){el("h2","",g.lives?"Sınaq bitdi":"Canlarınız bitdi",c);el("p","",`Xalınız: ${g.score}. Rekord: ${best}`,c);btn("main","Rejim seçiminə qayıt",()=>{g=null;render()},c);return}
 const q=Q[g.ids[g.i]],st=el("div","stat",null,c),done=g.pick!=null;
 el("span","",`${g.i+1}/${g.ids.length}`,st);el("span","",`Xal: ${g.score}`,st);
 const tm=el("span","",sec?"⏱ "+g.left:"",st);tm.id="time";
 el("span","","♥".repeat(g.lives)+"♡".repeat(3-g.lives),st);
 el("p","soft","Rütbə: "+rank(),c);
 if(g.combo>1)el("p","rank",`Kombo ×${g.combo}`,c);
 el("h3","",q.s,c);
 g.opts.forEach(j=>{const b=btn("opt"+(done&&j==0?" ok":done&&j==g.pick?" bad":""),q.v[j],()=>answer(j),c);b.disabled=done});
 if(!done){const hs=el("div","two",null,c);hs.style.gridTemplateColumns="1fr 1fr 1fr";const help=(text,on,fn)=>{btn("",text,fn,hs).disabled=!on};
  help("50/50",g.half&&g.opts.length>2,()=>{g.half=false;g.opts=mix([0,mix(g.opts.filter(j=>j))[0]]);render()});
  help("+30 san",g.time&&sec,()=>{g.time=false;g.left+=30;render()});
  help("Dostun seçimi",g.friend,()=>{g.friend=false;const bad=g.opts.filter(j=>j);g.tip=Math.random()<.8?0:mix(bad)[0];render()});
  if(g.tip!=null)el("p","rank","Dostunuz deyir: "+q.v[g.tip],c);}
 else{if(g.pick==-1)el("p","","Vaxt bitdi.",c);btn("main",g.lives&&g.i+1<g.ids.length?"Növbəti sual":"Nəticəyə bax",()=>{if(!g.lives||g.i+1>=g.ids.length){g.over=true;render()}else{g.i++;next()}},c)}
 btn("","Oyundan çıx",()=>{clearInterval(timer);g=null;render()},c);
}
function render(){$("main").textContent="";g?game():menu()}
$("find").oninput=()=>{clearInterval(timer);g=null;render()};
render();

</script>
</body>
</html>
