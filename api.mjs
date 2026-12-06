const WORDS = [['بيت', 'things'], ['فول', 'food'], ['طعمية', 'food'], ['مترو', 'trans'], ['توك توك', 'trans'], ['ميكروباص', 'trans'], ['هرم', 'places'], ['أبو الهول', 'places'], ['جمل', 'animals'], ['حمار', 'animals'], ['قهوة', 'food'], ['شيشة', 'things'], ['مانجا', 'food'], ['بطيخ', 'food'], ['عيش بلدي', 'food'], ['كفتة', 'food'], ['شاورما', 'food'], ['كنافة', 'food'], ['فانوس', 'things'], ['مدفع رمضان', 'things'], ['كوبري', 'places'], ['عمارة', 'places'], ['بلكونة', 'things'], ['مروحة', 'things'], ['تكييف', 'things'], ['غسالة', 'things'], ['بوتاجاز', 'things'], ['ثلاجة', 'things'], ['تليفزيون', 'things'], ['ريموت', 'things'], ['موبايل', 'things'], ['شاحن', 'things'], ['لاب توب', 'things'], ['كورة', 'things'], ['ملعب', 'things'], ['كاس', 'things'], ['ميدالية', 'things'], ['عجلة', 'trans'], ['موتوسيكل', 'trans'], ['عربية', 'trans'], ['اتوبيس', 'trans'], ['قطر', 'trans'], ['طيارة', 'trans'], ['مركب', 'trans'], ['شمسية', 'things'], ['نضارة', 'things'], ['ساعة', 'things'], ['خاتم', 'things'], ['فستان', 'things'], ['جزمة', 'things'], ['شبشب', 'things'], ['طاقية', 'things'], ['جاكت', 'things'], ['شنطة', 'things'], ['مفتاح', 'things'], ['قفل', 'things'], ['باب', 'things'], ['شباك', 'things'], ['سلم', 'things'], ['اسانسير', 'things'], ['سرير', 'things'], ['مخدة', 'things'], ['بطانية', 'things'], ['كرسي', 'things'], ['ترابيزة', 'things'], ['دولاب', 'things'], ['مراية', 'things'], ['فرشة اسنان', 'things'], ['صابونة', 'things'], ['شامبو', 'things'], ['مشط', 'things'], ['موس', 'things'], ['مقص', 'things'], ['سكينة', 'things'], ['معلقة', 'things'], ['شوكة', 'things'], ['طبق', 'things'], ['كوباية', 'things'], ['إبريق', 'things'], ['حلة', 'things'], ['ارز', 'food'], ['مكرونة', 'food'], ['بيض', 'food'], ['جبنة', 'food'], ['لبن', 'food'], ['زبادي', 'food'], ['عسل', 'food'], ['طماطم', 'food'], ['خيار', 'food'], ['بصل', 'food'], ['ثوم', 'food'], ['جزر', 'food'], ['بطاطس', 'food'], ['باذنجان', 'food'], ['فلفل', 'food'], ['ليمون', 'food'], ['برتقال', 'food'], ['موز', 'food'], ['تفاح', 'food'], ['فراولة', 'food'], ['عنب', 'food'], ['رمان', 'food'], ['جوافة', 'food'], ['تمر', 'food'], ['تين', 'food'], ['شمس', 'things'], ['قمر', 'things'], ['نجمة', 'things'], ['سحابة', 'things'], ['مطرة', 'things'], ['قوس قزح', 'things'], ['جبل', 'places'], ['صحرا', 'places'], ['بحر', 'places'], ['شجرة', 'things'], ['نخلة', 'things'], ['وردة', 'things'], ['عصفورة', 'animals'], ['قطة', 'animals'], ['كلب', 'animals'], ['حصان', 'animals'], ['بقرة', 'animals'], ['خروف', 'animals'], ['فرخة', 'animals'], ['ديك', 'animals'], ['بطة', 'animals'], ['سمكة', 'animals'], ['تمساح', 'animals'], ['تعبان', 'animals'], ['فار', 'animals'], ['نحلة', 'animals'], ['فراشة', 'animals'], ['عقرب', 'animals'], ['اسد', 'animals'], ['فيل', 'animals'], ['زرافة', 'animals'], ['قرد', 'animals'], ['ثعلب', 'animals'], ['بنت', 'people'], ['ولد', 'people'], ['عروسة', 'people'], ['دكتور', 'people'], ['مدرس', 'people'], ['شرطي', 'people'], ['طيار', 'people'], ['طباخ', 'people'], ['سباك', 'people'], ['نجار', 'people'], ['حلاق', 'people'], ['مزارع', 'people'], ['بالون', 'things'], ['هدية', 'things'], ['تورتة', 'food'], ['شمعة', 'things'], ['قلم', 'things'], ['كراسة', 'things'], ['كتاب', 'things'], ['مدرسة', 'places'], ['سبورة', 'things'], ['فلوس', 'things'], ['محفظة', 'things'], ['بنزينة', 'places'], ['اشارة مرور', 'things'], ['مطار', 'places'], ['فرعون', 'people'], ['كنز', 'things'], ['خريطة', 'things'], ['بوصلة', 'things'], ['تلسكوب', 'things'], ['روبوت', 'people'], ['صاروخ', 'trans'], ['فضائي', 'people'], ['كمبيوتر', 'things'], ['ماوس', 'things'], ['كيبورد', 'things'], ['واي فاي', 'things'], ['كاميرا', 'things'], ['بلايستيشن', 'things'], ['شطرنج', 'things'], ['كوتشينة', 'things'], ['طايرة ورق', 'things'], ['ارجوحة', 'things'], ['زحليقة', 'things'], ['ملاهي', 'places'], ['سيرك', 'places'], ['مهرج', 'people'], ['خيمة', 'things'], ['نار', 'things'], ['ثلج', 'things'], ['برق', 'things'], ['بركان', 'things'], ['غواصة', 'trans'], ['قرش', 'animals'], ['حوت', 'animals'], ['دلفين', 'animals'], ['اخطبوط', 'animals'], ['صدفة', 'things'], ['كرسي متحرك', 'things'], ['سماعة دكتور', 'things'], ['حقنة', 'things'], ['برشام', 'things'], ['كمامة', 'things'], ['مستشفى', 'places'], ['اسعاف', 'trans'], ['مطافي', 'trans'], ['ضفدعة', 'animals'], ['سلحفاة', 'animals'], ['نسر', 'animals'], ['بومة', 'animals'], ['ببغاء', 'animals'], ['بطريق', 'animals'], ['باندا', 'animals'], ['دب', 'animals'], ['ذئب', 'animals'], ['كانجارو', 'animals'], ['راس', 'things'], ['عين', 'things'], ['ودن', 'things'], ['ايد', 'things'], ['رجل', 'things'], ['ضرس', 'things'], ['شنب', 'things'], ['دقن', 'things'], ['قلب', 'things'], ['مخ', 'things'], ['عربة فول', 'food'], ['فرن عيش', 'food'], ['حنفية', 'things'], ['مسجد', 'places'], ['كنيسة', 'places'], ['قلعة', 'places'], ['فشار', 'food'], ['ترام', 'trans'], ['كشك', 'places'], ['عمود نور', 'things'], ['مكنسة', 'things'], ['سطل', 'things'], ['كشاف', 'things'], ['نعامة', 'animals'], ['طاووس', 'animals'], ['سنجاب', 'animals'], ['حرامي', 'people'], ['جنية', 'people'], ['مقهى', 'places'], ['سينما', 'places'], ['مكتبة', 'places'], ['ايس كريم', 'food'], ['شيبسي', 'food'], ['شاي', 'food'], ['عصير', 'food'], ['سكوتر', 'trans'], ['هليكوبتر', 'trans'], ['عربية نقل', 'trans'], ['سفينة', 'trans'], ['جزيرة', 'places'], ['مزرعة', 'places'], ['عنكبوت', 'animals'], ['نملة', 'animals'], ['خفاش', 'animals'], ['فرس النهر', 'animals'], ['ممرضة', 'people'], ['ساحر', 'people'], ['عازف جيتار', 'people'], ['لاعب كورة', 'people'], ['شاكوش', 'things'], ['مسمار', 'things'], ['قفص', 'things'], ['حبل', 'things'], ['صندوق', 'things'], ['منبه', 'things']];
// ===== Bot drawing library: 24 words, simple strokes on an 800x600 canvas =====
const BK='#111111';
const _c=(cx,cy,r,n=28,a0=0,a1=Math.PI*2)=>{const p=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;p.push([Math.round(cx+r*Math.cos(a)),Math.round(cy+r*Math.sin(a))])}return p};
const _l=(...pts)=>pts;
const _r=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]];
const _star=(cx,cy,R,r)=>{const p=[];for(let i=0;i<=10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;p.push([Math.round(cx+q*Math.cos(a)),Math.round(cy+q*Math.sin(a))])}return p};
/* ===== Bot drawing: a tiny shape grammar on a 0-100 canvas (origin top-left) =====
   L x1 y1 x2 y2 · P x1 y1 x2 y2 ... · C cx cy r · E cx cy rx ry · R x y w h · A cx cy r a0 a1
   primitives separated by ';'. Each word draws itself; the plan is timed like a person drawing. */
/* body values arrive as whatever the caller sent: coerce to a string so a non-string
   code/pid/tok can never throw a 500 before the auth check runs */
const sv=v=>typeof v==='string'?v:(typeof v==='number'||typeof v==='boolean')?String(v):'';
const BOTSHAPES={
 'بيت':'R 26 46 48 38; P 18 46 50 18 82 46; R 44 62 12 22; R 31 54 11 10',
 'سمكة':'E 42 50 26 16; P 67 50 91 32 91 68 67 50; C 30 46 2.5',
 'شمس':'C 50 50 17; L 50 20 50 6; L 50 80 50 94; L 20 50 6 50; L 80 50 94 50; L 29 29 18 18; L 71 29 82 18; L 29 71 18 82; L 71 71 82 82',
 'قطة':'C 50 56 19; P 37 44 35 21 48 38 37 44; P 63 44 65 21 52 38 63 44; C 43 53 3; C 57 53 3; L 31 58 17 55; L 31 63 17 67; L 69 58 83 55; L 69 63 83 67; P 50 62 50 67 45 69; P 50 67 55 69',
 'عربية':'P 18 62 18 50 32 50 42 38 62 38 70 50 84 50 84 62 18 62; C 32 64 6; C 70 64 6',
 'شجرة':'P 50 34 50 80; C 50 30 20; L 30 80 70 80',
 'كوباية':'P 34 34 39 82 61 82 66 34 34 34; P 66 42 78 46 76 60 66 64; L 37 43 63 43',
 'قلم':'P 28 82 32 68 66 34 72 40 38 74 28 82; L 66 34 72 28',
 'موبايل':'R 36 16 28 62; R 40 24 20 42; L 47 72 53 72',
 'قمر':'A 34 50 26 -67.4 67.4; A 14 50 38.4 -42.7 42.7',
 'كورة':'C 50 50 30; P 50 40 60 47 56 59 44 59 40 47 50 40; L 50 40 50 21; L 60 47 78 41; L 56 59 66 76; L 44 59 34 76; L 40 47 22 41',
 'طيارة':'E 50 52 38 7; P 44 52 24 22 34 22 60 52; P 44 52 24 82 34 82 60 52; P 82 50 90 34 95 34 90 52; C 28 50 1.6; C 36 50 1.6; C 44 50 1.6',
 'بطيخ':'A 50 36 40 0 180; L 10 36 90 36; A 50 36 32 0 180; C 38 50 2; C 50 58 2; C 62 50 2; C 46 46 2; C 56 46 2',
 'تفاح':'C 50 56 27; L 50 30 50 16; P 50 22 62 12 72 20 60 26 50 22',
 'كلب':'C 50 52 20; P 34 36 24 34 18 46 20 60 30 58; P 66 36 76 34 82 46 80 60 70 58; C 43 47 2.5; C 57 47 2.5; E 50 60 8 6; C 50 58 3; P 50 63 50 70; P 44 72 50 70 56 72',
 'بقرة':'R 32 28 36 44; P 36 28 28 16; P 64 28 72 16; P 32 36 20 34 22 44 32 44; P 68 36 80 34 78 44 68 44; R 38 56 24 18; C 45 65 1.8; C 55 65 1.8; C 42 42 2.8; C 58 42 2.8; E 42 34 4 3; E 60 34 5 3',
 'جبل':'P 6 82 38 26 54 54 66 40 94 82 6 82; P 28 44 38 26 48 44 42 40 38 46 34 40 28 44',
 'وردة':'C 50 38 8; C 50 22 11; C 50 54 11; C 34 38 11; C 66 38 11; L 50 66 50 92; P 50 80 66 72 68 84 50 84',
 'نجمة':'P 50.0 18.0 58.2 40.7 82.3 41.5 63.3 56.3 70.0 79.5 50.0 66.0 30.0 79.5 36.7 56.3 17.7 41.5 41.8 40.7 50.0 18.0',
 'سحابة':'A 30 60 14 90 270; A 46 42 18 150 360; A 68 54 16 -90 90; L 30 74 68 70',
 'مفتاح':'C 26 50 15; C 26 50 5; L 41 50 90 50; L 74 50 74 66; L 84 50 84 62',
 'ساعة':'C 50 50 36; L 77.0 50.0 82.0 50.0; L 73.4 63.5 77.7 66.0; L 63.5 73.4 66.0 77.7; L 50.0 77.0 50.0 82.0; L 36.5 73.4 34.0 77.7; L 26.6 63.5 22.3 66.0; L 23.0 50.0 18.0 50.0; L 26.6 36.5 22.3 34.0; L 36.5 26.6 34.0 22.3; L 50.0 23.0 50.0 18.0; L 63.5 26.6 66.0 22.3; L 73.4 36.5 77.7 34.0; L 50 50 50 26; L 50 50 66 58',
 'باب':'R 28 12 44 78; R 34 20 32 24; R 34 50 32 30; C 64 56 2.5; L 16 90 84 90',
 'شباك':'R 24 20 52 58; L 50 20 50 78; L 24 49 76 49; L 16 78 84 78',
 'سلم':'L 34 10 34 92; L 66 10 66 92; L 34 24 66 24; L 34 40 66 40; L 34 56 66 56; L 34 72 66 72',
 'طبق':'E 50 58 30 14; E 50 58 20 8; L 8 36 8 84; L 3 36 3 48; L 13 36 13 48; L 92 36 92 84; P 92 36 98 52 92 56',
 'مروحة':'P 50.0 50.0 38.0 36.0 40.0 14.0 56.0 14.0 60.0 36.0 50.0 50.0; P 50.0 50.0 68.1 46.6 86.2 59.3 78.2 73.2 57.1 65.7 50.0 50.0; P 50.0 50.0 43.9 67.4 23.8 76.7 15.8 62.8 32.9 48.3 50.0 50.0; C 50 50 5; L 50 56 50 88; L 34 90 66 90',
 'تليفزيون':'R 12 26 76 50; R 18 32 52 38; C 76 40 3; C 76 52 3; L 34 76 28 86; L 66 76 72 86; L 50 26 36 10; L 50 26 64 10',
 'عجلة':'C 24 64 16; C 76 64 16; P 24 64 42 40 62 64 24 64; P 42 40 72 40 76 64; L 42 40 40 30; L 36 30 46 30',
 'قلب':'P 50.0 38.5 50.1 37.6 50.9 35.0 52.8 31.6 56.2 28.2 60.7 25.9 66.1 25.4 71.5 26.9 76.2 30.2 79.3 34.9 80.4 40.4 79.3 46.1 76.2 51.6 71.5 56.8 66.1 61.7 60.7 66.3 56.2 70.6 52.8 74.4 50.9 77.5 50.1 79.6 50.0 80.3 49.9 79.6 49.1 77.5 47.2 74.4 43.8 70.6 39.3 66.3 33.9 61.7 28.5 56.8 23.8 51.6 20.7 46.1 19.6 40.4 20.7 34.9 23.8 30.2 28.5 26.9 33.9 25.4 39.3 25.9 43.8 28.2 47.2 31.6 49.1 35.0 49.9 37.6 50.0 38.5',
 'مركب':'P 10 58 90 58 78 80 22 80 10 58; L 50 58 50 12; P 52 14 82 52 52 52; P 48 22 48 52 26 52 48 22; A 20 90 6 180 360; A 32 90 6 180 360',
 'بالون':'E 50 38 22 28; P 45 66 50 72 55 66; P 50 72 44 80 56 88 48 96',
 'تورتة':'R 22 54 56 28; R 30 40 40 14; L 50 40 50 26; E 50 22 3 5; L 22 68 78 68',
 'كتاب':'P 10 28 48 36 48 82 10 74 10 28; P 90 28 52 36 52 82 90 74 90 28; L 18 42 40 46; L 18 54 40 58; L 82 42 60 46; L 82 54 60 58',
 'نضارة':'C 30 52 17; C 70 52 17; P 47 49 50 46 53 49; L 13 48 4 40; L 87 48 96 40',
 'شمسية':'A 50 52 40 180 360; A 20 52 10 0 180; A 40 52 10 0 180; A 60 52 10 0 180; A 80 52 10 0 180; L 50 52 50 84; A 58 84 8 0 180',
 'هرم':'P 46 14 8 76 62 88 46 14; P 46 14 92 70 62 88; L 8 76 62 88; P 92 70 84 66; L 46 14 62 88; L 20 56 70 66; L 30 36 78 50; L 14 68 64 78',
 'شمعة':'R 40 44 20 46; L 50 44 50 34; P 50 32 43 22 50 8 57 22 50 32; L 28 90 72 90',
 'مقص':'L 36 12 62 62; L 64 12 38 62; C 30 76 12; C 70 76 12; C 50 40 2',
 'مشط':'R 10 38 80 14; L 16 52 16 74; L 26 52 26 74; L 36 52 36 74; L 46 52 46 74; L 56 52 56 74; L 66 52 66 74; L 76 52 76 74; L 84 52 84 74'
};
const BOTCOLOR={'بيت':'#7a4a1a','سمكة':'#1e6fd9','شمس':'#f5b800','قطة':'#111111','عربية':'#d62828','شجرة':'#2e9e44','كوباية':'#1e6fd9','قلم':'#111111','موبايل':'#111111','قمر':'#d4a900','كورة':'#111111','طيارة':'#5b6b7a','بطيخ':'#2e9e44','تفاح':'#d62828','كلب':'#7a4a1a','بقرة':'#111111','جبل':'#6b6b6b','وردة':'#d6336c','نجمة':'#f5b800','سحابة':'#5b8bd9','مفتاح':'#c9a100','ساعة':'#111111','باب':'#7a4a1a','شباك':'#1e6fd9','سلم':'#7a4a1a','طبق':'#1e6fd9','مروحة':'#2e9e44','تليفزيون':'#111111','عجلة':'#d62828','قلب':'#d62828','مركب':'#1e6fd9','بالون':'#d62828','تورتة':'#d6336c','كتاب':'#1e6fd9','نضارة':'#111111','شمسية':'#d62828','هرم':'#c9a100','شمعة':'#d6336c','مقص':'#6b6b6b','مشط':'#111111'};
const BOTWORDS=Object.keys(BOTSHAPES);
function botSeed(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function botRnd(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function botPolyline(prim){
  const a=prim.trim().split(/\s+/); const k=(a[0]||'').toUpperCase(); const n=a.slice(1).map(Number); const pts=[];
  if(n.some(v=>!isFinite(v))) return pts;
  if(k==='L'){pts.push([n[0],n[1]],[n[2],n[3]])}
  else if(k==='P'){for(let i=0;i+1<n.length;i+=2)pts.push([n[i],n[i+1]])}
  else if(k==='R'){const x=n[0],y=n[1],w=n[2],h=n[3];pts.push([x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y])}
  else if(k==='C'||k==='E'){const cx=n[0],cy=n[1],rx=k==='C'?n[2]:n[2],ry=k==='C'?n[2]:n[3];const st=44;for(let i=0;i<=st;i++){const th=i*2*Math.PI/st;pts.push([cx+rx*Math.cos(th),cy+ry*Math.sin(th)])}}
  else if(k==='A'){const cx=n[0],cy=n[1],r=n[2],a0=n[3],a1=n[4];const st=40,s0=a0*Math.PI/180,s1=a1*Math.PI/180;for(let i=0;i<=st;i++){const th=s0+(s1-s0)*i/st;pts.push([cx+r*Math.cos(th),cy+r*Math.sin(th)])}}
  return pts;
}
/* the whole drawing as timed stroke chunks: human pause first, ease-in/out, a little shake,
   one harmless overshoot, everything inside ~14s and never past the 30s mark */
function botPlan(word, seed){
  const src=BOTSHAPES[word]; if(!src) return null;
  const rnd=botRnd(seed); const col=BOTCOLOR[word]||'#111111';
  const rot=(rnd()*4-2)*Math.PI/180, sc=1+(rnd()*6-3)/100;
  const cv=([x,y])=>{const dx=x-50,dy=y-50;const rx=dx*Math.cos(rot)-dy*Math.sin(rot),ry=dx*Math.sin(rot)+dy*Math.cos(rot);return [Math.round((50+rx*sc)*8),Math.round((50+ry*sc)*6)]};
  const strokes=src.split(';').map(x=>x.trim()).filter(Boolean).map((pr,i)=>({sid:'b'+i,k:(pr.split(/\s+/)[0]||'').toUpperCase(),pts:botPolyline(pr).map(([x,y])=>cv([x+(rnd()-0.5)*1.1,y+(rnd()-0.5)*1.1]))})).filter(s=>s.pts.length>1);
  if(!strokes.length) return null;
  const long=strokes.map((s,i)=>i).filter(i=>i>0&&strokes[i].pts.length>=14&&(strokes[i].k==='C'||strokes[i].k==='E'));
  if(long.length && rnd()<0.8){
    const s=strokes[long[Math.floor(rnd()*long.length)]], n=s.pts.length;
    const [x1,y1]=s.pts[n-2],[x2,y2]=s.pts[n-1];
    s.pts[n-1]=[Math.round(x2+(x2-x1)*0.35),Math.round(y2+(y2-y1)*0.35)];
  }
  /* resample every stroke so it grows smoothly instead of jumping primitive by primitive */
  const dense=s=>{const out=[s.pts[0]];for(let i=1;i<s.pts.length;i++){const [x0,y0]=s.pts[i-1],[x1,y1]=s.pts[i];const d=Math.hypot(x1-x0,y1-y0);const n=Math.max(1,Math.round(d/5));for(let k=1;k<=n;k++)out.push([Math.round(x0+(x1-x0)*k/n),Math.round(y0+(y1-y0)*k/n)])}return out};
  const chunks=[];
  strokes.forEach(s=>{const pts=dense(s);for(let i=0;i<pts.length;i+=3){const seg=pts.slice(i===0?0:i-1,i+3);if(seg.length>=2)chunks.push({sid:s.sid,p:seg,n:seg.length})}});
  const delay=2500+Math.floor(rnd()*1000);
  const total=Math.min(14000, Math.max(6000, 27000-delay));
  const ease=u=>u<0.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
  const lens=chunks.map(c=>Math.max(1,c.n-1)), sum=lens.reduce((a,b)=>a+b,0);
  let acc=0; const plan=[];
  chunks.forEach((c,i)=>{acc+=lens[i];const u=acc/sum;const j=(rnd()-0.5)*0.12;
    let t=delay+Math.round(Math.min(1,Math.max(0,ease(u)+j*0.05))*total);
    if(plan.length&&t<plan[plan.length-1].t+55)t=plan[plan.length-1].t+55;
    plan.push({t,items:[{k:'p',sid:c.sid,c:col,w:5,p:c.p}]})});
  return plan;
}
const botCanDraw=room=>!!room&&!room.custom_only&&(!room.mode||room.mode==='classic'||room.mode==='teams');
/* A bot turn writes NOTHING: the plan is a pure function of (code, turn, turn_start, word), so every
   request recomputes the same timeline in memory (memoised per isolate) and serves the chunks that
   are due. No strokes rows, no botplan blob. */
const _bpc=new Map();
function botSynth(code,room,t){
  if(!room||!BOTSHAPES[room.word]) return null;
  const key=code+':'+room.turn+':'+room.turn_start+':'+room.word;
  let plan=_bpc.get(key);
  if(!plan){ plan=botPlan(room.word, botSeed(code+':'+room.turn+':'+room.turn_start))||[]; if(_bpc.size>300) _bpc.clear(); _bpc.set(key,plan); }
  const el=room.phase==='drawing'?(t-room.turn_start):Infinity;
  let due=0, pts=0; while(due<plan.length&&plan[due].t<=el){pts+=plan[due].items[0].p.length;due++}
  return {plan,due,pts,rows:plan.slice(0,due).map((e,i)=>({id:i+1,data:JSON.stringify(e.items[0])}))};
}
const CATS0={food:'🍽️ أكل وشرب',places:'📍 أماكن',trans:'🚗 مواصلات',animals:'🐾 حيوانات وطيور',people:'🧑 ناس',things:'📦 حاجات'};
const CATS=Object.assign({},CATS0,{proverb:'📜 مثل ناقص: خمّن الكلمة الناقصة',scene:'🎬 مشهد من مسلسل أو فيلم'});
/* ---- daily request budget -------------------------------------------------------------
   The whole game runs on one free-tier allowance. This counts what the rooms spend and
   pulls the plug on public play long before the wall, keeping the rest for private rooms
   and for rounds already in progress. Thresholds are settings, not constants. */
const budgetDay = (t) => new Date(t - 2 * 3600 * 1000).toISOString().slice(0, 10); // resets 00:00 UTC = 02:00 Cairo
const budgetCfg = (env) => {
  const cap = Math.max(1000, Number((env && env.BUDGET_CAP) || 100000));
  const pub = Math.min(0.9, Math.max(0.05, Number((env && env.BUDGET_PUBLIC_CUT) || 0.25)));
  const priv = Math.min(0.98, Math.max(pub, Number((env && env.BUDGET_PRIVATE_CUT) || 0.90)));
  return { cap, pub, priv };
};
const budgetSpent = async (db, t) => {
  try { const r = await db.prepare('SELECT n FROM budget WHERE day=?').bind(budgetDay(t || now())).first(); return (r && +r.n) || 0; } catch (e) { return 0; }
};
const budgetAdd = async (db, n, t) => {
  const d = budgetDay(t || now()), k = Math.max(1, Math.min(120, +n || 1));
  try {
    await db.prepare('INSERT INTO budget(day,n) VALUES(?,?) ON CONFLICT(day) DO UPDATE SET n=n+?').bind(d, k, k).run();
    return true;
  } catch (e) { return false; }
};
/* three tiers: public rooms stop at 25% of the day, new private rooms at 90%, and the last
   10% exists only so a round already in play can finish. past 100% nothing can be served:
   the provider refuses every request, private rooms included. */
const budgetOpen = async (db, env, kind) => {
  const { cap, pub, priv } = budgetCfg(env);
  const spent = await budgetSpent(db);
  if (spent >= cap) return { ok: false, spent, cap, why: 'exhausted' };
  if (spent >= cap * priv) return { ok: false, spent, cap, why: 'newrooms' };
  if (kind === 'public' && spent >= cap * pub) return { ok: false, spent, cap, why: 'public' };
  return { ok: true, spent, cap, why: '' };
};
const BUDGET_MSG = 'اللعبة مليانة دلوقتي 🙏 بنرجع تاني بعد الساعة 2 بالليل. الغرف الخاصة شغالة عادي.';
const drawerInked=async(db,code,turn,dp,env)=>{try{const b=await db.prepare('SELECT bot FROM players WHERE code=? AND pid=?').bind(code,dp).first();if(b&&b.bot)return true;try{const ps=env&&env.ROOMS?env.ROOMS.get(env.ROOMS.idFromName(code)):null;if(ps){const pr=await ps.fetch('https://do/progress?code='+encodeURIComponent(code),{method:'POST',headers:{'content-type':'application/json','x-dg-internal':'1','x-dg-key':String(env.DG_SIG||'')},body:'{}'});if(pr&&pr.ok){const pj=await pr.json();if(pj&&pj.count>0&&String(pj.roundId||'').endsWith(':'+turn))return true}}}catch(e){}const c=await db.prepare('SELECT COUNT(*) c FROM strokes WHERE code=? AND turn=?').bind(code,turn).first();return !!(c&&c.c>0)}catch(e){return true}};
const EFIHAT=['شكلها اتفتحت بدري 😏','في حد هنا عينه زرقا!','الرسام شكله فنان بجد 🎨','ده أنا كنت لسه هقولها!','الباقيين لسه بيفكروا يا جدعان ⏰','واحد صفر للمخمّن 💪','أوعوا تتسرعوا، الرسمة فيها سر','خدها وهو مستغني 😂','سرعة بديهة تحسد عليها!','الرسام زعلان إنك فهمته 😅'];
const PROVERBS=[["اللي ايده في المية مش زي اللي ايده في ___", "النار"], ["الصبر ___ الفرج", "مفتاح"], ["الباب اللي يجيلك منه الريح سده واستريح", "الريح"], ["العصفورة في ايد ولا عشرة على ___", "الشجرة"], ["القرد في عين امه ___", "غزال"], ["اللي يعوزه البيت يحرم على ___", "الجامع"], ["المية تكدب ___", "الغطاس"], ["العين ما تعلاش على ___", "الحاجب"], ["جحا اولى بلحم ___", "ثوره"], ["يا واخد القرد على ماله، يروح المال ويفضل ___", "القرد"], ["الجار قبل ___", "الدار"], ["الحيطة ليها ___", "ودان"], ["اللي ما يعرفش يقول ___", "عدس"], ["ارمي خبزك في ___", "البحر"], ["السمكة بتعفن من ___", "راسها"], ["البعيد عن العين بعيد عن ___", "القلب"], ["اطلع من المولد بلا ___", "حمص"], ["اللي ياكل ال___ يتنح", "العسل"], ["القط في بلد الغلابة ___", "أسد"], ["اللي على راسه ___ يحسس عليها", "بطحة"], ["بتشوف القشة في عين أخوك، وال___ في عينك ما بتشوفوش", "الجمل"], ["اللي يخاف من ال___ يطلعله", "العفريت"]];
const SCENES=["اللمبي", "الكيف", "ابن حلال", "عبود على الحدود", "الجزيرة", "الباشا تلميذ", "همام في امستردام", "صعيدي في الجامعة الامريكية", "رأفت الهجان", "ليالي الحلمية", "الكبير اوي", "جعفر العمدة", "ريا وسكينة", "يوميات ونيس", "لن اعيش في جلباب ابي", "اسماعيلية رايح جاي", "اللي بالي بالك", "الف ليلة وليلة", "العتاولة", "الاختيار", "كامل العدد"];
const RHYME={'جمل':'عسل','قمر':'حجر','سلم':'علم','كتاب':'تراب','قلم':'ألم','ورد':'برد','نخلة':'فلة','قطة':'بطة','ساعة':'قاعة','سمكة':'حكاية','مفتاح':'نجاح','شباك':'سباك','جزمة':'قزمة','كرسي':'برسي','طيارة':'عبارة','مروحة':'فرحة','وردة':'برده','بطيخ':'طبيخ','عيش بلدي':'ريش ولدي','فرخة':'مرحة','نضارة':'حضارة','قطر':'قصر'};
const MODES=['classic','proverb','teams','scene','speed'];
function poolFor(mode,room){if(room&&room.custom&&(mode==='classic'||mode==='teams')){const c=JSON.parse(room.custom);return room.custom_only?c:c.concat(WORDS.map(w=>w[0]))}return mode==='proverb'?PROVERBS.map(x=>x[1]):mode==='scene'?SCENES:WORDS.map(w=>w[0])}
function clueFor(mode,w){if(mode==='proverb'){const x=PROVERBS.find(p=>p[1]===w);return x?x[0]:''}return ''}
const ALIAS={'توك توك':['توكتوك','توك'],'عيش بلدي':['عيش','خبز'],'طعمية':['فلافل'],'موبايل':['تليفون','هاتف','محمول'],'عربية':['سيارة'],'عجلة':['دراجة','بسكليت'],'قطر':['قطار'],'طيارة':['طائرة'],'ثلاجة':['تلاجة','فريزر'],'مطرة':['مطر'],'شمسية':['مظلة'],'كاس':['كاس البطولة','الكاس','كأس'],'فرخة':['دجاجة','فراخ'],'كورة':['كرة','ماتش'],'نضارة':['نظارة'],'ثلج':['تلج'],'كوباية':['كوب'],'دولاب':['خزانة'],'ترابيزة':['سفرة'],'جزمة':['حذاء'],'شنطة':['حقيبة'],'شبشب':['صندل'],'صاروخ':['مركبة فضاء'],'مفتاح':['مفاتيح'],'بطة':['بط'],'بنزينة':['محطة بنزين'],'اسعاف':['عربية اسعاف'],'مطافي':['عربية مطافي'],'سلحفاة':['سلحفاه','تورتل'],'فضائي':['رائد فضاء']};
for(const [k,v] of Object.entries({'بيت':['منزل','بيتي'],'تليفزيون':['تلفزيون','تلفاز','تي في'],'سلم':['سلالم','درج'],'كتاب':['كتب'],'شباك':['نافذة'],'باب':['بوابة'],'وردة':['زهرة','ورده'],'مفتاح':['مفاتيح'],'مركب':['سفينة','قارب','مركبة'],'بالون':['بلونة','بالونة'],'مشط':['مشطة','فرشة شعر'],'شمعة':['شمع'],'هرم':['اهرام','الهرم'],'نجمة':['نجم'],'سحابة':['غيمة','سحاب'],'طبق':['صحن'],'تورتة':['كيكة','جاتوه'],'سمكة':['سمك'],'قطة':['قط'],'شجرة':['شجره'],'قمر':['هلال'],'شمس':['الشمس']})) ALIAS[k]=[...new Set([...(ALIAS[k]||[]),...v])];


function lev(a,b){if(Math.abs(a.length-b.length)>1)return 9;const m=[...Array(a.length+1)].map((_,i)=>[i]);for(let j=1;j<=b.length;j++)m[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]}
const J = (o, s=200) => new Response(JSON.stringify(o), {status:s, headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const nrm = s => (s||'').toString().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/\s+/g,'').toLowerCase();
const norm = s => nrm(s).replace(/^ال/,'');
const accepted = w => [w,...(ALIAS[w]||[])].map(norm);
const dailyWord = () => { const dk=new Date(Date.now()+2*3600*1000).toISOString().slice(0,10); let h=0; for(const c of dk) h=(h*31+c.charCodeAt(0))>>>0; return WORDS[h%WORDS.length][0]; };
const weekKey = () => { const d=new Date(Date.now()+2*3600*1000); const day=(d.getUTCDay()+6)%7; d.setUTCDate(d.getUTCDate()-day); return d.toISOString().slice(0,10); };
const rid = n => { const c='ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let o=''; const a=crypto.getRandomValues(new Uint8Array(n)); for (const x of a) o+=c[x%c.length]; return o; };
/* --- stateless player token: HMAC-SHA256(DG_SIG, "dg1|code|pid"), no schema change --- */
const B64U = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
let __hk = null;
const sigKey = async env => { if (__hk) return __hk; const k=(env&&env.DG_SIG)||'dg-dev-insecure-sig'; __hk = await crypto.subtle.importKey('raw', new TextEncoder().encode(k), {name:'HMAC',hash:'SHA-256'}, false, ['sign']); return __hk };
const mkTok = async (env, code, pid) => { try { const k = await sigKey(env); const sig = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode('dg1|'+code+'|'+pid)); return B64U(sig).slice(0,22); } catch(e) { return null } };
const tokMatch = async (env, code, pid, tok) => { const w = await mkTok(env, code, pid); if (!w || w.length!==tok.length) return false; let d=0; for (let i=0;i<w.length;i++) d |= w.charCodeAt(i)^tok.charCodeAt(i); return d===0 };
/* a room keeps its identity through a recode via the aliases table (old code -> new code), so a token
   signed for the old code must still authorise the same player on the new one */
const chkTok = async (db, env, code, pid, tok) => {
  if (!tok || typeof tok!=='string' || tok.length!==22) return false;
  if (await tokMatch(env, code, pid, tok)) return true;
  try { const al = await db.prepare('SELECT o FROM aliases WHERE n=?').bind(code).first(); if (al && al.o) return await tokMatch(env, al.o, pid, tok); } catch(e) {}
  return false;
};
const devId = () => rid(24);
/* device secret: binds a player row to the browser that owns it. The room token is short-lived by
   design (it is reissued on every join), so pid alone must never be enough to take a seat. */
const ensureDevCol = async db => { try { await db.prepare('ALTER TABLE players ADD COLUMN devsec TEXT').run() } catch(e) {} };
const ensureMatchCol = async db => { try { await db.prepare('ALTER TABLE rooms ADD COLUMN match_id TEXT').run() } catch(e) {} };
let botnReady=false;
const ensureBotnCol = async db => { if(botnReady) return; try { await db.prepare('ALTER TABLE players ADD COLUMN bvn INTEGER DEFAULT 0').run() } catch(e) {} botnReady=true; };
const getDev = async (db, code, pid) => { try { const r = await db.prepare('SELECT devsec,bot FROM players WHERE code=? AND pid=?').bind(code,pid).first(); return r ? {dev:r.devsec||null,bot:!!r.bot} : undefined } catch(e) { return null } };
const now = () => Date.now();
const uniq = async (db,code,name) => { const ex=(await db.prepare('SELECT name FROM players WHERE code=?').bind(code).all()).results.map(r=>r.name); let n=name,i=2; while(ex.includes(n)) n=name+' '+(i++); return n; };
const cleanName = s => (s||'').toString().replace(/[<>]/g,'').trim().slice(0,14) || 'لاعب';

// ---- security: rate limiting + content filter ----
async function rl(db,key,limit,win){const t=now();try{const r=await db.prepare('INSERT INTO rl(k,n,t) VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=CASE WHEN ?-t>? THEN 1 ELSE n+1 END, t=CASE WHEN ?-t>? THEN ? ELSE t END RETURNING n').bind(key,t,t,win,t,win,t).first();return (r?r.n:1)>limit}catch(e){return false}}
const ipOf=req=>req.headers.get('cf-connecting-ip')||'?';
const digitsAr=s=>(s+'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const hasPhone=s=>/\d{8,}/.test(digitsAr((s||'')+'').replace(/[\s\-.()+]/g,''));
const LEET={'0':'و','1':'ل','2':'ا','3':'ع','4':'ش','5':'خ','6':'ط','7':'ح','8':'غ','9':'ق'};
const collapse=s=>s.replace(/(.)\1+/g,'$1');
const fnormAll=s=>collapse(nrm(digitsAr((s||'')+'')).replace(/[0-9]/g,c=>LEET[c]||c));
const OKWL=[...new Set([...WORDS.map(w=>fnormAll(w[0])),...Object.values(ALIAS).flat().map(fnormAll),...PROVERBS.map(p=>fnormAll(p[1])),...SCENES.map(fnormAll),fnormAll('زبادي'),fnormAll('زبدة'),fnormAll('زبالة'),fnormAll('زبون'),fnormAll('زباين'),fnormAll('خراب'),fnormAll('خرابة'),fnormAll('خرابيط')])].filter(w=>w.length>1).sort((a,b)=>b.length-a.length);
const BADN=['نيك','متناك','شرموط','شراميط','قحبة','خول','عرص','زب','طيز','خرا','كسم','لبوة','منيوك','خنزير','بتتناك','زانية','عاهرة','يلعن'].map(fnormAll);
const BADL=['kosom','kos','ksm','sharmou','sharmo','shrmot','shrmwt','metnak','mtnk','manyak','mnayak','khara','zeb','zby','zob','tiz','teez','khawal','khawel','a7ba','nayk','naak'].map(collapse);
function badText(raw){
  if(hasPhone(raw))return true;
  let t=fnormAll(raw);if(!t)return false;
  for(const w of OKWL)t=t.split(w).join(' ');
  for(const x of BADN)if(t.includes(x))return true;
  const lat=t.replace(/[^a-z]/g,'');
  for(const x of BADL)if(lat.includes(x))return true;
  return false;
}

// ---- room management ----
const BOTNAMES=['سمير','فتحية','عنتر','زنوبة','حمادة','رجب','سوسن','كامل','مديحة','بهيجة','شنكش','تميم'];
async function closeRoom(db,code,why){await db.batch([db.prepare("UPDATE rooms SET phase='closed',touched=?,ver=ver+1 WHERE code=? AND phase!='closed'").bind(now(),code),db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'sys','','',why,-2,now())])}
const validCode=nc=>/^[A-Z0-9\u0621-\u064A]{3,12}$/.test(nc);
async function awardCorrect(db,code,room,pid,name,t,ord,said,env){
  const left=Math.max(0,room.turn_end-t)/(room.secs*1000);
  const drawerOf=ord[room.turn%ord.length];
  // the drawer can never be paid for its own word: no guess points, no drawer bonus
  if (!pid || pid===drawerOf) return false;
  const isDaily=room.word===dailyWord();
  const pts=(100+Math.round(400*left))*(isDaily?2:1);
  const drawerPid=drawerOf;
  const dInk=await drawerInked(db,code,room.turn,drawerPid,env);const dBonus=dInk?(isDaily?120:60):0;
  // single-award guard: only the request that actually flips got from !=turn to turn may pay out
  const first = await db.prepare('UPDATE players SET score=score+?,got=?,gained=gained+?,fastms=CASE WHEN fastms=0 OR fastms>? THEN ? ELSE fastms END WHERE code=? AND pid=? AND pid<>? AND got<>?').bind(pts,room.turn,pts,t-room.turn_start,t-room.turn_start,code,pid,drawerOf,room.turn).run();
  if (!first || !first.meta || !first.meta.changes) return false;
  // the accepted guess goes into the chat as a normal line first, so the room sees WHAT was
  // guessed before the "جاوب صح" line lands right under it
  const saidText=(said&&String(said).trim())||room.word;
  await db.batch([
    db.prepare('UPDATE players SET score=score+?,gained=gained+?,dpts=dpts+? WHERE code=? AND pid=?').bind(dBonus,dBonus,dBonus,code,drawerPid),
    db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'chat',pid,name,saidText,room.turn,t),
    db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'ok',pid,name,(isDaily?'جاوب صح! ⭐ كلمة اليوم، ضعف النقاط! +':'جاوب صح! +')+pts,room.turn,t),
    db.prepare('UPDATE rooms SET ver=ver+1 WHERE code=?').bind(code)]);
  return true;
}


const PROV={google:{auth:'https://accounts.google.com/o/oauth2/v2/auth',token:'https://oauth2.googleapis.com/token',info:'https://openidconnect.googleapis.com/v1/userinfo',scope:'openid profile',idk:'GOOGLE_CLIENT_ID',sk:'GOOGLE_CLIENT_SECRET'},facebook:{auth:'https://www.facebook.com/v19.0/dialog/oauth',token:'https://graph.facebook.com/v19.0/oauth/access_token',info:'https://graph.facebook.com/me?fields=id,name,picture.type(large)',scope:'public_profile',idk:'FACEBOOK_APP_ID',sk:'FACEBOOK_APP_SECRET'}};
const cookie=(req,k)=>{const m=(req.headers.get('cookie')||'').match(new RegExp('(?:^|; )'+k+'=([^;]*)'));return m?decodeURIComponent(m[1]):null};
/* the page lives on pages.dev and this server on railway.app, so a sign-in that starts here must
   come back to the page. Only our own page origins are accepted as a return target. */
const RET_ALLOW=/^https:\/\/([a-z0-9-]+\.)?draw-guess-eg\.pages\.dev$|^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i;
const retOk=(o)=>(RET_ALLOW.test(o||'')?String(o).replace(/\/+$/,''):'');
const TITLES=[[20,'أسطورة الرسم 👑'],[8,'ملك الرسم 🎨'],[3,'فنان صاعد ✨'],[1,'أول فوز 🥇']];
const titleOf=u=>{for(const [w,t] of TITLES) if(u.wins>=w) return t; return u.games>=5?'لاعب مخضرم 🎮':'لاعب جديد 🌱'};
async function userFrom(db,req){const tk=cookie(req,'dg_s');if(!tk)return null;return await db.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id=s.uid WHERE s.tok=?').bind(tk).first()}
const pub=u=>({id:u.id,name:u.name,avatar:u.avatar,provider:u.provider,games:u.games,wins:u.wins,points:u.points,best:u.best,streak:u.streak||0,title:titleOf(u)});
async function authRoute(path,{request,env},db,url){
  const J2=(o,s=200,h={})=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...h}});
  if(path==='auth/providers') return J2({google:!!(env.GOOGLE_CLIENT_ID&&env.GOOGLE_CLIENT_SECRET),facebook:!!(env.FACEBOOK_APP_ID&&env.FACEBOOK_APP_SECRET)});
  if(path==='av'){let ac=((url.searchParams.get('code')||'')+'').toUpperCase();{const al=await db.prepare('SELECT n FROM aliases WHERE o=?').bind(ac).first();if(al)ac=al.n}
    const row=await db.prepare('SELECT av FROM players WHERE code=? AND pid=?').bind(ac,url.searchParams.get('pid')||'').first();
    const m2=row&&row.av?row.av.match(/^data:(image\/(?:png|jpeg|jpg|webp));base64,(.+)$/):null;
    if(!m2) return J2({error:'no avatar'},404);
    return new Response(Uint8Array.from(atob(m2[2]),c=>c.charCodeAt(0)),{headers:{'content-type':m2[1],'cache-control':'public, max-age=60'}})}
  if(path==='me'){const u=await userFrom(db,request);return J2({user:u?pub(u):null})}
  if(path==='logout'){const tk=cookie(request,'dg_s');if(tk)await db.prepare('DELETE FROM sessions WHERE tok=?').bind(tk).run();return J2({ok:true},200,{'set-cookie':'dg_s=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax'})}
  if(path==='auth/claim'){const t3=url.searchParams.get('t')||'';const row3=t3?await db.prepare('SELECT uid,t FROM authtok WHERE tok=?').bind(t3).first():null;if(!row3||now()-row3.t>60000)return J2({error:'رابط الدخول انتهى، جرب تاني'},400);await db.prepare('DELETE FROM authtok WHERE tok=?').bind(t3).run();const tk3=rid(40)+rid(40);await db.prepare('INSERT INTO sessions(tok,uid,created) VALUES(?,?,?)').bind(tk3,row3.uid,now()).run();return J2({ok:true},200,{'set-cookie':'dg_s='+tk3+'; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=None'})}
  if(path==='auth/exchange'){const t2=url.searchParams.get('t')||'';const row=await db.prepare('SELECT uid,t FROM authtok WHERE tok=?').bind(t2).first();if(!row||now()-row.t>60000)return J2({error:'رابط الدخول انتهى، جرب تاني'},400);await db.prepare('DELETE FROM authtok WHERE tok=?').bind(t2).run();const tk2=rid(40)+rid(40);await db.prepare('INSERT INTO sessions(tok,uid,created) VALUES(?,?,?)').bind(tk2,row.uid,now()).run();return J2({ok:true},200,{'set-cookie':'dg_s='+tk2+'; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax'})}
  const m=path.match(/^auth\/(google|facebook)(\/callback)?$/); if(!m) return J2({error:'not found'},404);
  const P=PROV[m[1]],cid=env[P.idk],sec=env[P.sk];
  if(!cid||!sec) return Response.redirect(url.origin+'/?auth=off',302);
  const redirect=url.origin+'/api/auth/'+m[1]+'/callback';
  if(!m[2]){const app=url.searchParams.get('app')==='1';const st=rid(24)+(app?'.a':'');const rt=retOk(url.searchParams.get('ret')||'');
    const u=P.auth+'?'+new URLSearchParams({client_id:cid,redirect_uri:redirect,response_type:'code',scope:P.scope,state:st,prompt:'select_account'}).toString();
    return new Response(null,{status:302,headers:{location:u,'set-cookie':'dg_st='+st+(rt?'|'+rt:'')+'; Path=/; Max-Age=600; HttpOnly; Secure; SameSite=Lax'}})}
  const code=url.searchParams.get('code');let st=url.searchParams.get('state')||'';
  const isApp=st.endsWith('.a'); if(isApp)st=st.slice(0,-2);
  // The cookie keeps the '.a' app suffix, so the comparison must strip it too. Comparing the
  // stripped state against the raw cookie made EVERY in-app sign-in fail, silently, and the
  // user just landed back in the game.
  const _ckAll=cookie(request,'dg_st')||'';const _bar=_ckAll.indexOf('|');const ckRet=_bar>=0?_ckAll.slice(_bar+1):'';const ckRaw=_bar>=0?_ckAll.slice(0,_bar):_ckAll;const ckApp=ckRaw.endsWith('.a');const ck=ckApp?ckRaw.slice(0,-2):ckRaw;
  const bad=(why)=>Response.redirect(url.origin+'/?auth=fail&why='+why,302);
  if(url.searchParams.get('error')) return bad('denied');   // the user closed or refused the Google screen
  if(!code||!st||!ck||st!==ck||ckApp!==isApp) return bad('state');
  try{
    const tr=await fetch(P.token,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({code,client_id:cid,client_secret:sec,redirect_uri:redirect,grant_type:'authorization_code'})});
    const tj=await tr.json(); if(!tj.access_token) return bad('token');
    const ir=await fetch(P.info,{headers:{authorization:'Bearer '+tj.access_token}}); const ij=await ir.json();
    const sub=String(ij.sub||ij.id||''); if(!sub) return bad('sub');
    const nm=((ij.name||ij.given_name||'لاعب')+'').replace(/[<>]/g,'').slice(0,14); const av=ij.picture&&ij.picture.data?ij.picture.data.url:(ij.picture||'');
    let u=await db.prepare('SELECT * FROM users WHERE provider=? AND sub=?').bind(m[1],sub).first();
    if(!u){const id=rid(12);await db.prepare('INSERT INTO users(id,provider,sub,name,avatar,games,wins,points,best,created) VALUES(?,?,?,?,?,0,0,0,0,?)').bind(id,m[1],sub,nm,av,now()).run();u={id}}
    else await db.prepare('UPDATE users SET avatar=? WHERE id=?').bind(av,u.id).run();
    if(isApp){const et=rid(32);await db.prepare('INSERT INTO authtok(tok,uid,t) VALUES(?,?,?)').bind(et,u.id,now()).run();return new Response(null,{status:302,headers:{location:'drawguess://auth?t='+et,'set-cookie':'dg_st=; Path=/; Max-Age=0'}})}
    if(ckRet){const et=rid(32);await db.prepare('INSERT INTO authtok(tok,uid,t) VALUES(?,?,?)').bind(et,u.id,now()).run();
      const h2=new Headers({location:ckRet+'/?auth=t&t='+et});h2.append('set-cookie','dg_st=; Path=/; Max-Age=0');return new Response(null,{status:302,headers:h2})}
    const tok=rid(40)+rid(40);await db.prepare('INSERT INTO sessions(tok,uid,created) VALUES(?,?,?)').bind(tok,u.id,now()).run();
    const h=new Headers({location:url.origin+'/?auth=ok'});h.append('set-cookie','dg_s='+tok+'; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax');h.append('set-cookie','dg_st=; Path=/; Max-Age=0');
    return new Response(null,{status:302,headers:h});
  }catch(e){return bad('err')}
}
// ---- match finish: D1 is the source of truth, UNIQUE constraints stop duplicates ----
async function finishMatch(db, code, room, t, crash, env){
  const matchNo = +room.match_no || 1;
  const matchId = code + ':' + matchNo;
  const ps = (await db.prepare('SELECT pid,name,uid,score,gained FROM players WHERE code=? ORDER BY seq').bind(code).all()).results;
  if (!ps.length) return { matchId, players: 0 };
  const top = Math.max(...ps.map(p => +p.score || 0));
  const spec = [['INSERT OR IGNORE INTO matches(code,match_id,match_no,ended_at,players,rounds) VALUES(?,?,?,?,?,?)', [code, matchId, matchNo, t, ps.length, +room.rounds || 1]]];
  for (const p of ps) spec.push(['INSERT OR IGNORE INTO results(code,match_id,pid,name,uid,score,gained,won) VALUES(?,?,?,?,?,?,?,?)', [code, matchId, p.pid, p.name || '', p.uid || null, +p.score || 0, +p.gained || 0, (top > 0 && +p.score === top) ? 1 : 0]]);
  // the sync state starts pending in the SAME transaction as the match and its results
  spec.push(["INSERT OR IGNORE INTO do_sync(code,match_id,status) VALUES(?,?,'pending')", [code, matchId]]);
  if (env && !crash && await budgetStop(env)) {
    try { await doOp(env, BUD, 'bud-defer', { item: { id: matchId, st: spec } }); syncLog({ ev:'finish_deferred_budget', matchId }); return { matchId, players: ps.length, created: false, deferred: true }; } catch (e) { /* DO unreachable: fall through and write now */ }
  }
  const st = spec.map(x => db.prepare(x[0]).bind(...x[1]));
  let wr;
  try { wr = await (db.batchStrict ? db.batchStrict(st) : db.batch(st)); }
  catch (e) {
    // D1 refused (quota or outage): park the match in the budget DO, it is written when D1 is back
    if (env && !crash) { try { await doOp(env, BUD, 'bud-defer', { item: { id: matchId, st: spec } }); syncLog({ ev:'finish_deferred_d1_error', matchId, msg:String(e&&e.message||e).slice(0,120) }); return { matchId, players: ps.length, created: false, deferred: true }; } catch (e2) {} }
    throw e;
  }   // match row + player results + pending sync state commit as one transaction
  const created = !!(wr && wr[0] && wr[0].meta && wr[0].meta.changes);
  // Test-only fault injection: dies after the D1 commit and before the DO is told. Dead unless
  // the preview Pages project has DG_CRASH_AT=after-d1 AND the caller sends x-dg-crash: after-d1.
  if (crash) throw new Error('DG_INJECTED_CRASH_AFTER_D1_COMMIT');
  return { matchId, players: ps.length, created };
}
const SYNC_MAX_ATTEMPTS = 12;      // hard cap per match
const SYNC_CLAIM_MS = 15000;        // a claim older than this is considered abandoned
const SYNC_BACKOFF_MAX = 300000;   // exponential with a 5 minute cap, ~25 min of coverage
const syncLog = (o) => { try { console.log(JSON.stringify(o)); } catch (e) {} };

// The DO only records which match was finished, keyed by match_id. Its storage write is the
// acknowledgement, so a repeated notify is safe: it answers already/stale and never re-runs anything.
async function revokeDo(env, code, pid){
  try {
    if (!env.ROOMS) return { state:'error', error:'no-binding' };
    const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
    const r = await stub.fetch('https://do/revoke?code=' + code, { method:'POST', headers:{ 'content-type':'application/json', 'x-dg-internal':'1', 'x-dg-key':String(env.DG_SIG||'') }, body: JSON.stringify({ pid }) });
    let body = null; try { body = await r.json(); } catch (e) { body = null; }
    // ROOM_NOT_INITIALIZED means no WS room exists, so nothing can still be drawing over a socket
    if (body && (body.ok || body.code === 'ROOM_NOT_INITIALIZED')) return { state:'ok' };
    console.log(JSON.stringify({ ev:'revoke_fail', status:r.status, err:String((body&&(body.error||body.code))||'bad') }));
    return { state:'error' };
  } catch (e) { console.log(JSON.stringify({ ev:'revoke_err', msg:String(e&&e.message||e).slice(0,200) })); return { state:'error' }; }
}
async function notifyDo(env, code, matchId){
  try {
    if (!env.ROOMS) return { state:'error', error:'no-binding' };
    const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
    const r = await stub.fetch('https://do/finish?code=' + code, { method:'POST', headers:{ 'content-type':'application/json', 'x-dg-internal':'1', 'x-dg-key':String(env.DG_SIG||'') }, body: JSON.stringify({ matchId }) });
    let body = null; try { body = await r.json(); } catch (e) { body = null; }
    if (r.status === 200 && body && body.ok) return { state: body.state || (body.already ? 'already' : 'stored'), status: r.status };
    // A room that was never played over the WS path has no DO state at all. That answer is final:
    // retrying it 12 times with backoff only writes noise, so it is reported as its own state.
    if (body && body.code === 'ROOM_NOT_INITIALIZED') return { state:'no-room', status: r.status, error:'ROOM_NOT_INITIALIZED' };
    return { state:'error', status: r.status, error: String((body && (body.error || body.code)) || 'bad-response') };
  } catch (e) { return { state:'error', error: String(e && e.message || e) }; }
}

// Claim -> notify -> settle. D1 holds the state; the claim token stops an expired attempt from
// touching a newer claim. Never writes results, points or room state.
async function syncDo(db, env, code, matchId, op){
  const t = now();
  const row = await db.prepare('SELECT status,attempts,last_attempt FROM do_sync WHERE code=? AND match_id=?').bind(code, matchId).first();
  if (!row) return { state:'none', skipped:true };
  if (row.status !== 'pending') return { state:row.status, skipped:true };
  if (+row.attempts >= SYNC_MAX_ATTEMPTS) {
    await db.prepare("UPDATE do_sync SET status='failed' WHERE code=? AND match_id=? AND status='pending'").bind(code, matchId).run();
    syncLog({ ev:'do_notify', code, match_id:matchId, op, attempt:+row.attempts, result:'failed', reason:'attempts_exhausted' });
    return { state:'failed', attempt:+row.attempts };
  }
  const backoff = Math.min(SYNC_BACKOFF_MAX, 2000 * Math.pow(2, Math.max(0, +row.attempts - 1))) * (1 + Math.random() * 0.2);
  if (row.last_attempt && t - row.last_attempt < backoff) return { state:'pending', skipped:true, waitMs: Math.round(backoff) };
  const tok = rid(16);
  const cl = await db.prepare("UPDATE do_sync SET claim_at=?, claim_tok=?, attempts=attempts+1, last_attempt=? WHERE code=? AND match_id=? AND status='pending' AND attempts<? AND (claim_at IS NULL OR claim_at<?)").bind(t, tok, t, code, matchId, SYNC_MAX_ATTEMPTS, t - SYNC_CLAIM_MS).run();
  const changed = (cl && cl.meta && cl.meta.changes) || 0;
  if (changed !== 1) return { state:'busy' };
  const attempt = (+row.attempts || 0) + 1;
  const res = await notifyDo(env, code, matchId);
  if (res.state === 'stored' || res.state === 'already') {
    await db.prepare("UPDATE do_sync SET status='delivered', delivered_at=?, claim_at=NULL, claim_tok=NULL, last_error=NULL WHERE code=? AND match_id=? AND claim_tok=?").bind(now(), code, matchId, tok).run();
    syncLog({ ev:'do_notify', code, match_id:matchId, op, attempt, result:'delivered', do_state:res.state });
    return { state:'delivered', attempt, doState:res.state };
  }
  if (res.state === 'stale') {
    await db.prepare("UPDATE do_sync SET status='superseded', claim_at=NULL, claim_tok=NULL, last_error=? WHERE code=? AND match_id=? AND claim_tok=?").bind('stale: newer match already recorded', code, matchId, tok).run();
    syncLog({ ev:'do_notify', code, match_id:matchId, op, attempt, result:'superseded' });
    return { state:'superseded', attempt };
  }
  if (res.state === 'no-room') {
    await db.prepare("UPDATE do_sync SET status='skipped', claim_at=NULL, claim_tok=NULL, last_error=? WHERE code=? AND match_id=? AND claim_tok=?").bind('no DO room (never played over WS)', code, matchId, tok).run();
    syncLog({ ev:'do_notify', code, match_id:matchId, op, attempt, result:'skipped', reason:'no_do_room' });
    return { state:'skipped', attempt, error:'ROOM_NOT_INITIALIZED' };
  }
  const err = String(res.error || 'notify-failed').slice(0, 200);
  if (attempt >= SYNC_MAX_ATTEMPTS) {
    await db.prepare("UPDATE do_sync SET status='failed', last_error=?, claim_at=NULL, claim_tok=NULL WHERE code=? AND match_id=? AND claim_tok=?").bind(err, code, matchId, tok).run();
    syncLog({ ev:'do_notify', code, match_id:matchId, op, attempt, result:'failed', reason:'attempts_exhausted', do_status:res.status || null, error:err });
    return { state:'failed', attempt, error:err };
  }
  await db.prepare("UPDATE do_sync SET last_error=?, claim_at=NULL, claim_tok=NULL WHERE code=? AND match_id=? AND claim_tok=?").bind(err, code, matchId, tok).run();
  syncLog({ ev:'do_notify', code, match_id:matchId, op, attempt, result:'failed', do_status:res.status || null, error:err });
  return { state:'pending', attempt, error:err };
}
async function rebuildUsers(db){
  // users aggregates are a projection of results, never an independent source
  try { await db.prepare("UPDATE users SET games=COALESCE((SELECT COUNT(*) FROM results r WHERE r.uid=users.id),0), points=COALESCE((SELECT SUM(score) FROM results r WHERE r.uid=users.id),0), wins=COALESCE((SELECT SUM(won) FROM results r WHERE r.uid=users.id),0), best=COALESCE((SELECT MAX(score) FROM results r WHERE r.uid=users.id),0)").run(); } catch (e) {}
}

/* (ج) live chat out of D1. Every msgs statement the code already issues is diverted to the room's
   Durable Object (memory only); D1 sees none of it. Statements that are not msgs pass through
   untouched, and batch() keeps result positions, so callers do not change. Failure policy: the live
   room keeps running; a chat line that cannot be stored is dropped, never retried into D1. */
const MSG_INS='INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)';
async function doOp(env, code, op, body){
  const stub=env&&env.ROOMS?env.ROOMS.get(env.ROOMS.idFromName(String(code))):null;
  if(!stub) throw new Error('no rooms binding');
  const r=await stub.fetch('https://do/'+op+'?code='+encodeURIComponent(String(code)),{method:'POST',headers:{'content-type':'application/json','x-dg-internal':'1','x-dg-key':String(env.DG_SIG||'')},body:JSON.stringify(body||{})});
  return await r.json();
}
function wrapDb(db, env, code0){
  let acc=0; const rw=r=>{ try{ const m=r&&r.meta; return m?(m.rows_written!=null?m.rows_written:(m.changes||0)):0 }catch(e){return 0} };
  const w=(st)=>({__raw:st,
    bind(...a){return w(st.bind(...a))},
    async run(){ try{ const r=await st.run(); acc+=rw(r); return r }catch(e){ if(!LIMIT_RE.test(String(e&&e.message||e))) throw e; try{console.log(JSON.stringify({ev:'d1-limit-swallowed',msg:String(e&&e.message||e).slice(0,120)}))}catch(_){} return {meta:{changes:0,rows_written:0},results:[]} } },
    first(...x){return st.first(...x)},
    async all(){const r=await st.all(); acc+=rw(r); return r},
    raw(...x){return st.raw(...x)}});
  const mk=(kind,sql)=>{
    const st={__live:kind,a:[],bind(...a){this.a=a;return this}};
    st.exec=async()=>{
      const a=st.a;
      try{
        if(kind==='ins'){ const j=await doOp(env,a[0],'msg-add',{rows:[{kind:a[1],pid:a[2],name:a[3],text:a[4],turn:a[5]}]}); return {meta:{last_row_id:(j.ids||[0])[0],changes:1},results:[]}; }
        if(kind==='del'){ await doOp(env,a[0],'msg-clear',{}); return {meta:{changes:0},results:[]}; }
        if(kind==='rd'){ const j=await doOp(env,a[0],'msg-since',{after:a[1],pid:a[2]||''}); return {results:j.rows||[],presence:{seen:j.seen||{},typing:j.typing||{}}}; }
        if(kind==='cnt'){ const j=await doOp(env,a[0],'msg-count',{kind:'react',pid:a[1],since:a[2]}); return {c:j.c||0}; }
        if(kind==='said'){ const j=await doOp(env,a[0],'msg-has',{turn:a[1],pid:a[2],sub:'متستعجلنيش'}); return j.has?{x:1}:null; }
      }catch(e){ try{console.log(JSON.stringify({ev:'live-msg-fail',kind,msg:String(e&&e.message||e).slice(0,160)}))}catch(_){} }
      return kind==='rd'?{results:[]}:kind==='cnt'?{c:0}:kind==='said'?null:{meta:{last_row_id:0,changes:0},results:[]};
    };
    st.run=async()=>st.exec();
    st.first=async()=>{const r=await st.exec(); return kind==='cnt'||kind==='said'?r:(r&&r.results?r.results[0]:r)};
    st.all=async()=>st.exec();
    return st;
  };
  const CORE=new Set(['rooms','players','strokes','pend','aliases','friends','freqs','blocks','dms','invites']);
  const tablesOf=sql=>{ const out=new Set(); const re=/\b(?:from|join|into|update|table(?:\s+if\s+not\s+exists)?)\s+([a-z_][a-z0-9_]*)/gi; let m; while((m=re.exec(sql))) out.add(m[1].toLowerCase()); return out };
  const isCore=sql=>{ const t=tablesOf(sql); if(!t.size) return false; for(const x of t) if(!CORE.has(x)) return false; return true };
  const SQLSTORE='__sql__';
  const doSql=async(stmts)=>{ const j=await doOp(env,SQLSTORE,'sql',{stmts:stmts.map(x=>({q:x.sql,a:x.a,}))}); if(!j||!j.ok) throw new Error('DO_SQL_ERROR: '+((j&&j.error)||'no answer')); return j.r; };
  const mkSql=(sql)=>{ const st={__sql:true,sql,a:[],bind(...a){this.a=a;return this}};
    st.run=async()=>{const r=(await doSql([st]))[0]; acc+=0; return r};
    st.first=async()=>{const r=(await doSql([st]))[0]; return (r.results&&r.results[0])||null};
    st.all=async()=>{const r=(await doSql([st]))[0]; return {results:r.results||[],meta:r.meta}};
    return st };
  const LIMIT_RE=/exceeded D1|row write limit|free tier/i;
  const classify=sql=>{
    if(sql===MSG_INS) return 'ins';
    if(sql==='DELETE FROM msgs WHERE code=?') return 'del';
    if(sql.startsWith('SELECT id,kind,pid,name,text,turn FROM msgs WHERE code=? AND id>?')) return 'rd';
    if(sql.startsWith("SELECT COUNT(*) c FROM msgs WHERE code=? AND pid=? AND kind='react'")) return 'cnt';
    if(sql.startsWith('SELECT 1 x FROM msgs WHERE code=? AND turn=? AND pid=?')) return 'said';
    return null;
  };
  return {
    prepare(sql){ const k=classify(sql); if(k) return mk(k,sql); if(isCore(sql)) return mkSql(sql); return w(db.prepare(sql)); },
    async batch(stmts,strict){
      const out=new Array(stmts.length); const real=[]; const sq=[];
      for(const s of stmts){ if(s&&s.__sql) sq.push(s); else if(!(s&&s.__live)) real.push(s&&s.__raw?s.__raw:s); }
      let sr=[]; if(sq.length) sr=await doSql(sq);
      let rr=[];
      if(real.length){
        try{ rr=await db.batch(real); for(const r of rr) acc+=rw(r); }
        catch(e){ if(strict||!LIMIT_RE.test(String(e&&e.message||e))) throw e;
          try{console.log(JSON.stringify({ev:'d1-limit-swallowed',msg:String(e&&e.message||e).slice(0,120)}))}catch(_){}
          rr=real.map(()=>({meta:{changes:0,rows_written:0},results:[]})); }
      }
      let ri=0, si=0; for(let i=0;i<stmts.length;i++){ const s=stmts[i]; if(s&&s.__live){ out[i]=await s.exec(); } else if(s&&s.__sql){ out[i]=sr[si++]; } else out[i]=rr[ri++]; }
      return out;
    },
    batchStrict(stmts){ return this.batch(stmts,true) },
    __acc(){ return acc },
    __raw:db
  };
}
/* D1 budget guard. The counter lives in one Durable Object (rows written today, UTC), fed once per
   request from the rows_written D1 reports. At the stop line (80% of the daily limit) the only
   non-essential D1 write, the leaderboard rows of a finished match, is parked in the DO and written
   later: nothing is lost, and the live room never stops. */
const BUD='__budget__';
async function budgetStop(env){ try{ const j=await doOp(env,BUD,'bud-state',{limit:+env.DG_D1_LIMIT||100000}); return !!(j&&j.stop) }catch(e){ return false } }
async function budgetFlush(db, env, n){
  try{
    const j=await doOp(env,BUD,'bud-add',{n,limit:+env.DG_D1_LIMIT||100000});
    if(j&&!j.stop&&Array.isArray(j.items)&&j.items.length){
      for(const it of j.items){ try{ await db.__raw.batch(it.st.map(x=>db.__raw.prepare(x[0]).bind(...x[1]))); }catch(e){ try{ await doOp(env,BUD,'bud-defer',{item:it}); }catch(_){} break; } }
    }
  }catch(e){}
}
export async function onRequest(ctx){
  const {request, env}=ctx;
  const db=wrapDb(env.DB, env, null); ctx.__db=db;
  const res=await onRequest0(ctx);
  try{ const n=db.__acc(); if((n>0||Math.random()<0.02)&&ctx.waitUntil) ctx.waitUntil(budgetFlush(db,env,n)); }catch(e){}
  return res;
}
async function onRequest0(ctx) {
  const {request, env}=ctx;
  const db = ctx.__db; const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api\/?/,'');
  let b = {};
  if (request.method === 'POST') { try { b = await request.json(); } catch { b = {}; } }
  const q = Object.fromEntries(url.searchParams);
  const isTest = request.headers.get('x-dg-test')==='1';
  try {
    /* diagnostics proxy. It answers only a caller that holds the server key: an open door on the
       production host is not worth the convenience, and no client code calls it. */
    const _diagOK = (()=>{ const k=String(env.DG_SIG||''); return !!k && request.headers.get('x-dg-internal')==='1' && request.headers.get('x-dg-key')===k })();
    if (path.startsWith('_do/')) {
      if (!_diagOK) return J({error:'not found'},404);
      const keys = Object.keys(env).sort();
      if (!env.ROOMS) return J({error:'no ROOMS binding',keys},500);
      const op = path.slice(4);
      const stub = env.ROOMS.get(env.ROOMS.idFromName('testroom'));
      const r2 = await stub.fetch('https://do/'+op+url.search,{method:request.method,body:request.method==='POST'?JSON.stringify(b||{}):undefined});
      return new Response(await r2.text(),{status:r2.status,headers:{'content-type':'application/json'}});
    }
    if (path === '_do-test') {
      if (!_diagOK) return J({error:'not found'},404);
      const keys = Object.keys(env).sort();
      if (!env.ROOMS) return J({error:'no ROOMS binding',keys},500);
      const stub = env.ROOMS.get(env.ROOMS.idFromName('testroom'));
      const st = await (await stub.fetch('https://do/state')).json();
      return J({keys, state:st});
    }
    // 'av' was missing here, so every /api/av request fell through to the generic 404 and no
    // uploaded avatar could ever load (broken image / empty circle in every avatar spot).
    if (path==='av'||path==='me'||path==='logout'||path.startsWith('auth/')) return await authRoute(path,{request,env},db,url);
    // Public board: the name the player plays under (results.name), never the account name in
    // users.name, and no photo. users.name/avatar is the signed-in identity (Google name + photo)
    // and this endpoint is served to anyone, signed in or not.
    if (path==='top'){const wk=weekKey();const wkStart=Date.parse(wk+'T00:00:00Z')-2*3600*1000;
      const rs=(await db.prepare("SELECT r.name,u.streak,SUM(r.score) wpoints,SUM(r.won) wins,COUNT(*) games FROM results r JOIN matches m ON m.code=r.code AND m.match_id=r.match_id JOIN users u ON u.id=r.uid WHERE r.uid IS NOT NULL AND m.ended_at>=? GROUP BY r.uid ORDER BY wpoints DESC LIMIT 10").bind(wkStart).all()).results;
      return J({week:wk,top:rs.map(u=>({name:(''+(u.name||'')).trim()||'لاعب',wpoints:u.wpoints,streak:u.streak||0,title:titleOf(u)}))})}
    if (path === 'share') {
      try{ if(!isTest) await db.prepare("INSERT INTO stats(k,v) VALUES('shares',1) ON CONFLICT(k) DO UPDATE SET v=v+1").run(); }catch(e){}
      return J({ok:true});
    }
    if (path === 'rinfo') {
      try{
        if (await rl(db,'ri:'+ipOf(request),120,300000)) return J({ok:false,error:'محاولات كتير، استنى شوية'},429);
        let c=(b.code||'').toString().toUpperCase();
        let rm=await db.prepare('SELECT code,rname,host,phase,pub,mode,rounds,secs FROM rooms WHERE code=?').bind(c).first();
        if (!rm) { const al=await db.prepare('SELECT n FROM aliases WHERE o=?').bind(c).first(); if (al) { c=al.n; rm=await db.prepare('SELECT code,rname,host,phase,pub FROM rooms WHERE code=?').bind(c).first(); } }
        if (!rm || rm.phase==='closed') return J({ok:false,gone:true});
        const hp=await db.prepare('SELECT name FROM players WHERE code=? AND pid=?').bind(rm.code,rm.host).first();
        const cnt=await db.prepare('SELECT COUNT(*) c FROM players WHERE code=? AND last_seen>?').bind(rm.code,now()-90000).first();
        return J({ok:true,code:rm.code,name:rm.rname||'',host:(hp&&hp.name)||'',phase:rm.phase,pub:rm.pub?1:0,n:(cnt&&cnt.c)||0,mode:rm.mode||'classic',rounds:rm.rounds||3,secs:rm.secs||60});
      }catch(e){return J({ok:false,gone:true})}
    }
    if (path === 'live') {
      try{
        const t=now(), cut=t-60000;
        const r1=await db.prepare("SELECT COUNT(*) c FROM rooms r WHERE r.pub=1 AND r.phase!='closed' AND EXISTS(SELECT 1 FROM players p WHERE p.code=r.code AND (p.bot IS NULL OR p.bot=0) AND p.last_seen>?) AND EXISTS(SELECT 1 FROM players hp WHERE hp.code=r.code AND hp.pid=r.host AND hp.last_seen>?)").bind(cut,cut-30000).first();
        const r2=await db.prepare("SELECT COUNT(*) c FROM players p JOIN rooms r ON r.code=p.code WHERE r.pub=1 AND r.phase!='closed' AND (p.bot IS NULL OR p.bot=0) AND p.last_seen>?").bind(cut).first();
        return J({rooms:(r1&&r1.c)||0,players:(r2&&r2.c)||0});
      }catch(e){return J({rooms:0,players:0})}
    }
    if (path === 'rooms') {
      if (await rl(db,'r:'+ipOf(request),40,60000)) return J({error:'استنى شوية'},429);
      const t=now();
      /* a room must survive a phone in a pocket: only close a public room after 3 hours with nobody seen */
      await db.prepare("UPDATE rooms SET phase='closed',ver=ver+1 WHERE pub=1 AND phase!='closed' AND NOT EXISTS(SELECT 1 FROM players p WHERE p.code=rooms.code AND (p.bot IS NULL OR p.bot=0) AND p.last_seen>?)").bind(t-10800000).run();
      const rs=(await db.prepare("SELECT r.code,r.rname,r.phase,r.mode,(SELECT COUNT(*) FROM players p WHERE p.code=r.code AND (p.bot IS NULL OR p.bot=0) AND p.last_seen>?) n FROM rooms r WHERE r.pub=1 AND r.phase='lobby' AND EXISTS(SELECT 1 FROM players hp WHERE hp.code=r.code AND hp.pid=r.host AND hp.last_seen>?) ORDER BY r.touched DESC LIMIT 20").bind(t-60000,t-90000).all()).results;
      return J({rooms:rs.filter(r=>r.n>0).slice(0,10).map(r=>({code:r.code,name:r.rname||('غرفة '+r.code),n:r.n,phase:r.phase,mode:r.mode||'classic'}))});
    }
    if (path === 'polljoin') {
      const pc=sv(b.code||q.code).toUpperCase(), pp=sv(b.pid||q.pid);
      if(!pc||!pp) return J({error:'not found'},404);
      const t=now();
      const pl=await db.prepare('SELECT pid FROM players WHERE code=? AND pid=?').bind(pc,pp).first();
      if (pl) return J({ok:true,code:pc,pid:pp});
      const pd=await db.prepare('SELECT status,t FROM pend WHERE code=? AND pid=?').bind(pc,pp).first();
      if (!pd) return J({error:'not found'},404);
      if (pd.status==='no') { await db.prepare('DELETE FROM pend WHERE code=? AND pid=?').bind(pc,pp).run(); return J({rejected:true}); }
      if (t-pd.t>60000) { await db.prepare("UPDATE pend SET status='x' WHERE code=? AND pid=?").bind(pc,pp).run(); return J({expired:true}); }
      return J({w:1});
    }
    if (path === 'ping') {
      const t=now();
      if(!isTest) await db.batch([
        db.prepare("CREATE TABLE IF NOT EXISTS stats(k TEXT PRIMARY KEY,v INT)"),
        db.prepare("CREATE TABLE IF NOT EXISTS devices(bid TEXT PRIMARY KEY,first INT,last INT)"),
        db.prepare("INSERT INTO stats(k,v) VALUES('visits',1) ON CONFLICT(k) DO UPDATE SET v=v+1"),
        db.prepare("INSERT INTO devices(bid,first,last) VALUES(?,?,?) ON CONFLICT(bid) DO UPDATE SET last=excluded.last").bind(b.bid?(''+b.bid).slice(0,40):'?',t,t)
      ]);
      return J({ok:true});
    }
    if (path === 'counts') {
      // Public aggregate numbers only - no names, handles or per-user rows.
      const one=async(sql,args)=>{try{const st=db.prepare(sql);const r=args?await st.bind(...args).first():await st.first();return r?(+Object.values(r)[0]||0):0}catch(e){return 0}};
      let kv={};try{const krs=(await db.prepare('SELECT k,v FROM stats').all()).results;for(const r of krs)kv[r.k]=r.v}catch(e){}
      const tz='Africa/Cairo',d=new Date();
      const parts=(o)=>{const m={};for(const x of new Intl.DateTimeFormat('en-US',{timeZone:tz,hour12:false,...o}).formatToParts(d))m[x.type]=x.value;return m};
      const pd=parts({year:'numeric',month:'2-digit',day:'2-digit'});
      const pf=parts({year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});
      const off=Date.UTC(+pf.year,+pf.month-1,+pf.day,(+pf.hour)%24,+pf.minute,+pf.second)-d.getTime();
      const dayStart=Date.UTC(+pd.year,+pd.month-1,+pd.day)-off;
      const roomsToday=await one("SELECT COUNT(*) c FROM rooms r WHERE r.created>=? AND EXISTS(SELECT 1 FROM players p WHERE p.code=r.code AND p.pid=r.host AND p.bid IS NOT NULL)",[dayStart]);
      return J({registered:await one('SELECT COUNT(*) c FROM users'),rooms_today:roomsToday,rounds_played:await one('SELECT COUNT(*) c FROM matches'),shares:kv.shares||0,as_of:now()});
    }
    if (path === 'stats') {
      const key=env.STATS_KEY;
      if(!key||(q.key||'')!==key) return J({error:'not found'},404);
      const krs=(await db.prepare('SELECT k,v FROM stats').all()).results;
      const kv={}; for(const r of krs) kv[r.k]=r.v;
      const one=async(sql)=>{try{const r=await db.prepare(sql).first();return r?Object.values(r)[0]:null}catch(e){return null}};
      const recent=(await db.prepare('SELECT name,games,wins,points,created FROM users ORDER BY created DESC LIMIT 5').all()).results;
      return J({visits:kv.visits||0,rooms_created:kv.rooms||0,shares:kv.shares||0,joins:kv.joins||0,devices:await one('SELECT COUNT(*) c FROM devices'),registered:await one('SELECT COUNT(*) c FROM users'),guest_players:await one("SELECT COUNT(DISTINCT bid) c FROM players WHERE bid IS NOT NULL AND uid IS NULL"),last_room_at:await one('SELECT MAX(touched) t FROM rooms'),last_visit_at:await one('SELECT MAX(last) t FROM devices'),recent_users:recent});
    }
    if (path === 'sync') {
      const key=env.STATS_KEY; if(!key||(q.key||'')!==key) return J({error:'not found'},404);
      const rows=await db.prepare("SELECT code,match_id,status,attempts,last_attempt,last_error,delivered_at FROM do_sync WHERE status IN ('pending','failed') ORDER BY COALESCE(last_attempt,0) DESC LIMIT 100").all();
      return J({ok:true,count:rows.results.length,rows:rows.results});
    }
    if (path === 'sync-retry') {
      const key=env.STATS_KEY; if(!key||(q.key||'')!==key) return J({error:'not found'},404);
      const c=(''+(b.code||q.code||'')).toUpperCase(), m=(''+(b.match_id||q.match_id||''));
      if(!c||!m) return J({error:'code+match_id مطلوبين'},400);
      const r=await db.prepare("UPDATE do_sync SET status='pending', attempts=0, claim_at=NULL, claim_tok=NULL, last_attempt=NULL, last_error=NULL WHERE code=? AND match_id=? AND status IN ('pending','failed')").bind(c,m).run();
      syncLog({ev:'do_notify_manual_retry',code:c,match_id:m,changed:(r&&r.meta&&r.meta.changes)||0});
      return J({ok:true,changed:(r&&r.meta&&r.meta.changes)||0});
    }
    if (path === 'profile') {
      await db.prepare("CREATE TABLE IF NOT EXISTS profiles(bid TEXT PRIMARY KEY,name,photo,age,city,bio,gender,updated INT)").run();
      if (request.method === 'GET') {
        const pbid=(''+(q.bid||'')).slice(0,40); if(!pbid) return J({error:'حصل خطأ، حدّث الصفحة'},400);
        const row=await db.prepare('SELECT * FROM profiles WHERE bid=?').bind(pbid).first();
        return J({profile:row?{name:row.name,photo:row.photo,age:row.age,city:row.city,bio:row.bio,gender:row.gender}:null});
      }
      const pbid2=b.bid?(''+b.bid).slice(0,40):''; if(!pbid2) return J({error:'حصل خطأ، حدّث الصفحة'},400);
      const cl=(v,n)=>v==null?null:(''+v).slice(0,n);
      let photo=null;
      if(typeof b.photo==='string'&&b.photo==='') photo='';
      else if(typeof b.photo==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(b.photo)&&b.photo.length<30000) photo=b.photo;
      const gender=['m','f','x'].includes(b.gender)?b.gender:null;
      const age=(b.age==null||b.age==='')?null:Math.max(1,Math.min(99,parseInt(b.age)||0));
      if(photo===null){
        await db.prepare("INSERT INTO profiles(bid,name,age,city,bio,gender,updated) VALUES(?,?,?,?,?,?,?) ON CONFLICT(bid) DO UPDATE SET name=excluded.name,age=excluded.age,city=excluded.city,bio=excluded.bio,gender=excluded.gender,updated=excluded.updated").bind(pbid2,cl(b.name,30),age,cl(b.city,40),cl(b.bio,140),gender,now()).run();
      } else {
        await db.prepare("INSERT INTO profiles(bid,name,photo,age,city,bio,gender,updated) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(bid) DO UPDATE SET name=excluded.name,photo=excluded.photo,age=excluded.age,city=excluded.city,bio=excluded.bio,gender=excluded.gender,updated=excluded.updated").bind(pbid2,cl(b.name,30),photo===''?null:photo,age,cl(b.city,40),cl(b.bio,140),gender,now()).run();
      }
      // one picture for the account: an uploaded photo (or a deliberate removal) also lands on the
      // signed-in avatar, so the top bar, the settings dialog and the player row cannot disagree
      if(photo!==null){ try{ const uu=await userFrom(db,request); if(uu) await db.prepare('UPDATE users SET avatar=? WHERE id=?').bind(photo, uu.id).run(); }catch(e){} }
      return J({ok:true});
    }
    if (path === 'pcard') {
      // same rule as the board: a player's card carries stats only, never the account name or photo
      const row=await db.prepare('SELECT games,wins,points,streak,(SELECT name FROM results WHERE uid=users.id ORDER BY rowid DESC LIMIT 1) dname FROM users WHERE id=?').bind((''+(q.uid||'')).slice(0,80)).first();
      if(!row) return J({card:null});
      return J({card:{name:(''+(row.dname||'')).trim()||'لاعب',avatar:null,games:row.games,wins:row.wins,points:row.points,streak:row.streak||0}});
    }
    const sess = await userFrom(db,request);
    if (path === 'create') {
      if (b.gender!=null&&b.gender!==''&&b.gender!=='m'&&b.gender!=='f') return J({error:'اختار ولد أو بنت'},400);
      { const _bo = await budgetOpen(db, env, (b.pub || b.open) ? 'public' : 'private');
        if (!_bo.ok) { try{ console.log(JSON.stringify({ ev:'budget-close', why:_bo.why, spent:_bo.spent, cap:_bo.cap })); }catch(e){} return J({ error: BUDGET_MSG, budget: { spent: _bo.spent, cap: _bo.cap, why: _bo.why }, retryAt: '02:00' }, 429); } }
      if (await rl(db,'c:'+ipOf(request),200,600000)) return J({error:'استنى شوية وبعدين اعمل غرفة تانية'},429);
      if (b.bid && await rl(db,'cb:'+String(b.bid).slice(0,64),120,600000)) return J({error:'استنى شوية وبعدين اعمل غرفة تانية'},429);
      if (badText(b.name)) return J({error:'الاسم ده مش لائق، اختار غيره 🚫'},400);
      if (sess) { const olds=(await db.prepare("SELECT r.code FROM rooms r JOIN players p ON p.code=r.code AND p.pid=r.host WHERE p.uid=? AND r.phase!='closed'").bind(sess.id).all()).results; for (const o of olds) await closeRoom(db,o.code,'المضيف قفل الغرفة 👋'); }
      if (b.prev&&b.prev.code&&b.prev.pid) { const pc=(''+b.prev.code).toUpperCase(); const pr=await db.prepare('SELECT host FROM rooms WHERE code=?').bind(pc).first(); if (pr&&pr.host===b.prev.pid) await closeRoom(db,pc,'المضيف قفل الغرفة 👋'); }
      let code = rid(4); const pid = rid(10), t = now();
      if (b.wcode) { const wc=(''+b.wcode).trim().toUpperCase().replace(/\s+/g,'');
        if (!validCode(wc)) return J({error:'الكود 3-12 حرف أو رقم من غير مسافات'},400);
        if (badText(wc)) return J({error:'الكود ده مش لائق، جرب تاني 🚫'},400);
        const ex=await db.prepare('SELECT code FROM rooms WHERE code=?').bind(wc).first();
        if (ex) return J({error:'الكود ده متاخد، جرب تاني'},400);
        code=wc; }
      const old = t - 24*3600*1000;
      let doClean=true;
      try{ const st=await db.prepare("SELECT v FROM stats WHERE k='cl'").first(); doClean=!(st&&t-(+st.v)<600000); }catch(e){ doClean=true; }
      if(doClean){
      const dead=(await db.prepare("SELECT code FROM rooms WHERE (phase='closed' AND touched<?) OR (touched<? AND NOT EXISTS(SELECT 1 FROM players p WHERE p.code=rooms.code AND (p.bot IS NULL OR p.bot=0) AND p.last_seen>?)) LIMIT 60").bind(t-7200000,t-43200000,t-180000).all()).results.map(r=>r.code);
      for (let i=0;i<dead.length;i+=20){const chunk=dead.slice(i,i+20),ph=chunk.map(()=>'?').join(',');await db.batch([db.prepare('DELETE FROM strokes WHERE code IN ('+ph+')').bind(...chunk),db.prepare('DELETE FROM msgs WHERE code IN ('+ph+')').bind(...chunk),db.prepare('DELETE FROM players WHERE code IN ('+ph+')').bind(...chunk),db.prepare('DELETE FROM rooms WHERE code IN ('+ph+')').bind(...chunk)]);await db.prepare('DELETE FROM aliases WHERE o IN ('+ph+') OR n IN ('+ph+')').bind(...chunk,...chunk).run();}
      await db.batch([db.prepare('DELETE FROM strokes WHERE code IN (SELECT code FROM rooms WHERE touched<?)').bind(old),db.prepare('DELETE FROM msgs WHERE code IN (SELECT code FROM rooms WHERE touched<?)').bind(old),db.prepare('DELETE FROM players WHERE code IN (SELECT code FROM rooms WHERE touched<?)').bind(old),db.prepare('DELETE FROM rooms WHERE touched<?').bind(old),db.prepare('DELETE FROM pend WHERE t<?').bind(old),db.prepare('DELETE FROM authtok WHERE t<?').bind(old)]);
      try{ await db.prepare("INSERT INTO stats(k,v) VALUES('cl',?) ON CONFLICT(k) DO UPDATE SET v=?").bind(t,t).run(); }catch(e){}
      }
      const mode = MODES.includes(b.mode)?b.mode:'classic';
      let custom=null; if(Array.isArray(b.words)){let ws=[...new Set(b.words.slice(0,500).map(w=>(w||'').toString().replace(/[<>]/g,'').trim().slice(0,32)).filter(Boolean))].slice(0,200); ws=ws.filter(w=>!badText(w)); if(ws.length>=3) custom=JSON.stringify(ws); if(b.only&&ws.length<10) b.only=false;}
      const rounds = Math.min(5, Math.max(1, +b.rounds || 3)), secs = b.mode==='speed'?45:Math.min(120, Math.max(45, +b.secs || 80));
      const pub = b.pub===false?0:1;
      if (pub) { const pc2=await db.prepare("SELECT COUNT(*) c FROM rooms WHERE pub=1 AND phase!='closed'").first(); if (pc2&&pc2.c>=40) return J({error:'الغرف العامة مليانة دلوقتي، اعملها خاصة 🙏'},400); }
      let rname=(b.rname||'').toString().replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,24);
      if (rname&&badText(rname)) return J({error:'اسم الغرفة ده مش لائق، جرب تاني 🚫'},400);
      if (!rname) rname=('غرفة '+cleanName(b.name)).slice(0,24);
      const cb=[db.prepare('INSERT INTO rooms(code,host,phase,rounds,secs,turn,ord,used,ver,created,touched,mode,custom,custom_only,pub,rname) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(code,pid,'lobby',rounds,secs,-1,'[]','[]',1,t,t,mode,custom,custom&&b.only?1:0,pub,rname),
        db.prepare('INSERT INTO players(code,pid,name,score,seq,last_seen,got,gained,uid,bid) VALUES(?,?,?,?,?,?,?,?,?,?)').bind(code,pid,cleanName(b.name),0,1,t,-1,0,sess?sess.id:null,(!isTest&&b.bid)?(''+b.bid).slice(0,40):null)];
      cb.push(db.prepare('UPDATE players SET gender=? WHERE code=? AND pid=?').bind((b.gender==='m'||b.gender==='f')?b.gender:null,code,pid));
      if(!isTest)cb.push(db.prepare("INSERT INTO stats(k,v) VALUES('rooms',1) ON CONFLICT(k) DO UPDATE SET v=v+1"));
      await db.batch(cb);
      await ensureDevCol(db);
      await ensureBotnCol(db);
      const devNew = (b.devsec||'').toString().slice(0,64) || devId();
      await db.prepare('UPDATE players SET devsec=? WHERE code=? AND pid=?').bind(devNew,code,pid).run();
      // the host needs a socket token too: without it the drawer can never authenticate,
      // so the room is never initialised and every connection dies on the hello deadline
      return J({code,pid,tok:await mkTok(env,code,pid),devsec:devNew});
    }
    if (path === 'join') {
      { const _jcode = sv(b.code).toUpperCase();   /* code is declared further down: no TDZ here */
        const _jr = await db.prepare('SELECT pub FROM rooms WHERE code=?').bind(_jcode).first();
        const _kind = (_jr && _jr.pub) ? 'public' : 'join';
        const _bo = await budgetOpen(db, env, _kind);
        if (!_bo.ok && _bo.why !== 'newrooms') { try{ console.log(JSON.stringify({ ev:'budget-close', where:'join', why:_bo.why, spent:_bo.spent, cap:_bo.cap })); }catch(e){} return J({ error: BUDGET_MSG, budget: { spent: _bo.spent, cap: _bo.cap, why: _bo.why }, retryAt: '02:00' }, 429); } }

      if (await rl(db,'j:'+ipOf(request),80,300000)) return J({error:'محاولات كتير، استنى شوية'},429);
      if (await rl(db,'jr:'+ipOf(request)+':'+((b.code||'')+'').toUpperCase(),30,60000)) return J({error:'محاولات كتير على الغرفة دي، استنى دقيقة'},429);
      if (b.gender!=null&&b.gender!==''&&b.gender!=='m'&&b.gender!=='f') return J({error:'اختار ولد أو بنت'},400);
      if (badText(b.name)) return J({error:'الاسم ده مش لائق، اختار غيره 🚫'},400);
      let code = sv(b.code).toUpperCase();
      // speed v1: one batch for the rate-limit write, room, alias, existing-player checks, count and names
      const bidv = b.bid ? (''+b.bid).slice(0,40) : null;
      const t0j = now();
      const jb = await db.batch([
        db.prepare('SELECT * FROM rooms WHERE code=?').bind(code),
        db.prepare('SELECT n FROM aliases WHERE o=?').bind(code),
        b.pid ? db.prepare('SELECT pid FROM players WHERE code=? AND pid=?').bind(code,b.pid) : db.prepare('SELECT 1 AS pid WHERE 0'),
        bidv ? db.prepare('SELECT pid FROM players WHERE code=? AND bid=?').bind(code,bidv) : db.prepare('SELECT 1 AS pid WHERE 0'),
        db.prepare('SELECT COUNT(*) c, MAX(seq) m FROM players WHERE code=?').bind(code),
        db.prepare('SELECT name FROM players WHERE code=?').bind(code)]);
      if ((b.gender==='m'||b.gender==='f')&&bidv) { try{ await db.prepare('UPDATE players SET gender=? WHERE code=? AND bid=?').bind(b.gender,code,bidv).run(); }catch(e){} }
      let room = (jb[0].results||[])[0]||null;
      let jpid = (jb[2].results||[])[0]||null, jbid = (jb[3].results||[])[0]||null, jcnt = (jb[4].results||[])[0]||{c:0,m:0}, jnames = (jb[5].results||[]).map(r=>r.name);
      if (!room) { const al=(jb[1].results||[])[0]; if (al) { code=al.n; const j2=await db.batch([db.prepare('SELECT * FROM rooms WHERE code=?').bind(code),b.pid ? db.prepare('SELECT pid FROM players WHERE code=? AND pid=?').bind(code,b.pid) : db.prepare('SELECT 1 AS pid WHERE 0'),bidv ? db.prepare('SELECT pid FROM players WHERE code=? AND bid=?').bind(code,bidv) : db.prepare('SELECT 1 AS pid WHERE 0'),db.prepare('SELECT COUNT(*) c, MAX(seq) m FROM players WHERE code=?').bind(code),db.prepare('SELECT name FROM players WHERE code=?').bind(code)]); room=(j2[0].results||[])[0]||null; jpid=(j2[1].results||[])[0]||null; jbid=(j2[2].results||[])[0]||null; jcnt=(j2[3].results||[])[0]||{c:0,m:0}; jnames=(j2[4].results||[]).map(r=>r.name); } }
      if (!room) { if (await rl(db,'jf:'+ipOf(request),15,300000)) return J({error:'محاولات كتير، استنى شوية'},429); return J({error:'الغرفة مش موجودة'},404); }
      if (b.pid) {
        if (!jpid) return J({error:'المقعد مش موجود',code:'seat_gone'},404);
        const devIn = (b.devsec||'').toString().slice(0,64);
        const drow = await getDev(db, code, b.pid);
        if (!drow) return J({error:'المقعد مش موجود',code:'seat_gone'},404);
        if (drow.bot) return J({error:'مش في الغرفة',code:'bot'},403);
        const devHave = drow.dev;
        if (devHave) {
          /* The device secret is the seat's lock; pid is public and never opens it. A browser that
             holds no secret is told so in a code the client can act on (session_required) instead of
             being handed a dead error, and a wrong secret changes nothing at all. */
          if (!devIn) return J({error:'الجلسة محتاجة تأكيد',code:'session_required'},401);
          if (devIn !== devHave) return J({error:'الجلسة مش متطابقة',code:'devsec_mismatch'},403);
        } else {
          /* legacy row from before the device secret existed: adopt this browser once, then it is bound */
          await ensureDevCol(db);
          const devBind = devIn || devId();
          await db.prepare('UPDATE players SET devsec=? WHERE code=? AND pid=?').bind(devBind,code,b.pid).run();
          await db.prepare('UPDATE players SET last_seen=? WHERE code=? AND pid=?').bind(now(),code,b.pid).run();
          return J({code,pid:b.pid,devsec:devBind,tok:await mkTok(env,code,b.pid),migrated:true});
        }
        await db.prepare('UPDATE players SET last_seen=? WHERE code=? AND pid=?').bind(now(),code,b.pid).run();
        return J({code,pid:b.pid,devsec:devHave,tok:await mkTok(env,code,b.pid)});
      }
      if (sess) { const p2 = await db.prepare('SELECT pid FROM players WHERE code=? AND uid=?').bind(code,sess.id).first(); if (p2) { await db.prepare('UPDATE players SET last_seen=? WHERE code=? AND pid=?').bind(now(),code,p2.pid).run(); return J({code,pid:p2.pid,rejoined:true,tok:await mkTok(env,code,p2.pid)}); } }
      if (b.bid) { const p3 = jbid; if (p3) { await db.prepare('UPDATE players SET last_seen=? WHERE code=? AND pid=?').bind(now(),code,p3.pid).run(); return J({code,pid:p3.pid,rejoined:true,tok:await mkTok(env,code,p3.pid)}); } }
      /* public rooms admit instantly: a player who taps a room in the public list goes straight in
         (the host used to have to approve, and a host who was not watching left everyone waiting).
         The pend/admit path stays for any room that is not public. */
      const cnt = jcnt;
      if (cnt.c >= 10) return J({error:'الغرفة مليانة (10 لاعبين)'},400);
      try{ const hr=await db.prepare('SELECT uid,bid FROM players WHERE code=? AND pid=?').bind(code,room.host).first(); const hid=hr&&(hr.uid||hr.bid), jid=(sess&&sess.id)||(!isTest&&b.bid?(''+b.bid).slice(0,40):''); if(hid&&jid){ const bk=await db.prepare('SELECT 1 x FROM blocks WHERE a=? AND b=?').bind(hid,jid).first(); if(bk) return J({error:'مش متاح تدخل الغرفة دي'},403); } }catch(e){}
      const pid = rid(10);
      const nm = (()=>{ const name=cleanName(b.name); let n=name,i=2; while(jnames.includes(n)) n=name+' '+(i++); return n; })();
      const joinStmts = () => [
        db.prepare('INSERT INTO players(code,pid,name,score,seq,last_seen,got,gained,team,uid,bid) VALUES(?,?,?,?,?,?,?,?,?,?,?)').bind(code,pid,nm,0,(cnt.m||0)+1,now(),-1,0,cnt.c%2,sess?sess.id:null,(!isTest&&b.bid)?(''+b.bid).slice(0,40):null)
        ,db.prepare('UPDATE players SET gender=? WHERE code=? AND pid=?').bind((b.gender==='m'||b.gender==='f')?b.gender:null,code,pid)
      ].concat(isTest?[]:[db.prepare("INSERT INTO stats(k,v) VALUES('joins',1) ON CONFLICT(k) DO UPDATE SET v=v+1")]).concat([
        db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'sys','',nm,room.phase==='lobby'?'دخل الغرفة':'دخل الغرفة — هيلعب من الجولة الجاية',-2,now())]);
      // one round trip
      await db.batch(joinStmts());
      await ensureDevCol(db);
      const devJ = (b.devsec||'').toString().slice(0,64) || devId();
      await db.prepare('UPDATE players SET devsec=? WHERE code=? AND pid=?').bind(devJ,code,pid).run();
      // two simultaneous joins can both read the same name list; settle the duplicate after the insert
      try {
        const dup=await db.prepare('SELECT COUNT(*) c FROM players WHERE code=? AND name=?').bind(code,nm).first();
        if (dup && dup.c>1) {
          const base=2+(parseInt(pid.replace(/[^0-9A-Z]/g,'').slice(0,4),36)%89);
          let nm2=nm+' '+base;
          for(let k=0;k<40;k++){ const o=await db.prepare('SELECT COUNT(*) c FROM players WHERE code=? AND name=? AND pid<>?').bind(code,nm2,pid).first(); if(!o||!o.c)break; nm2=nm+' '+(base+k+1); }
          await db.prepare('UPDATE players SET name=? WHERE code=? AND pid=?').bind(nm2,code,pid).run();
        }
      } catch(e) {}
      return J({code,pid,tok:await mkTok(env,code,pid),devsec:devJ});
    }
    let code = sv(b.code||q.code).toUpperCase(); const pid = sv(b.pid||q.pid);
    const hTok = request.headers.get('x-dg-tok') || '';
    if (!code || !pid || !['start','stroke','guess','poll','choose','react','typing','kick','close','recode','settings','bot','peek','admit','setav','setname','finish','rtc','freq','fresp','freqs','pinfo','block','unblock','blocks','setg','botlvl','tick','ticket','doinit','dodelta','dostroke'].includes(path)) return J({error:'not found'},404);
    if (path === 'tick') {
      /* internal only: the room worker's alarm calls this once a second and pushes the result
         down every socket, so no player has to poll for state. */
      const _ik = String(env.DG_SIG || '');
      if (!_ik || request.headers.get('x-dg-internal') !== '1' || request.headers.get('x-dg-key') !== _ik) return J({error:'not found'},404);
      try { await budgetAdd(db, Math.max(1, Math.min(60, +b.n || 1))); } catch (e) {}
      const rr = await db.prepare('SELECT host FROM rooms WHERE code=?').bind(code).first();
      if (!rr || !rr.host) return J({error:'no room'},404);
      const presp = await pollHandler(db, env, code, rr.host, {}, env);
      const pj = await presp.json();
      if (!pj || pj.error) return J({error:(pj&&pj.error)||'state'},404);
      delete pj.me;
      return J({ok:true, state:pj});
    }
    if (path === 'poll') return await pollHandler(db, env, code, pid, q, sv(b.tok)||hTok);
    let me, room, plist0=null;
    { const wantP=(path==='poll');
      const c0=await db.batch([db.prepare('SELECT n FROM aliases WHERE o=?').bind(code),db.prepare('SELECT * FROM players WHERE code=? AND pid=?').bind(code,pid),db.prepare('SELECT * FROM rooms WHERE code=?').bind(code)].concat(wantP?[db.prepare('SELECT pid,name,score,got,gained,last_seen,seq,dpts,fastms,team,typing_at,bot,uid,botat,gender,(av LIKE \'data:image/%\') hasav FROM players WHERE code=? ORDER BY seq').bind(code)]:[]));
      const al=(c0[0].results||[])[0];
      if (al) { code=al.n; const c1=await db.batch([db.prepare('SELECT * FROM players WHERE code=? AND pid=?').bind(code,pid),db.prepare('SELECT * FROM rooms WHERE code=?').bind(code)].concat(wantP?[db.prepare('SELECT pid,name,score,got,gained,last_seen,seq,dpts,fastms,team,typing_at,bot,uid,botat,gender,(av LIKE \'data:image/%\') hasav FROM players WHERE code=? ORDER BY seq').bind(code)]:[])); me=(c1[0].results||[])[0]||null; room=(c1[1].results||[])[0]||null; if(wantP) plist0=c1[2].results; }
      else { me=(c0[1].results||[])[0]||null; room=(c0[2].results||[])[0]||null; if(wantP) plist0=c0[3].results; } }
    if (path === 'rtc') {
      /* voice signaling relay: WebRTC offers/answers/ICE between players of the same room.
         The WebSocket hello is rejected by the room worker (ROOM_NOT_INITIALIZED), so signaling
         rides the same HTTP surface as the rest of the game. Envelopes are addressed to one pid,
         read once, and swept after a minute. */
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      await db.prepare("CREATE TABLE IF NOT EXISTS rtc(id INTEGER PRIMARY KEY AUTOINCREMENT,code TEXT,f TEXT,t TEXT,k TEXT,d TEXT,ts INT)").run();
      if (request.method === 'GET') {
        const since=+(q.since||0)||0;
        const rows=await db.prepare('SELECT id,f,k,d FROM rtc WHERE code=? AND t=? AND id>? ORDER BY id LIMIT 40').bind(code,pid,since).all();
        const list=rows.results||[];
        const sweep=[db.prepare('DELETE FROM rtc WHERE code=? AND ts<?').bind(code,now()-60000)];
        if (list.length) { try { await db.batch(list.map(r=>db.prepare('DELETE FROM rtc WHERE id=?').bind(r.id)).concat(sweep)); } catch(e) {} }
        else { try { await db.batch(sweep); } catch(e) {} }
        return J({ok:true,msgs:list.map(r=>({id:r.id,f:r.f,k:r.k,d:r.d})),max:list.length?list[list.length-1].id:since});
      }
      const to=(''+(b.to||'')).slice(0,24), k=(''+(b.kind||'')).slice(0,10), d=(''+(b.data||'')).slice(0,3000);
      if (!to || to===pid || !['offer','answer','cand','bye','mute','unmute'].includes(k)) return J({ok:false},400);
      const t0=now();
      const cnt=await db.prepare('SELECT COUNT(*) c FROM rtc WHERE code=? AND f=? AND ts>?').bind(code,pid,t0-10000).first();
      if (cnt && cnt.c>80) return J({ok:false,limited:true},429);
      await db.batch([
        db.prepare('INSERT INTO rtc(code,f,t,k,d,ts) VALUES(?,?,?,?,?,?)').bind(code,pid,to,k,d,t0),
        db.prepare('DELETE FROM rtc WHERE code=? AND ts<?').bind(code,t0-60000)
      ]);
      return J({ok:true});
    }
    if (path === 'freq' || path === 'fresp' || path === 'freqs') {
      /* friendship between two durable identities (account id when signed in, else the device bid).
         It lives in the room Durable Object, not D1, and survives the room. */
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      const A = (me&&(me.uid||me.bid))||null;
      if(!A) return J({ok:true,friends:[],reqs:[],nodev:true});
      const isFr=async(a,b2)=>{ const r=await db.prepare('SELECT 1 x FROM friends WHERE a=? AND b=?').bind(a,b2).first(); return !!r };
      const isBl=async(a,b2)=>{ const r=await db.prepare('SELECT 1 x FROM blocks WHERE a=? AND b=?').bind(a,b2).first(); return !!r };
      if (path === 'freqs') {
        const ps=(await db.prepare('SELECT pid,uid,bid FROM players WHERE code=?').bind(code).all()).results||[];
        const fl=(await db.prepare('SELECT b FROM friends WHERE a=?').bind(A).all()).results.map(r=>r.b);
        const bl=(await db.prepare('SELECT b FROM blocks WHERE a=?').bind(A).all()).results.map(r=>r.b);
        const fr=ps.filter(p=>p.pid!==pid&&fl.includes(p.uid||p.bid)).map(p=>p.pid);
        const blp=ps.filter(p=>p.pid!==pid&&bl.includes(p.uid||p.bid)).map(p=>p.pid);
        const rq=(await db.prepare("SELECT id,f,fn,ts FROM freqs WHERE t=? AND st='w' AND ts>? ORDER BY id DESC LIMIT 8").bind(A,now()-3600000).all()).results;
        return J({ok:true,friends:fr,blocked:blp,reqs:rq.map(r=>({id:r.id,n:r.fn||'',t:r.ts}))});
      }
      if (path === 'freq') {
        const target=(''+(b.target||'')).slice(0,24);
        if(!target||target===pid) return J({ok:false},400);
        const tp=await db.prepare('SELECT pid,name,uid,bid,bot FROM players WHERE code=? AND pid=?').bind(code,target).first();
        if(!tp) return J({error:'اللاعب مش في الغرفة'},404);
        if(tp.bot) return J({error:'مينفعش تعمل ده مع بوت'},400);
        const B=tp.uid||tp.bid; if(!B) return J({error:'اللاعب ده مش متاح للصداقة'},400);
        if(await isBl(A,B)) return J({error:'انت عامل بلوك للاعب ده'},403);
        if(await isBl(B,A)) return J({ok:true});
        if(await isFr(A,B)) return J({ok:true,already:true});
        const cnt=await db.prepare('SELECT COUNT(*) c FROM freqs WHERE f=? AND ts>?').bind(A,now()-60000).first();
        if(cnt&&cnt.c>10) return J({ok:false,limited:true},429);
        const ex=await db.prepare("SELECT id FROM freqs WHERE f=? AND t=? AND st='w'").bind(A,B).first();
        if(ex) return J({ok:true,pending:true});
        await db.prepare('INSERT INTO freqs(code,f,t,fn,tn,st,ts) VALUES(?,?,?,?,?,?,?)').bind(code,A,B,(me&&me.name)||'',tp.name||'','w',now()).run();
        return J({ok:true});
      }
      const id=+(b.id||0)||0, yes=!!b.accept;
      const rq=await db.prepare("SELECT * FROM freqs WHERE id=? AND t=? AND st='w'").bind(id,A).first();
      if(!rq) return J({error:'الطلب مش موجود'},404);
      const t0=now();
      if(yes){
        if(await isBl(A,rq.f)||await isBl(rq.f,A)) return J({error:'مش متاح'},403);
        await db.batch([
          db.prepare("UPDATE freqs SET st='y' WHERE id=?").bind(id),
          db.prepare('INSERT OR IGNORE INTO friends(a,b,bn,ts) VALUES(?,?,?,?)').bind(rq.f,A,(me&&me.name)||'',t0),
          db.prepare('INSERT OR IGNORE INTO friends(a,b,bn,ts) VALUES(?,?,?,?)').bind(A,rq.f,rq.fn||'',t0)
        ]);
        return J({ok:true,friends:true});
      }
      await db.prepare("UPDATE freqs SET st='n' WHERE id=?").bind(id).run();
      return J({ok:true,friends:false});
    }
    if (path === 'setg') {
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      if (b.gender!=='m'&&b.gender!=='f') return J({error:'اختار ولد أو بنت'},400);
      await db.prepare('UPDATE players SET gender=? WHERE code=? AND pid=?').bind(b.gender,code,pid).run();
      return J({ok:true});
    }
    if (path === 'pinfo' || path === 'block' || path === 'unblock' || path === 'blocks') {
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      const A = (me&&(me.uid||me.bid))||null;
      if(!A) return J({ok:false,nodev:true},400);
      if (path === 'blocks') {
        const rows=(await db.prepare('SELECT rowid id,bn FROM blocks WHERE a=? ORDER BY ts DESC LIMIT 100').bind(A).all()).results||[];
        return J({ok:true,blocks:rows.map(r=>({id:r.id,n:r.bn||''}))});
      }
      if (path === 'unblock') {
        await db.prepare('DELETE FROM blocks WHERE a=? AND rowid=?').bind(A,+(b.id||0)||0).run();
        return J({ok:true});
      }
      const target=(''+(b.target||'')).slice(0,24);
      const tp=await db.prepare('SELECT pid,name,uid,bid,bot,gender FROM players WHERE code=? AND pid=?').bind(code,target).first();
      if(!tp) return J({error:'اللاعب مش في الغرفة'},404);
      const B=tp.uid||tp.bid;
      if (path === 'block') {
        if(tp.pid===pid||tp.bot||!B) return J({ok:false},400);
        const t0=now();
        await db.batch([
          db.prepare('INSERT OR REPLACE INTO blocks(a,b,bn,ts) VALUES(?,?,?,?)').bind(A,B,tp.name||'',t0),
          db.prepare('DELETE FROM friends WHERE (a=? AND b=?) OR (a=? AND b=?)').bind(A,B,B,A),
          db.prepare("DELETE FROM freqs WHERE st='w' AND ((f=? AND t=?) OR (f=? AND t=?))").bind(A,B,B,A)
        ]);
        let kicked=false;
        if(room.host===pid){ await db.prepare('DELETE FROM players WHERE code=? AND pid=?').bind(code,tp.pid).run(); try{await revokeDo(env,code,tp.pid)}catch(e){} kicked=true; }
        return J({ok:true,kicked});
      }
      /* pinfo: what a player card shows */
      let pr=null; try{ if(tp.bid) pr=await db.prepare('SELECT age,city,bio,gender FROM profiles WHERE bid=?').bind(tp.bid).first(); }catch(e){}
      const fr=B?await db.prepare('SELECT 1 x FROM friends WHERE a=? AND b=?').bind(A,B).first():null;
      const pe=B?await db.prepare("SELECT 1 x FROM freqs WHERE f=? AND t=? AND st='w'").bind(A,B).first():null;
      const bl=B?await db.prepare('SELECT 1 x FROM blocks WHERE a=? AND b=?').bind(A,B).first():null;
      return J({ok:true,g:tp.gender||(pr&&pr.gender==='m'||pr&&pr.gender==='f'?pr.gender:''),age:(pr&&pr.age)||null,city:(pr&&pr.city)||'',bio:(pr&&pr.bio)||'',friend:!!fr,pending:!!pe,blocked:!!bl,bot:!!tp.bot,self:tp.pid===pid});
    }
    if (path === 'ticket') {
      /* same-origin door to this deployment's own room worker. The page used to call the preview
         worker's /do/ticket directly from production, which crossed environments. */
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      if (!env.ROOMS) return J({error:'no rooms binding'},503);
      try{
        const stub=env.ROOMS.get(env.ROOMS.idFromName(code));
        const r=await stub.fetch('https://do/ticket?code='+encodeURIComponent(code),{method:'POST',headers:{'x-dg-pid':pid,'x-dg-tok':b.tok||hTok}});
        return new Response(await r.text(),{status:r.status,headers:{'content-type':'application/json'}});
      }catch(e){ return J({error:'ticket failed'},502); }
    }
    if (path === 'doinit') {
      /* the drawer's round start must reach this deployment's own room worker. The page used to
         call the worker directly, which production could not do, so no DO room ever existed and
         the socket hello answered ROOM_NOT_INITIALIZED. */
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      if (!env.ROOMS) return J({error:'no rooms binding'},503);
      try{
        const stub=env.ROOMS.get(env.ROOMS.idFromName(code));
        const r=await stub.fetch('https://do/init?code='+encodeURIComponent(code),{method:'POST',headers:{'content-type':'application/json','x-dg-pid':pid,'x-dg-tok':b.tok||hTok},body:JSON.stringify({secs:b.secs||600})});
        return new Response(await r.text(),{status:r.status,headers:{'content-type':'application/json'}});
      }catch(e){ return J({error:'init failed'},502); }
    }
    if (path === 'dodelta' || path === 'dostroke') {
      /* the socket's REST fallback, same origin. Without this the client's fallback path pointed at
         the worker host directly and simply 404'd on production. */
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      if (!env.ROOMS) return J({error:'no rooms binding'},503);
      try{
        const stub=env.ROOMS.get(env.ROOMS.idFromName(code));
        const hdr={'x-dg-pid':pid,'x-dg-tok':b.tok||hTok,'content-type':'application/json'};
        let r;
        if (path === 'dodelta') {
          r = await stub.fetch('https://do/delta?code='+encodeURIComponent(code)+'&since='+(+(q.since||0)||0),{headers:hdr});
        } else {
          if (b.items!==undefined && !Array.isArray(b.items)) return J({error:'items لازم تكون مصفوفة'},400);
          r = await stub.fetch('https://do/stroke?code='+encodeURIComponent(code),{method:'POST',headers:hdr,body:JSON.stringify({cid:b.cid,items:Array.isArray(b.items)?b.items:[]})});
        }
        return new Response(await r.text(),{status:r.status,headers:{'content-type':'application/json'}});
      }catch(e){ return J({error:'do failed'},502); }
    }
    if (path === 'setav') {
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      const av=(b.av==null?'':(''+b.av));
      if (av&&(!/^data:image\/(png|jpeg|jpg|webp);base64,/.test(av)||av.length>140000)) return J({error:'الصورة مش مظبوطة، جرب غيرها'},400);
      await db.batch([db.prepare('UPDATE players SET av=? WHERE code=? AND pid=?').bind(av||null,code,pid),db.prepare('UPDATE rooms SET ver=ver+1 WHERE code=?').bind(code)]);
      return J({ok:true});
    }
    if (!me) return J({error:'مش في الغرفة'},403);
    if (path === 'setname') {
      // rename inside the room: the room row is the only place other players read the name from
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      const nm = await uniq(db, code, cleanName(b.name||''));
      await db.batch([db.prepare('UPDATE players SET name=? WHERE code=? AND pid=?').bind(nm,code,pid),
                      db.prepare('UPDATE rooms SET ver=ver+1 WHERE code=?').bind(code)]);
      return J({ok:true,name:nm});
    }
    if (path === 'start') {
      if (room.host !== pid) {
        if (room.phase === 'done') {
          try{await db.prepare('ALTER TABLE rooms ADD COLUMN poke TEXT').run()}catch(e){}
          try{await db.prepare('UPDATE rooms SET poke=? WHERE code=?').bind(pid+'|'+now(),code).run()}catch(e){}
          return J({poke:true});
        }
        return J({error:'المضيف بس يبدأ'},403);
      }
      if (room.phase !== 'lobby' && room.phase !== 'done') return J({ok:true});
      const ps = (await db.prepare('SELECT pid,bot FROM players WHERE code=? AND (last_seen>? OR bot=1) ORDER BY seq').bind(code,now()-90000).all()).results;
      /* a bot that cannot draw must never take a drawer slot: skipping it only when advancing
         turns left the first turn of a match dead in proverb/scene/speed rooms. */
      const ordPids = ps.filter(p=>!p.bot||botCanDraw(room)).map(p=>p.pid);
      if (ps.length < 2) return J({error:'محتاج لاعبين اتنين على الأقل'},400);
      try{await db.prepare('ALTER TABLE rooms ADD COLUMN match_no INTEGER DEFAULT 0').run()}catch(e){}
      await db.batch([
        db.prepare('UPDATE players SET score=0,got=-1,gained=0,dpts=0,fastms=0 WHERE code=?').bind(code),
        db.prepare('DELETE FROM strokes WHERE code=?').bind(code),
        db.prepare('DELETE FROM msgs WHERE code=?').bind(code),
        db.prepare("UPDATE rooms SET ord=?,used='[]',turn=-1,phase='reveal',reveal_end=?,ver=ver+1,match_no=COALESCE(match_no,0)+1 WHERE code=?").bind(JSON.stringify(ordPids.length?ordPids:ps.map(p=>p.pid)),now(),code)]);
      try{await db.prepare('UPDATE rooms SET poke=NULL WHERE code=?').bind(code).run()}catch(e){}
      await tick(db, code, null, env);
      return J({ok:true});
    }
    if (path === 'choose') {
      await tick(db, code, null, env); room = await db.prepare('SELECT * FROM rooms WHERE code=?').bind(code).first();
      const ord = JSON.parse(room.ord);
      if (room.phase!=='choosing' || ord[room.turn % ord.length]!==pid) return J({ok:false});
      const opts = JSON.parse(room.opts); const w = opts[Math.min(2,Math.max(0,+b.i||0))];
      await startDrawing(db, code, room, w, now());
      return J({ok:true});
    }
    if (path === 'kick') { if (room.host!==pid || !(await chkTok(db,env,code,pid,b.tok||hTok))) return J({error:'المضيف بس'},403); if (b.target===pid) return J({ok:false}); await db.prepare('DELETE FROM players WHERE code=? AND pid=?').bind(code,b.target).run(); const rv=await revokeDo(env,code,b.target); return J({ok:true,revoked:rv.state}); }
    if (path === 'peek') { return J({ok:true,host:room.host===pid,phase:room.phase}); }
    if (path === 'finish') {
      await tick(db, code, null, env); room = await db.prepare('SELECT * FROM rooms WHERE code=?').bind(code).first();
      if (!room) return J({error:'not found'},404);
      // Any player in the room can record the finished match, not only the host: the host may have
      // closed the page. The write is idempotent and pinned to the match frozen at the transition.
      if (!(await chkTok(db,env,code,pid,b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      if (room.phase !== 'done') return J({error:'not done',phase:room.phase},409);
      const crash = (env.DG_CRASH_AT === 'after-d1') && (request.headers.get('x-dg-crash') === 'after-d1');
      // Recording a finished match must never break the game for the players. If the database is
      // missing the match tables (a schema that has not been migrated yet) we say so plainly
      // instead of throwing a 500 into the middle of the end-of-match screen.
      try {
        const snapNo = room.match_id ? (+String(room.match_id).split(':').pop() || 0) : 0;
        const fm = await finishMatch(db, code, { match_no: snapNo || +room.match_no || 1, rounds: room.rounds }, now(), crash, env);
        const doRes = await syncDo(db, env, code, fm.matchId, 'finish');
        if (fm.created) await rebuildUsers(db);
        const mk = await db.prepare('SELECT match_id,match_no,ended_at,players FROM matches WHERE code=? AND match_id=?').bind(code, fm.matchId).first();
        const rs = await db.prepare('SELECT pid,name,uid,score,won FROM results WHERE code=? AND match_id=? ORDER BY pid').bind(code, fm.matchId).all();
        return J({ ok:true, results_saved:true, match:mk, do:{ synced: doRes.state==='delivered', status: doRes.state, attempt: doRes.attempt||null, error: doRes.error||null }, results:rs.results });
      } catch (e) {
        return J({ ok:true, results_saved:false, reason:'schema', error:String((e&&e.message)||e).slice(0,120) });
      }
    }
    if (path === 'admit') {
      if (room.host!==pid || !(await chkTok(db,env,code,pid,b.tok||hTok))) return J({error:'المضيف بس'},403);
      const tp=(b.target||'').toString();
      const pd=await db.prepare("SELECT name FROM pend WHERE code=? AND pid=? AND status='w'").bind(code,tp).first();
      if (!pd) return J({ok:true});
      if (b.ok) {
        const cnt=await db.prepare('SELECT COUNT(*) c, MAX(seq) m FROM players WHERE code=?').bind(code).first();
        if (cnt.c>=10) { await db.prepare("UPDATE pend SET status='no' WHERE code=? AND pid=?").bind(code,tp).run(); return J({error:'الغرفة مليانة (10 لاعبين)'},400); }
        const nm=await uniq(db,code,pd.name||'لاعب');
        await db.batch([db.prepare('INSERT INTO players(code,pid,name,score,seq,last_seen,got,gained,team,uid,bid) VALUES(?,?,?,?,?,?,?,?,?,NULL,NULL)').bind(code,tp,nm,0,(cnt.m||0)+1,now(),-1,0,cnt.c%2),
          db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'sys','',nm,'دخل الغرفة',-2,now()),
          db.prepare('DELETE FROM pend WHERE code=? AND pid=?').bind(code,tp)]);
      } else { await db.prepare("UPDATE pend SET status='no' WHERE code=? AND pid=?").bind(code,tp).run(); }
      return J({ok:true});
    }
    if (path === 'close') {
      if (room.host!==pid || !(await chkTok(db,env,code,pid,b.tok||hTok))) return J({error:'المضيف بس'},403);
      await closeRoom(db,code,'المضيف قفل الغرفة 👋');
      return J({ok:true});
    }
    if (path === 'recode') {
      if (room.host!==pid || !(await chkTok(db,env,code,pid,b.tok||hTok))) return J({error:'المضيف بس'},403);
      const nc=(b.ncode||'').toString().trim().toUpperCase().replace(/\s+/g,'');
      if (!validCode(nc)) return J({error:'الكود 3-12 حرف أو رقم من غير مسافات'},400);
      if (badText(nc)) return J({error:'الكود ده مش لائق، جرب تاني 🚫'},400);
      if (nc!==code) {
        const ex=await db.prepare('SELECT code FROM rooms WHERE code=?').bind(nc).first();
        if (ex) return J({error:'الكود ده متاخد، جرب تاني'},400);
        await db.batch([
          db.prepare('INSERT OR REPLACE INTO aliases(o,n) VALUES(?,?)').bind(code,nc),
          db.prepare('UPDATE rooms SET code=?,ver=ver+1 WHERE code=?').bind(nc,code),
          db.prepare('UPDATE players SET code=? WHERE code=?').bind(nc,code),
          db.prepare('UPDATE strokes SET code=? WHERE code=?').bind(nc,code),
          db.prepare('UPDATE msgs SET code=? WHERE code=?').bind(nc,code)]);
        await db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(nc,'sys','','','المضيف غيّر الكود لـ '+nc,-2,now()).run();
      }
      return J({ok:true,ncode:nc});
    }
    if (path === 'settings') {
      if (room.host!==pid || !(await chkTok(db,env,code,pid,b.tok||hTok))) return J({error:'المضيف بس'},403);
      const rounds=Math.min(5,Math.max(1,+b.rounds||room.rounds)), secs=Math.min(120,Math.max(45,+b.secs||room.secs));
      await db.batch([
        db.prepare('UPDATE rooms SET rounds=?,secs=?,ver=ver+1 WHERE code=?').bind(rounds,secs,code),
        db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'sys','','','المضيف عدّل الإعدادات: '+rounds+' جولات × '+secs+' ثانية',-2,now())]);
      return J({ok:true});
    }
    if (path === 'botlvl') {
      if (room.host!==pid || !(await chkTok(db,env,code,pid,b.tok||hTok))) return J({error:'المضيف بس'},403);
      const lv=['easy','medium','hard'].includes(b.lvl)?b.lvl:'medium';
      try{await db.prepare('ALTER TABLE players ADD COLUMN blvl TEXT').run()}catch(e){}
      await db.prepare("UPDATE players SET blvl=? WHERE code=? AND bot=1").bind(lv,code).run();
      return J({ok:true,lvl:lv});
    }
    if (path === 'bot') {
      if (room.host!==pid || !(await chkTok(db,env,code,pid,b.tok||hTok))) return J({error:'المضيف بس'},403);
      if (b.add) {
        try{await db.prepare('ALTER TABLE players ADD COLUMN blvl TEXT').run()}catch(e){}
        const cnt=await db.prepare('SELECT COUNT(*) c,MAX(seq) m FROM players WHERE code=?').bind(code).first();
        if (cnt.c>=10) return J({error:'الغرفة مليانة (10 لاعبين)'},400);
        const nm=await uniq(db,code,BOTNAMES[Math.floor(Math.random()*BOTNAMES.length)]);
        const bpid='bot'+rid(7);
        await db.batch([
          db.prepare('INSERT INTO players(code,pid,name,score,seq,last_seen,got,gained,team,bot,blvl) VALUES(?,?,?,?,?,?,?,?,?,1,?)').bind(code,bpid,nm,0,(cnt.m||0)+1,now(),-1,0,cnt.c%2,['easy','medium','hard'].includes(b.lvl)?b.lvl:'medium'),
          db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'sys','',nm+' 🤖','دخل الغرفة',-2,now()),
          db.prepare('UPDATE rooms SET ver=ver+1 WHERE code=?').bind(code)]);
        return J({ok:true});
      }
      const oldest=await db.prepare('SELECT pid,name FROM players WHERE code=? AND bot=1 ORDER BY seq LIMIT 1').bind(code).first();
      if (!oldest) return J({error:'مفيش بوتات في الغرفة'},400);
      await db.batch([
        db.prepare('DELETE FROM players WHERE code=? AND pid=?').bind(code,oldest.pid),
        db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'sys','',oldest.name,'خرج من الغرفة',-2,now()),
        db.prepare('UPDATE rooms SET ver=ver+1 WHERE code=?').bind(code)]);
      return J({ok:true});
    }
    if (path === 'typing') {
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
 try { await doOp(env,code,'typing',{pid}); } catch(e) {} return J({ok:true}); }
    if (path === 'react') {
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      if (!['😂','👏','🔥','😮','🤔','❤️'].includes(b.e)) return J({ok:false});
      const rc = await db.prepare("SELECT COUNT(*) c FROM msgs WHERE code=? AND pid=? AND kind='react' AND t>?").bind(code,pid,now()-500).first();
      if (rc.c>0) return J({ok:true,limited:true});
      await db.batch([db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'react',pid,me.name,b.e,room.turn,now())]);
      return J({ok:true});
    }
    if (path === 'stroke') {
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      if (room.phase !== 'drawing' && room.phase !== 'reveal') return J({ok:false});
      /* the drawing clock starts on the first stroke and is anchored here, server side, exactly once:
         the client may draw over the socket (never touching D1), so it tells us with dstart:1. */
      if (b.dstart && room.phase === 'drawing') {
        const ord0 = JSON.parse(room.ord); if (ord0[room.turn % ord0.length] !== pid) return J({error:'مش دورك'},403);
        const fl = await db.prepare('UPDATE rooms SET dstart=1,turn_end=?,ver=ver+1 WHERE code=? AND turn=? AND (dstart IS NULL OR dstart=0)').bind(now()+room.secs*1000,code,room.turn).run();
        const rr = await db.prepare('SELECT turn_end,dstart FROM rooms WHERE code=?').bind(code).first();
        return J({ok:true,dstart:1,flipped:!!(fl&&fl.meta&&fl.meta.changes),turn_end:rr?rr.turn_end:null,secs:room.secs});
      }
      const ord = JSON.parse(room.ord); if (ord[room.turn % ord.length] !== pid) return J({error:'مش دورك'},403);
      if (await rl(db,'s:'+code+':'+pid,40,5000)) return J({ok:true,limited:true});
      const t2=now();
      if (b.items!==undefined && !Array.isArray(b.items)) return J({error:'items لازم تكون مصفوفة'},400);
      let items = (b.items||[]).slice(0,40).filter(i=>i&&['p','s','f','u','r','x'].includes(i.k));
      const col = c => /^#[0-9a-fA-F]{6}$/.test(c||'') ? c : '#000000';
      items = items.map(i=>{ if(i.k==='p'||i.k==='s'||i.k==='f'){ i={...i,c:col(i.c)}; if(i.w!==undefined) i.w=Math.min(40,Math.max(1,+i.w||4)); } return i; });
      items = items.map(i=>{ if(i.m!==undefined&&i.m!=='marker'&&i.m!=='spray'&&i.m!=='brush') delete i.m; if(i.tx!==undefined){i.tx=(i.tx+'').replace(/[<>]/g,'').slice(0,24);if(badText(i.tx))i.tx='';} if(i.t!==undefined&&!['line','rect','circle','star','heart','arrow','text'].includes(i.t)) i.t='circle'; return i; });
      if (items.some(i=>i.t==='text'||i.tx!==undefined)) {
        const letters=x=>norm((x||'').replace(/[^\u0621-\u064Aa-zA-Z0-9]/g,''));
        const parts=[...new Set([room.word,...(ALIAS[room.word]||[]),...(room.word||'').split(/\s+/)].filter(Boolean))].map(letters).filter(w=>w.length>=2);
        let acc=(await db.prepare('SELECT data FROM strokes WHERE code=? AND turn=?').bind(code,room.turn).all()).results.filter(r=>r.data.includes('"tx"'))
          .map(r=>{try{const d=JSON.parse(r.data);return d.tx?letters(d.tx):''}catch(e){return''}}).join('');
        items=items.filter(i=>{
          if(i.t!=='text'&&i.tx===undefined) return true;
          const ntx=letters(i.tx);
          if(!ntx) return false;
          for(const w of parts){
            if((acc+ntx).includes(w)) return false;
            if(ntx.length>=3&&(w.includes(ntx)||lev(ntx,w)<=1)) return false;
          }
          acc+=ntx;
          return true;
        });
      }
      if (room.cons==='mono') items = items.map(i=>('c' in i)?{...i,c:i.c==='#ffffff'?'#ffffff':'#000000'}:i);
      if (room.cons==='noerase') items = items.filter(i=>['p','s','f'].includes(i.k)&&i.c!=='#ffffff');
      if (room.cons==='thin') items = items.map(i=>i.k==='p'||i.k==='s'?{...i,w:Math.min(i.w||4,4)}:i);
      if (items.length) {
        // never store a cut JSON string: split long polylines into pieces that fit, drop what cannot be split
        const rows=[];
        for (const it of items) {
          const raw=JSON.stringify(it);
          if (raw.length<=6000) { rows.push(raw); continue; }
          if (it.k!=='p' || !Array.isArray(it.p) || it.p.length<2) continue;
          const base=JSON.stringify({...it,p:[]}).length;
          let buf=[], cur=base;
          const flush=()=>{ if(buf.length){ rows.push(JSON.stringify({...it,p:buf})); buf=[]; cur=base; } };
          for (const pt of it.p) { const add=JSON.stringify(pt).length+1; if (cur+add>5800) flush(); buf.push(pt); cur+=add; }
          flush();
        }
        if (rows.length && room.dstart===0) { try{ await db.prepare('UPDATE rooms SET dstart=1,turn_end=?,ver=ver+1 WHERE code=? AND turn=? AND (dstart IS NULL OR dstart=0)').bind(t2+room.secs*1000,code,room.turn).run(); }catch(e){} }
        if (rows.length) {
          /* retried batches must not duplicate lines: the client's cid plus the row position is the key */
          const cid=(''+(b.cid||'')).replace(/[^A-Za-z0-9]/g,'').slice(0,40)||('h'+rows.join('').length+'_'+rows[0].slice(0,24).replace(/[^A-Za-z0-9]/g,''));
          try{await db.prepare('ALTER TABLE strokes ADD COLUMN cid TEXT').run()}catch(e){}
          try{await db.prepare('ALTER TABLE strokes ADD COLUMN sidx INTEGER').run()}catch(e){}
          try{await db.prepare('CREATE UNIQUE INDEX IF NOT EXISTS ux_strokes_cid ON strokes(code,turn,cid,sidx)').run()}catch(e){}
          await db.batch(rows.map((r,i) => db.prepare('INSERT OR IGNORE INTO strokes(code,turn,data,cid,sidx) VALUES(?,?,?,?,?)').bind(code,room.turn,r,cid,i)));
        }
      }
      return J({ok:true});
    }
    if (path === 'guess') {
      if (!(await chkTok(db, env, code, pid, b.tok||hTok))) return J({error:'مش في الغرفة'},403);
      if (b.text!==undefined&&typeof b.text!=='string') return J({error:'الكلام ده مش لائق 🚫'},400);
      const text = (b.text||'').toString().trim().slice(0,80); if (!text) return J({ok:true});
      if (badText(text)) return J({ok:true,filtered:true});
      await tick(db, code, null, env); room = await db.prepare('SELECT * FROM rooms WHERE code=?').bind(code).first();
      const ord = JSON.parse(room.ord);
      const isDrawer = room.phase==='drawing' && ord[room.turn % ord.length]===pid;
      // cooldown applies to chat and wrong guesses only: a correct first answer is never swallowed
      const isRight = room.phase==='drawing' && !isDrawer && me.got !== room.turn && accepted(room.word).includes(norm(text));
      { let lim=false; try { const gj=await doOp(env,code,'gate',{pid,bypass:isRight,ms:700}); lim=!!(gj&&gj.limited); } catch(e) {} if (lim) return J({ok:false,limited:true}); }
      if (room.phase==='drawing' && !isDrawer && me.got !== room.turn) {
        if (accepted(room.word).includes(norm(text))) {
          const left = Math.max(0, room.turn_end - now()) / (room.secs*1000);
          const isDaily = room.word===dailyWord();
          const pts = (100 + Math.round(400*left))*(isDaily?2:1);
          const drawerPid = ord[room.turn % ord.length];
          const dInk = await drawerInked(db,code,room.turn,drawerPid,env); const dBonus = dInk ? (isDaily?120:60) : 0;
          // single-award guard: the row is claimed atomically; a duplicate concurrent guess pays nothing
          const claim = await db.prepare('UPDATE players SET score=score+?,got=?,gained=gained+?,fastms=CASE WHEN fastms=0 OR fastms>? THEN ? ELSE fastms END WHERE code=? AND pid=? AND got<>?').bind(pts,room.turn,pts,now()-room.turn_start,now()-room.turn_start,code,pid,room.turn).run();
          if (!claim || !claim.meta || !claim.meta.changes) return J({ok:true,correct:true,dup:true});
          await db.batch([
            db.prepare('UPDATE players SET score=score+?,gained=gained+?,dpts=dpts+? WHERE code=? AND pid=?').bind(dBonus,dBonus,dBonus,code,drawerPid),
            db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'chat',pid,me.name,text,room.turn,now()),
            db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'ok',pid,me.name,(isDaily?'جاوب صح! ⭐ كلمة اليوم، ضعف النقاط! +':'جاوب صح! +')+pts,room.turn,now()),
            db.prepare('UPDATE rooms SET ver=ver+1 WHERE code=?').bind(code)]);
          const firstOk = (await db.prepare('SELECT COUNT(*) c FROM players WHERE code=? AND got=?').bind(code,room.turn).first()).c===1;
          if (firstOk && dInk) await db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'sys','','',EFIHAT[Math.floor(Math.random()*EFIHAT.length)],room.turn,now()).run();
          await tick(db, code, null, env);
          return J({ok:true,correct:true});
        }
        const a=norm(text),w=norm(room.word);
        if(w.length>=4&&accepted(room.word).every(x=>x!==a)&&lev(a,w)<=1){await db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'near',pid,'','قربت! 🔥 كمّل',room.turn,now()).run();}
        const rm=await db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'chat',pid,me.name,text,room.turn,now()).run();
        return J({ok:true,mid:rm.meta.last_row_id});
      }
      const kind = (room.phase==='drawing' && (isDrawer || me.got===room.turn)) ? 'priv' : 'chat';
      if (isDrawer && norm(text).includes(norm(room.word))) return J({ok:true});
      await db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,kind,pid,me.name,text,room.turn,now()).run();
      return J({ok:true});
    }
    return J({error:'not found'},404);
  } catch (e) {
    // (أ) never echo internals: the client gets one fixed message, the details go to the log only.
    try { console.log(JSON.stringify({ ev:'dg500', path:(new URL(request.url)).pathname, msg:String((e&&e.message)||e).slice(0,300), stack:String((e&&e.stack)||'').slice(0,1200) })); } catch(_) {}
    return J({error:'حصلت مشكلة مؤقتة، جرب تاني'},500);
  }
}

/* speed v2 (B): the poll path in one round trip.
   Everything the poll needs (me, room, players, strokes, msgs, pend) is read in a single db.batch
   using the client's own turn/stroke/msg cursors, so the common case costs one round trip instead of
   two. tick() reuses those rows and a real mutation re-reads once. The alias lookup only runs when
   the client's code resolves to no room (i.e. right after a recode).
   ver is NOT used as a gate: strokes and msgs inserts never bump rooms.ver, so a ver check would
   drop new drawing/chat. Behaviour is identical to the previous handler, which stays in git history. */
/* presence grace: a player (drawer or last guesser) must be silent this long before a turn is cut short.
   A backgrounded phone tab can stop polling for a minute without the player having left. */
const GONE_MS = 90000;
const PLAYERS_SEL='SELECT pid,name,score,got,gained,last_seen,seq,dpts,fastms,team,typing_at,bot,uid,botat,gender,blvl,(av LIKE \'data:image/%\') hasav FROM players WHERE code=? ORDER BY seq';
async function pollHandler(db, env, code0, pid, q, tokIn){
  const t = now();
  let code = code0;
  const cq = +q.turn;
  const load = c => db.batch([
    db.prepare('SELECT * FROM players WHERE code=? AND pid=?').bind(c,pid),
    db.prepare('SELECT * FROM rooms WHERE code=?').bind(c),
    db.prepare(PLAYERS_SEL).bind(c),
    cq>=0 ? db.prepare('SELECT id,data FROM strokes WHERE code=? AND turn=? AND id>? ORDER BY id LIMIT 300').bind(c,cq,+q.s||0) : db.prepare('SELECT 1 AS id,1 AS data WHERE 0'),
    db.prepare('SELECT id,kind,pid,name,text,turn FROM msgs WHERE code=? AND id>? ORDER BY id LIMIT 60').bind(c,+q.m||0,pid),
    db.prepare("SELECT pid,name FROM pend WHERE code=? AND status='w' AND t>? ORDER BY t LIMIT 5").bind(c,t-60000)
  ]);
  let res = await load(code);
  let me=(res[0].results||[])[0]||null, room=(res[1].results||[])[0]||null, plist=res[2].results||[];
  if (!room) {
    const al = await db.prepare('SELECT n FROM aliases WHERE o=?').bind(code0).first();
    if (al) { code = al.n; res = await load(code); me=(res[0].results||[])[0]||null; room=(res[1].results||[])[0]||null; plist=res[2].results||[]; }
  }
  if (!me) return J({error:'مش في الغرفة'},403);
  if (!room) return J({error:'مش في الغرفة'},403);
  /* every request must carry the player token: without it poll handed the whole room
     (players, chat, strokes, the drawer's word) to anyone who knew code+pid */
  if (!(await chkTok(db, env, code, pid, tokIn))) return J({error:'مش في الغرفة'},403);
  { const pz=res[4]&&res[4].presence; if(pz){ for(const p of plist){ const sn=pz.seen[p.pid]; if(sn>p.last_seen) p.last_seen=sn; const ty=pz.typing[p.pid]; if(ty>(p.typing_at||0)) p.typing_at=ty; } } for(const p of plist) if(p.bot) p.last_seen=t; }
  /* presence heartbeat: the DO has the exact last_seen (overlaid above); D1 only keeps a coarse copy
     (60s, under GONE_MS=90s) for the paths that read D1 directly. */
  if (t - me.last_seen > 60000) { await db.batch([db.prepare('UPDATE players SET last_seen=? WHERE code=? AND pid=?').bind(t,code,pid),db.prepare('UPDATE rooms SET touched=? WHERE code=?').bind(t,code)]); for (const p of plist) if (p.pid===pid) p.last_seen=t; }
  const mut = await tick(db, code, {room, players:plist}, env);
  if (mut) { room = await db.prepare('SELECT * FROM rooms WHERE code=?').bind(code).first(); plist = (await db.prepare(PLAYERS_SEL).bind(code).all()).results; }
  if (room.phase==='closed') return J({closed:true,msg:'المضيف قفل الغرفة 👋'});
  let syncInfo = null;
  if (room.phase==='done') {
    const mid = code + ':' + (+room.match_no || 1);
    try {
      const sy = await db.prepare('SELECT status,attempts,last_attempt FROM do_sync WHERE code=? AND match_id=?').bind(code, mid).first();
      if (sy) {
        const eligible = room.host===pid || !sy.last_attempt || (t - sy.last_attempt > 30000);
        if (sy.status==='pending' && eligible) {
          const r2 = await syncDo(db, env, code, mid, 'poll');
          const after = await db.prepare('SELECT status,attempts FROM do_sync WHERE code=? AND match_id=?').bind(code, mid).first();
          syncInfo = { status: after ? after.status : r2.state, attempts: after ? after.attempts : null };
        } else syncInfo = { status: sy.status, attempts: sy.attempts||0 };
      }
    } catch (e) { syncInfo = null; }
  }
  for (const p of plist) if (p.bot) p.last_seen=t;
  if (room.phase==='lobby') {
    if (plist.some(p=>p.pid!==pid && p.last_seen<t-120000)) { await db.prepare('DELETE FROM players WHERE code=? AND last_seen<? AND pid!=?').bind(code,t-120000,pid).run(); plist = plist.filter(p=>p.pid===pid || p.last_seen>=t-120000); }
    const hostRow = plist.find(p=>p.pid===room.host);
    if (!hostRow || t-hostRow.last_seen>75000) { await db.prepare('UPDATE rooms SET host=? WHERE code=?').bind(pid,code).run(); room.host=pid; }
  }
  const ord = JSON.parse(room.ord);
  const drawerPid = ord.length ? ord[Math.max(0,room.turn) % ord.length] : null;
  const players = plist;
  let strokesRaw;
  if (room.turn < 0) strokesRaw = [];
  else if (botCanDraw(room) && plist.some(p=>p.pid===drawerPid&&p.bot) && BOTSHAPES[room.word] && (room.phase==='drawing'||room.phase==='reveal'||room.phase==='done')) {
    const sy=botSynth(code,room,t); const from=cq===room.turn?(+q.s||0):0;
    strokesRaw=sy.rows.filter(r=>r.id>from).slice(0,300);
  }
  else if (cq === room.turn) strokesRaw = res[3].results||[];
  else strokesRaw = (await db.prepare('SELECT id,data FROM strokes WHERE code=? AND turn=? AND id>0 ORDER BY id LIMIT 300').bind(code,room.turn).all()).results;
  const pendRows = room.host===pid ? (res[5].results||[]) : [];
  const isDrawer = room.phase==='drawing' && drawerPid===pid;
  const isChooser = room.phase==='choosing' && drawerPid===pid;
  const knows = isDrawer || room.phase==='reveal' || room.phase==='done' || me.got===room.turn;
  const strokes = room.turn>=0 ? strokesRaw.map(r=>{ try { return {id:r.id,d:JSON.parse(r.data)} } catch(e) { return null } }).filter(Boolean) : [];
  const moreStrokes = strokesRaw.length>=300;
  const nextStrokeId = strokes.length ? strokes[strokes.length-1].id : (+q.s||0);
  const msgs = (res[4].results||[])
    .filter(m => (m.kind!=='near' || m.pid===pid) && (m.kind!=='priv' || (room.phase!=='drawing') || knows || m.turn!==room.turn));
  const total = ord.length * room.rounds;
  let hint = '', word = null;
  if (room.word) {
    if (knows) { word = room.word; }
    const w = [...room.word]; const idx = w.map((c,i)=>i).filter(i=>w[i]!==' ');
    const L=idx.length;
    const nrev = Math.min(Math.floor((t-room.turn_start)/18000), Math.max(0, Math.ceil(L/2)-1));
    const order = idx.slice().sort((a,b)=>((a*37+room.turn_start)%97)-((b*37+room.turn_start)%97));
    const rev = new Set(order.slice(0, L>2?nrev:0));
    hint = w.map((c,i)=> c===' ' ? '  ' : (rev.has(i)||room.phase!=='drawing') ? c : '_').join(' ');
  }
  let champUid=null;
  if(room.phase==='lobby'){try{const ch=await db.prepare('SELECT id FROM users WHERE wk=? AND wpoints>0 ORDER BY wpoints DESC LIMIT 1').bind(weekKey()).first();champUid=ch?ch.id:null}catch(e){}}
  return J({
    room:{ser:room.ser||null,poke:room.poke||null,code:room.code,rname:room.rname||null,customWords:!!room.custom,mode:room.mode||'classic',clue:(room.phase==='drawing'||room.phase==='reveal')?(room.clue||''):'',rhyme:(room.phase==='drawing'&&(Date.now()-room.turn_start)/(room.secs*1000)>0.5&&(room.mode==='classic'||room.mode==='teams'))?(RHYME[room.word]?'على وزن: '+RHYME[room.word]:''):'',cons:room.phase==='drawing'?(room.cons||''):'',cat:room.phase==='drawing'||room.phase==='reveal'?CATS[room.cat]||'':'',opts:isChooser?JSON.parse(room.opts):null,matchNo:room.match_no||0,chooseLeft:room.phase==='choosing'?Math.max(0,room.choose_end-t):0,phase:room.phase,daily:!!room.word&&room.word===dailyWord(),turn:room.turn,total,round:ord.length?Math.floor(Math.max(0,room.turn)/ord.length)+1:1,rounds:room.rounds,drawer:drawerPid,host:room.host,left:room.phase==='drawing'?Math.max(0,room.turn_end-t):0,dstart:room.dstart===0?0:1,secs:room.secs,revealLeft:room.phase==='reveal'?Math.max(0,room.reveal_end-t):0,hint,word,ver:room.ver,wordLen:room.word?[...room.word].filter(c=>c!==' ').length:0},
    pend:pendRows,
    me:{pid,got:me.got===room.turn&&room.phase==='drawing',isDrawer,isChooser,inord:ord.includes(pid)},
    players:players.map(p=>({g:p.gender||'',bot:!!p.bot,uid:p.uid||null,hasav:!!p.hasav,typing:p.pid!==pid&&t-p.typing_at<3000,team:p.team,dpts:p.dpts,fastms:p.fastms,pid:p.pid,name:p.name,score:p.score,got:p.got===room.turn&&room.phase!=='lobby',gained:p.gained,on:t-p.last_seen<20000,host:p.pid===room.host,champ:!!(champUid&&p.uid&&p.uid===champUid)})),
    strokes,msgs,serverTurn:room.turn,do_sync:syncInfo,more:moreStrokes,nextId:nextStrokeId});
}

async function startDrawing(db, code, room, word, t) {
  const used = JSON.parse(room.used); used.push(word);
  const entry = WORDS.find(w=>w[0]===word); const cat = room.mode==='proverb'?'proverb':room.mode==='scene'?'scene':(entry?entry[1]:'things'); const clue = clueFor(room.mode,word);
  const cons = '';
  try{await db.prepare('ALTER TABLE rooms ADD COLUMN dstart INTEGER DEFAULT 0').run()}catch(e){}
  try{await db.prepare('ALTER TABLE rooms ADD COLUMN botplan TEXT').run(); await db.prepare('UPDATE rooms SET botplan=NULL,planword=NULL WHERE code=?').bind(code).run()}catch(e){}
  /* the clock starts on the first stroke, with an 8s cap: turn_end carries the cap until tick re-anchors it */
  const r = await db.prepare("UPDATE rooms SET clue=?,cons='"+cons+"',phase='drawing',word=?,used=?,cat=?,turn_start=?,turn_end=?,dstart=0,ver=ver+1 WHERE code=? AND phase='choosing' AND turn=?").bind(clue,word,JSON.stringify(used),cat,t,t+8000+room.secs*1000,code,room.turn).run();
  return r.meta.changes;
}
async function bumpSeries(db, code) {
  try { await db.prepare('ALTER TABLE rooms ADD COLUMN ser TEXT').run(); } catch (e) {}
  const pl = (await db.prepare('SELECT pid,score FROM players WHERE code=? AND (bot IS NULL OR bot=0)').bind(code).all()).results;
  if (!pl.length) return;
  const mx = Math.max(...pl.map(p => p.score));
  const win = pl.filter(p => p.score === mx).map(p => p.pid);
  const cur = await db.prepare('SELECT ser FROM rooms WHERE code=?').bind(code).first();
  let arr = []; try { arr = JSON.parse((cur && cur.ser) || '[]'); } catch (e) { arr = []; }
  if (!Array.isArray(arr)) arr = [];
  arr.push(win.length === 1 ? win[0] : 'tie');
  if (arr.length > 30) arr = arr.slice(-30);
  await db.prepare('UPDATE rooms SET ser=? WHERE code=?').bind(JSON.stringify(arr), code).run();
}

/* Bots must not depend on a browser polling: a hidden or idle tab stops polling, and tick() only ran from
   poll, so the bot sat silent and the round never ended. The host process calls this every few seconds.
   It only touches rooms that hold a bot AND a human seen in the last 90s, and ticks them with the same
   preloaded rows a poll would pass. */
export async function botSweep(env){
  const db=wrapDb(env.DB, env, null); const t=now();
  const rows=(await db.prepare("SELECT code FROM rooms WHERE phase IN ('drawing','choosing') AND EXISTS(SELECT 1 FROM players p WHERE p.code=rooms.code AND p.bot=1) AND EXISTS(SELECT 1 FROM players h WHERE h.code=rooms.code AND (h.bot IS NULL OR h.bot=0) AND h.last_seen>?) LIMIT 30").bind(t-90000).all()).results||[];
  let n=0;
  for(const r of rows){ try{
    const room=await db.prepare('SELECT * FROM rooms WHERE code=?').bind(r.code).first(); if(!room) continue;
    const players=(await db.prepare(PLAYERS_SEL).bind(r.code).all()).results;
    await tick(db, r.code, {room, players}, env); n++;
  }catch(e){ console.error('botsweep', r.code, e&&e.message) } }
  return n;
}

// returns true when it may have changed state (callers that preloaded room/players must then re-read)
async function tick(db, code, pre, env) {
  const t = now();
  const room = pre ? pre.room : await db.prepare('SELECT * FROM rooms WHERE code=?').bind(code).first();
  if (!room || room.phase==='lobby' || room.phase==='done') return false;
  const ord = JSON.parse(room.ord);
  if (room.phase === 'choosing') {
    if (botCanDraw(room)) {
      const dp=ord[room.turn % ord.length];
      const dr=await db.prepare('SELECT bot FROM players WHERE code=? AND pid=?').bind(code,dp).first();
      if (dr && dr.bot) {
        const used=JSON.parse(room.used); let pool=BOTWORDS.filter(w=>!used.includes(w)); if(!pool.length) pool=BOTWORDS;
        await startDrawing(db, code, room, pool[Math.floor(Math.random()*pool.length)], t); return true;
      }
    }
    if (t >= room.choose_end) { const o = JSON.parse(room.opts); await startDrawing(db, code, room, o[0], t); return true; }
    return false;
  }
  let mutated = false;
  if (room.phase === 'drawing') {
    const drawerPid = ord[room.turn % ord.length];
    const ps = pre ? pre.players : (await db.prepare('SELECT pid,name,got,last_seen,bot,botat,typing_at FROM players WHERE code=?').bind(code).all()).results;
    if (!pre) for (const p of ps) if (p.bot) p.last_seen=t;
    const drawerRow = ps.find(p=>p.pid===drawerPid);
    if (drawerRow && drawerRow.bot && botCanDraw(room) && !BOTSHAPES[room.word]) {
      /* no shape for this word: hand the bot another word from its own library right now,
         so its turn can never be an empty canvas. */
      const used=JSON.parse(room.used)||[]; let pool=BOTWORDS.filter(w=>!used.includes(w)); if(!pool.length) pool=BOTWORDS;
      const nw=pool[Math.floor(Math.random()*pool.length)];
      await db.prepare("UPDATE rooms SET word=?,used=?,turn_start=?,turn_end=?,ver=ver+1 WHERE code=? AND turn=? AND phase='drawing'").bind(nw,JSON.stringify(used.concat([nw])),t,t+room.secs*1000,code,room.turn).run();
      return true;
    }
    if (drawerRow && drawerRow.bot && botCanDraw(room) && BOTSHAPES[room.word]) {
      // zero writes: the drawing is recomputed from the seed (see botSynth); nothing is stored
    }
    if (!room.dstart) {
      const bsyD=(drawerRow&&drawerRow.bot&&botCanDraw(room))?botSynth(code,room,t):null;
      const drew=bsyD?bsyD.due:(await db.prepare('SELECT COUNT(*) c FROM strokes WHERE code=? AND turn=?').bind(code,room.turn).first()).c;
      if (drew>0 || t>=room.turn_start+8000) {
        await db.prepare('UPDATE rooms SET dstart=1,turn_end=?,ver=ver+1 WHERE code=? AND turn=? AND (dstart IS NULL OR dstart=0)').bind(t+room.secs*1000,code,room.turn).run();
        mutated=true;
      }
    }
    /* a bot nags once per turn when the drawer sits on an empty canvas */
    if (t-room.turn_start>15000) {
      const bsy2=(drawerRow&&drawerRow.bot&&botCanDraw(room))?botSynth(code,room,t):null;
      const drew2=bsy2?bsy2.due:(await db.prepare('SELECT COUNT(*) c FROM strokes WHERE code=? AND turn=?').bind(code,room.turn).first()).c;
      if (drew2===0) {
        const bq=ps.find(p=>p.bot);
        if (bq) {
          const said=await db.prepare("SELECT 1 x FROM msgs WHERE code=? AND turn=? AND pid=? AND text LIKE '%متستعجلنيش%' LIMIT 1").bind(code,room.turn,bq.pid).first();
          if (!said) { await db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'chat',bq.pid,bq.name,'🤖 بفكّر.. متستعجلنيش',room.turn,t).run(); mutated=true; }
        }
      }
    }
    for (const bt of ps.filter(p=>p.bot&&p.got!==room.turn&&p.pid!==drawerPid)) {
      if (!bt.botat) { await db.prepare('UPDATE players SET botat=? WHERE code=? AND pid=?').bind(room.turn_start+7000+Math.random()*4000,code,bt.pid).run(); mutated = true; continue; }
      if (t>=bt.botat && !(bt.typing_at && t-bt.typing_at<2600)) {
        mutated = true;
        await db.prepare('UPDATE players SET typing_at=?,botat=? WHERE code=? AND pid=?').bind(t,t+1400+Math.random()*900,code,bt.pid).run();
        continue;
      }
      if (t>=bt.botat) {
        mutated = true;
        await db.prepare('UPDATE players SET typing_at=0 WHERE code=? AND pid=?').bind(code,bt.pid).run();
        /* the bot guesses from what is actually on the board, not from the clock alone:
           a bare line or an empty canvas can never win it the word. progress is strokes plus
           how much ink they carry, so one long scribble does not count as a drawing either. */
        let nSt=0, nPts=0, progUnknown=false;
        const bsyG=(drawerRow&&drawerRow.bot&&botCanDraw(room))?botSynth(code,room,t):null;
        if(bsyG){ nSt=bsyG.due; nPts=bsyG.pts; }
        else try {
          const pstub=env&&env.ROOMS?env.ROOMS.get(env.ROOMS.idFromName(code)):null;
          if(!pstub) throw new Error('no rooms binding');
          const pr=await pstub.fetch('https://do/progress?code='+encodeURIComponent(code),{method:'POST',headers:{'content-type':'application/json','x-dg-internal':'1','x-dg-key':String(env.DG_SIG||'')},body:'{}'});
          if(!pr||!pr.ok) progUnknown=true;
          const raw=await pr.text();
          try { const pj=JSON.parse(raw); nSt=(pj&&pj.count)||0; nPts=(pj&&pj.points)||0; } catch(e3) { nSt=0 }
        } catch(e) { progUnknown=true; }
        if (!nSt && !bsyG) {
          // no socket room for this game (REST drawing writes D1 instead): fall back to the rows
          try {
            const g=await db.prepare("SELECT COUNT(*) c, COALESCE(SUM(json_array_length(json_extract(data,'$.p'))),0) pts FROM strokes WHERE code=? AND turn=?").bind(code,room.turn).first();
            nSt=(g&&g.c)||0; nPts=(g&&g.pts)||0;
          } catch(e2) {
            const g2=await db.prepare('SELECT COUNT(*) c FROM strokes WHERE code=? AND turn=?').bind(code,room.turn).first();
            nSt=(g2&&g2.c)||0; nPts=nSt*8;
          }
        }
        // if the room worker has no progress op yet (an older deployment), the bot keeps its
        // previous timing-based behaviour instead of going silent for the whole turn
        /* the bot must never sit silent because a progress probe failed: after 15s it starts guessing anyway */
        const ready = (progUnknown || !nSt) ? (t - (room.turn_start||t) > 12000) : (nSt>=6 && nPts>=30);
        const prog = Math.min(1, Math.max(0, (nSt-6)/12));
        const botTries=+(bt.bvn||0);
        const lvl=String(bt.blvl||'medium');
        const LP=lvl==='easy'?{win:.72,step:.13,cap:7,ivl:[9000,12000]}:lvl==='hard'?{win:.90,step:.22,cap:5,ivl:[7000,10000]}:{win:.84,step:.16,cap:6,ivl:[8000,11000]};
        const elapsed=t-(room.turn_start||t), span=Math.max(1000,(room.turn_end||t)-room.turn_start);
        const mustWin=elapsed>=span*LP.win;
        if(!ready&&!mustWin){ await db.prepare('UPDATE players SET botat=? WHERE code=? AND pid=?').bind(t+2500,code,bt.pid).run(); continue; }
        if(botTries>=LP.cap&&!mustWin){ await db.prepare('UPDATE players SET botat=? WHERE code=? AND pid=?').bind(t+LP.ivl[1],code,bt.pid).run(); continue; }
        /* never the right answer on the first breath: no correct guess before a quarter of the round */
        const early=elapsed<span*0.25;
        const pCorrect=mustWin?1:(early?0:Math.min(.55,(.12+LP.step*botTries)*(ready?1:.4)*(.5+.5*prog)));
        if (Math.random() < pCorrect) { await awardCorrect(db,code,room,bt.pid,bt.name,t,ord,room.word,env); }
        else {
          const pool=WORDS.map(w=>w[0]).filter(w=>norm(w)!==norm(room.word));
          const guess=pool[Math.floor(Math.random()*pool.length)]||'مش عارف';
          await db.batch([
            db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'chat',bt.pid,bt.name,guess,room.turn,t),
            db.prepare('UPDATE players SET botat=?,bvn=COALESCE(bvn,0)+1 WHERE code=? AND pid=?').bind(Math.min(t+LP.ivl[0]+Math.random()*LP.ivl[1],(room.turn_start||t)+span*LP.win),code,bt.pid)]);
          mutated=true;
        }
      }
    }
    const guessers = ps.filter(p=>p.pid!==drawerPid && t-p.last_seen<GONE_MS);
    const allGot = guessers.length>0 && guessers.every(p=>p.got===room.turn);
    const drawer = ps.find(p=>p.pid===drawerPid);
    const gone = !drawer || (!drawer.bot && t-drawer.last_seen>GONE_MS) || guessers.length===0;
    if (t >= room.turn_end || allGot || gone) {
      mutated = true;
      const r = await db.prepare("UPDATE rooms SET phase='reveal',reveal_end=?,ver=ver+1 WHERE code=? AND phase='drawing' AND turn=?").bind(t+(allGot?4500:6000),code,room.turn).run();
      if (r.meta.changes) {
        const cutShort = gone && !allGot && t < room.turn_end;
        await db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'sys','','',(cutShort?'الراسم أو اللاعبين اتقطعوا فترة طويلة، فعدّينا الدور. ':'')+'الكلمة كانت: '+room.word,room.turn,t).run();
        if (allGot && guessers.length>=2) { await db.batch([db.prepare('UPDATE players SET score=score+50,gained=gained+50 WHERE code=? AND got=? AND pid!=?').bind(code,room.turn,drawerPid),db.prepare('INSERT INTO msgs(code,kind,pid,name,text,turn,t) VALUES(?,?,?,?,?,?,?)').bind(code,'sys','','','🎉 تخمين جماعي! الكل جاوب، +50 لكل واحد',room.turn,t)]); }
      }
    }
  } else if (room.phase === 'reveal' && t >= room.reveal_end) {
    mutated = true;
    let next = room.turn + 1;
    const bset=new Set((await db.prepare('SELECT pid FROM players WHERE code=? AND bot=1').bind(code).all()).results.map(r=>r.pid));
    if (!botCanDraw(room)) while (next < ord.length*room.rounds && bset.has(ord[next%ord.length])) next++;
    if (next >= ord.length*room.rounds) {
      const dn = await db.prepare("UPDATE rooms SET phase='done',ver=ver+1 WHERE code=? AND phase='reveal' AND turn=?").bind(code,room.turn).run();
      if (dn && dn.meta && dn.meta.changes) {
        // Freeze the final table the moment the room turns done: the next match start zeroes the
        // score rows, so a finish call that lands seconds later must not read a reset table.
        try {
          const fm = await finishMatch(db, code, { match_no: +room.match_no || 1, rounds: room.rounds }, t, undefined, env);
          if (fm && fm.matchId) { await ensureMatchCol(db); await db.prepare('UPDATE rooms SET match_id=? WHERE code=?').bind(fm.matchId,code).run(); }
          await rebuildUsers(db);
        } catch(e) {}
      }
      try{await bumpSeries(db,code)}catch(e){}
      return true;
    }
    const used = JSON.parse(room.used);
    const all = poolFor(room.mode,room); let pool = all.filter(w=>!used.includes(w)); if (pool.length<3) pool = all;
    const opts=[]; while(opts.length<3){const w=pool[Math.floor(Math.random()*pool.length)]; if(!opts.includes(w))opts.push(w);}
    if((room.mode==='classic'||room.mode==='teams'||!room.mode)&&!room.custom){const dw=dailyWord();if(pool.includes(dw)&&!opts.includes(dw))opts[Math.floor(Math.random()*3)]=dw;}
    const r = await db.prepare("UPDATE rooms SET phase='choosing',turn=?,word=NULL,opts=?,choose_end=?,ver=ver+1 WHERE code=? AND phase='reveal' AND turn=?").bind(next,JSON.stringify(opts),t+12000,code,room.turn).run();
    if (r.meta.changes) await db.prepare('UPDATE players SET gained=0,botat=0,bvn=0 WHERE code=?').bind(code).run();
  }
  return mutated;
}


