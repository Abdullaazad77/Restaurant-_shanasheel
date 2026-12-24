const dishes=[
[3,1,16000,'كباب عراقي','Iraqi kebab','لحم غنم مشوي على الفحم مع سماق وبصل وخبز تنور','Charcoal-grilled lamb with sumac, onion and flatbread'],
[0,1,25000,'قوزي عراقي','Lamb quzi','لحم غنم مطهو على مهل فوق تمن مبهر بالمكسرات والزبيب','Slow-cooked lamb on spiced rice with nuts and raisins'],
[1,1,35000,'مسكوف','Masgouf','سمچ نهري مشوي على الحطب مع طرشي وليمون','River fish grilled over wood, served with pickles and lemon'],
[4,2,8500,'كبّة مقلية','Fried kubba','قشرة برغل مقرمشة بحشوة لحم وبصل وبهارات','Crisp bulgur shells filled with spiced beef and onion'],
[2,1,12500,'تبسي باذنجان','Aubergine tepsi','باذنجان وبطاطا وطماطم بمرق اللحم مع تمن أبيض','Baked aubergine, potato and tomato in meat broth with rice'],
[7,2,6000,'فتّوش','Fattoush','خضار موسمية وخبز محمّص بدبس الرمان والسماق','Seasonal vegetables and toasted bread with sumac and pomegranate molasses'],
[8,2,5000,'حمّص بطحينة','Hummus','حمّص ناعم بالطحينة والليمون مع زيت الزيتون','Chickpeas blended with tahini, lemon and olive oil'],
[22,3,6500,'بقلاوة','Baklava','رقائق بالسمن والجوز مع شيرة معطّرة بالهيل','Fine pastry with ghee, walnuts and cardamom syrup'],
[20,4,3000,'شنينة','Shanina','لبن مخفوق يقدّم باردًا مع رشة ملح','Chilled yogurt drink with a pinch of salt']
]
const $=s=>document.querySelector(s),modal=$('dialog')
let en=false,cat=0,visible=dishes
const t=(a,b)=>en?b:a
const nameOf=d=>d[en?4:3], desc=d=>d[en?6:5],price=d=>d[2].toLocaleString('en-US')+t(' د.ع',' IQD')
function rows(items){
 return items.map((d,i)=>`<button class="dish" style="--delay:${Math.min(i,4)*65}ms" onclick="detail(${d[0]})"><span class="photo"><img src="${d[0]}.webp" alt=""></span><span class="text"><span class="line"><b>${nameOf(d)}</b><i></i><strong>${price(d)}</strong></span><span class="desc">${desc(d)}</span></span></button>`).join('')||`<p>${t('لم نجد طبقًا مطابقًا','No matching dishes')}</p>`
}
function render(){
 document.documentElement.lang=t('ar','en')
 document.documentElement.dir=t('rtl','ltr')
 $('#lang').textContent=t('EN','عربي')
 $('#info span').textContent=t('عن الدار','Our house')
 $('#tag').textContent=t('مطبخ عراقي أصيل','Iraqi kitchen')
 $('h2').textContent=t('سفرة الدار','Our menu')
 const labels=t(['الكل','الرئيسية','المقبلات','الحلويات','المشروبات'],['All','Mains','Starters','Sweets','Drinks'])
 $('nav').innerHTML=labels.map((s,i)=>`<button aria-pressed="${cat===i}" onclick="filterBy(${i})">${s}</button>`).join('')
 visible=dishes.filter(d=>!cat||d[1]===cat)
 $('#menu').innerHTML=rows(visible)
}
function filterBy(i){
 const pinned=$('nav').getBoundingClientRect().top<=1
 cat=i
 render()
 if(pinned)window.scrollTo(0,$('#menu').offsetTop-$('nav').offsetHeight)
}
function show(html){
 $('#content').innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 $('#close').focus({preventScroll:true})
}
function detail(id){
 const d=dishes.find(x=>x[0]===id)
 const options=visible.includes(d)?visible:dishes
 const next=options[(options.indexOf(d)+1)%options.length]
 show(`<div class="frame"><img src="${id}.webp" alt=""></div><div class="pad detail"><h3>${nameOf(d)}</h3><p>${desc(d)}</p><div class="bottom"><strong>${price(d)}</strong><button onclick="${options.length===1?'modal.close()':'detail('+next[0]+')'}">${options.length===1?t('عودة','Back'):t('الطبق التالي ←','Next dish →')}</button></div></div>`)
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('#lang').onclick=()=>{en=!en;render()}
$('#info').onclick=()=>show(`<div class="pad info"><h3>${t('دار شناشيل','Shanasheel')}</h3><p>${t('من أزقّة بغداد وشناشيلها الخشبية استوحينا دارنا. نقدّم القوزي على مهل، والمسكوف على الحطب، ونختم السفرة ببقلاوة الهيل.','Inspired by the carved wooden balconies of Baghdad, our table brings together slow-cooked quzi, wood-grilled fish and cardamom baklava.')}</p><p>${t('بغداد · يوميًا من ١٢ ظهرًا إلى منتصف الليل','Baghdad · Daily from noon to midnight')}</p><p>${t('مطعم افتراضي لأغراض العرض','Fictional restaurant · Portfolio preview')}</p></div>`)
const norm=s=>s.toLowerCase().replace(/[ً-ْ]/g,'').replace(/[إأآ]/g,'ا').replace(/چ/g,'ك').replace(/ة/g,'ه').trim()
$('#search').onclick=()=>{
 show(`<div class="pad"><input type="search" placeholder="${t('اسم الطبق أو المكوّن','Dish or ingredient')}"><div id="results"></div></div>`)
 const input=$('input')
 input.oninput=()=>$('#results').innerHTML=rows(dishes.filter(d=>norm(d.slice(3).join(' ')).includes(norm(input.value))))
 input.focus()
 input.oninput()
}
render()
