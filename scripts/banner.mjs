// Rebuild the illustration with node scripts/banner.mjs. All artwork is inline.
import { writeFileSync } from 'node:fs'
const pixel=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
let seed=1707
const random=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(n*seed/4294967296)}
const pick=arr=>arr[random(arr.length)]
const anim=(name,seconds,more='')=>`<g style="animation:${name} ${seconds}s ${more} infinite">`
const stop='</g>'
const ink='#110f2b', frost='#fff8ed', purple='#7861c4', lilac='#c3b4fb', aqua='#64ffe0', coral='#ff668e'
let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="300" viewBox="0 0 360 100" role="img" aria-labelledby="title desc">
<title id="title">W5U7 · Full-stack developer</title>
<desc id="desc">A pixel cat in headphones sits at a laptop on a rooftop over a city at twilight.</desc>
<defs>
 <linearGradient id="night" x2="0" y2="1">
  <stop stop-color="#10112e"/><stop offset=".38" stop-color="#332464"/><stop offset=".71" stop-color="#b15494"/><stop offset="1" stop-color="#ffab94"/>
 </linearGradient>
 <radialGradient id="dusk" cx=".737" cy=".68" r=".42" gradientTransform="translate(0 -1.36) scale(1 3)">
  <stop stop-color="#ffab76"/><stop offset=".43" stop-color="#eb548d" stop-opacity=".85"/><stop offset="1" stop-color="#654bbb" stop-opacity="0"/>
 </radialGradient>
 <linearGradient id="haze"><stop stop-color="#090c25" stop-opacity=".92"/><stop offset=".37" stop-color="#141332" stop-opacity=".78"/><stop offset=".68" stop-color="#110f2b" stop-opacity="0"/></linearGradient>
 <linearGradient id="sun" x2="0" y2="1"><stop stop-color="#fff6c2"/><stop offset=".48" stop-color="#ffb975"/><stop offset="1" stop-color="#fd7186"/></linearGradient>
 <clipPath id="disc"><circle cx="264" cy="59" r="43"/></clipPath>
 <clipPath id="card"><rect width="360" height="100" rx="4"/></clipPath>
 <style>
 @keyframes stars{0%,100%{opacity:.32}50%{opacity:1}}
 @keyframes meteor{0%,70%{transform:translate(0,0);opacity:0}73%{opacity:1}82%,100%{transform:translate(-32px,16px);opacity:0}}
 @keyframes pulse{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
 @keyframes blink{0%,44%,48%,93%,97%,100%{opacity:1}45%,47%,94%,96%{opacity:0}}
 @keyframes sleep{0%,44%,48%,93%,97%,100%{opacity:0}45%,47%,94%,96%{opacity:1}}
 @keyframes cursor{50%{opacity:0}}
 @keyframes code{0%,45%,100%{opacity:1}49%,96%{opacity:0}}
 @keyframes swap{0%,45%,100%{opacity:0}49%,96%{opacity:1}}
 @keyframes sway{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(7deg)}}
 @keyframes tap{0%,11%,24%,37%,50%,83%,100%{transform:translateY(0)}6%,20%,31%,44%,78%{transform:translateY(-1.5px)}}
 @keyframes lights{0%,31%,34%,100%{opacity:1}32%,83%{opacity:.55}}
 @media(prefers-reduced-motion:reduce){g{animation:none!important}}
 </style>
</defs>
<g clip-path="url(#card)">
<path fill="url(#night)" d="M0 0h360v100H0z"/><path fill="url(#dusk)" d="M0 0h360v100H0z"/>
<g shape-rendering="crispEdges">`
for(let i=0;i<165;i++){
  const x=random(360),y=random(63)
  svg+=pixel(x,y,.5,.5,pick([lilac,'#8395e6','#ede6ff','#ac81ec']))
}
const sparkle=(x,y,n,c)=>pixel(x-n,y,n*2+1,1,c)+pixel(x,y-n,1,n*2+1,c)
for(const [x,y] of [[10,34],[119,10],[93,17],[182,12],[159,53],[204,30],[222,21],[296,10],[344,24],[321,49],[45,11],[193,60],[339,8]]){
  svg+=anim('stars',9.6/(2+random(4)),`-${random(4)}s`)+sparkle(x,y,1+random(2),pick([aqua,lilac,frost,'#ffd385']))+stop
}
for(const [x,y,delay] of [[213,8,5],[333,14,2],[159,12,8]]){
 svg+=anim('meteor',9.6,`linear -${delay}s`)+Array.from({length:10},(_,i)=>pixel(x+i*2,y-i,2,1,i<3?frost:i<6?'#ffadc6':'#bb79ca')).join('')+stop
}
// One compound path keeps the sunset stripes crisp at non-integer scales.
let sun='M220 16h88v26h-88Z'
for(let y=42;y<100;y+=6){
 const gap=1+Math.floor((y-42)/17)
 sun+=`M220 ${y+gap}h88v${6-gap}h-88Z`
}
svg+='<g clip-path="url(#disc)">'+path(sun,'url(#sun)')+stop
for (let i=0;i<29;i++){
 const x=154+random(217),y=27+random(42),w=8+random(37)
 svg+='<g opacity=".38">'+pixel(x,y,w,1,pick(['#f587b7','#ffb2ae','#f973a2']))+pixel(x+4,y-1,random(w-4),1,'#ef8ea2')+stop
}
for(let layer=0;layer<3;layer++){
 const colors=[['#834885','#904982','#9a527f'],['#533479','#633b83','#48316c'],['#241d51','#251c4e','#33215c']][layer]
 for(let x=-5;x<360;){
   let w=4+random(7+layer*4),y=55+layer*10+random(22)-Math.floor(Math.abs(x-266)/16)
   if(x<154)y=68+random(20)+layer*5
   const col=pick(colors)
   svg+=pixel(x,y,w,100-y,col)
   if(random(3)!==0)svg+=pixel(x+1,y-2,w-3,2,col)
   if(random(4)===0)svg+=pixel(x+2,y-8,1,7,col)+pixel(x+2,y-9,1,1,'#ff9396')
   for(let wy=y+2;wy<97;wy+=3) for(let wx=x+1;wx<x+w-1;wx+=3){
     if(random(4)===0)svg+=pixel(wx,wy,1+random(2),1,pick(['#9454ae','#ca619e','#ff9c94','#9876ce']))
   }
   x+=w+random(2)
 }
}
// Focal skyline, rooftop ledge and illuminated signs.
for(const [x,y,w,c] of [[174,63,14,'#392970'],[188,48,12,'#281e58'],[201,69,12,'#291a51'],[216,59,10,'#492875'],[327,55,16,'#402364'],[345,37,18,'#211545']]){
 svg+=pixel(x,y,w,105-y,c)+pixel(x+2,y-3,w-5,3,c)+pixel(x+3,y-12,1,11,c)+pixel(x+3,y-13,1,1,coral)
 for(let i=0;i<7;i++)svg+=pixel(x+1,y+2+i*4,w-2,1,pick(['#9559cd','#e572bc','#6747aa','#6442a6']))
 svg+=anim('lights',4.8,`-${x%4}s`)+pixel(x+w-2,y,1,18,x>260?coral:aqua)+stop
}
svg+=pixel(202,90,158,10,ink)+pixel(202,90,158,1,'#fc86ae')+pixel(202,91,158,2,'#673d85')
for(let x=206;x<360;x+=8)svg+=pixel(x,95,4,1,pick(['#372659','#4b2d70']))
svg+=pixel(0,0,360,100,'url(#haze)')
// Cat tail, hoodie and paws
svg+=`<g style="transform-origin:296px 85px;animation:sway 3.2s ease-in-out infinite">`+
path('M287 79h17v-3h4v-9h3v-4h7v3h3v8h-2v7h-4v4h-6v3h-22z',ink)+
path('M292 81h14v-3h4V68h3v-3h4v3h2v5h-2v7h-4v3h-6v3h-15z',lilac)+pixel(310,70,9,3,purple)+pixel(306,78,8,3,purple)+stop
svg+=path('M254 64h39v5h4v4h2v7h2v10h-53V71h6z',ink)+path('M257 69h34v3h4v9h-9v6h-28z','#514797')+pixel(265,72,23,3,'#0dd2bd')
// Ears and head
svg+=path('M247 54V36h2V25h5v2h4v3h4v3h4v2h15v-3h4v-3h4v-3h4v-2h5v15h2v15h2v10h-4v4h-6v3h-35v-2h-6v-4h-4z',ink)
svg+=path('M249 55V38h2V28h3v2h4v3h4v3h3v2h18v-3h4v-3h4v-3h4v12h2v12h2v9h-3v4h-6v2h-33v-2h-4v-4h-4z',lilac)
svg+=path('M250 54V39h2V29h2v2h3v3h4v3h3v2h21v-3h4v-3h4v10h-3v4h3v13h-3v4h-5v2h-29v-2h-4v-4h-2z',frost)
svg+=path('M254 35v7h7v-3h-3v-2h-2v-2z M291 35v7h-7v-3h3v-2h2v-2z','#ff98bb')
svg+=path('M259 38h7v5h-3v3h-4z M270 37h5v5h-5z',lilac)
// Eyes, blush and smile
svg+=anim('blink',4.8)+pixel(258,49,5,8,ink)+pixel(276,49,5,8,ink)+pixel(259,50,2,2,'white')+pixel(277,50,2,2,'white')+pixel(259,55,3,1,'#45d3cd')+pixel(277,55,3,1,'#45d3cd')+stop
svg+='<g opacity="0" style="animation:sleep 4.8s infinite">'+pixel(257,54,7,2,ink)+pixel(275,54,7,2,ink)+stop
svg+=pixel(254,58,6,2,'#ffabba')+pixel(280,58,6,2,'#ffabba')+path('M265 58h2v2h2v-2h2v2h2v-2h2v3h-3v1h-2v-1h-2v1h-3z',ink)
svg+=pixel(283,44,7,2,lilac)+pixel(286,48,5,2,lilac)
// Headphones and luminous pads
svg+=path('M248 44v-9h3v-6h5v-4h5v-3h19v2h6v3h5v4h4v5h3v9h-5v-8h-3v-4h-4v-4h-6v-2h-17v2h-5v4h-4v5h-2v6z',ink)
svg+=path('M251 36v-5h6v-4h5v-3h17v2h6v3h4v3h-4v-2h-6v-4h-16v2h-5v4h-5v4z',aqua)
for(const x of [243,290]){
 svg+=path(`M${x} 45h2v-3h9v3h2v15h-2v3h-9v-3h-2z`,ink)+pixel(x+2,46,9,13,'#534999')+pixel(x+3,45,6,2,lilac)+pixel(x+4,49,5,8,aqua)+pixel(x+6,50,2,6,'#22b5bf')
}
svg+=anim('tap',3.2,'steps(2)')+path('M282 84v-3h3v-3h7v2h3v5h-2v3h-11z',ink)+pixel(285,82,8,4,frost)+pixel(287,80,4,3,frost)+pixel(289,84,1,2,lilac)+stop
// Terminal
svg+=path('M220 66h43v3h2v5h2v5h2v5h15v6h-59v-5h-2v-6h-2v-6h-2v-6z',ink)
svg+=path('M222 68h39v3h2v5h2v5h2v5h-40v-4h-2v-6h-2v-5h-1z','#413779')+pixel(222,68,39,1,'#c6bcf7')+pixel(227,86,55,2,purple)
svg+=path('M237 73h2v2h2v2h2v2h-2v2h-2v2h-2v-3h2v-4h-2z',aqua)+anim('cursor',1.2,'steps(1)')+pixel(245,81,6,2,aqua)+stop
svg+=anim('pulse',2.4,'ease-in-out')+path('M309 33h4v2h2v-2h4v2h2v4h-2v2h-2v2h-2v2h-2v-2h-2v-2h-2v-2h-2v-4h2z',ink)+path('M309 35h3v2h4v-2h3v4h-2v2h-2v2h-2v-2h-2v-2h-2z','#ff7195')+pixel(310,35,2,2,frost)+stop
// Hand-lettered wordmark
const font=[
['110000011','110000011','110000011','110000011','110000011','110010011','110111011','111101111','111000111','110000011'],
['1111111','1111111','1100000','1100000','1111110','1111111','0000011','0000011','1111111','1111110'],
['1100011','1100011','1100011','1100011','1100011','1100011','1100011','1100011','1111111','0111110'],
['1111111','1111111','0000011','0000011','0000110','0001100','0011000','0011000','0011000','0011000']]
let letters='',offset=0
for(const glyph of font){
 glyph.forEach((r,y)=>{for(const m of r.matchAll(/1+/g))letters+=`M${offset+m.index} ${y}h${m[0].length}v1h-${m[0].length}z`})
 offset+=glyph[0].length+2
}
svg+=`<defs><path id="logo" d="${letters}"/></defs>
<g transform="translate(23 25) scale(3.75)">
<use href="#logo" x="1" y="1.4" fill="#110f2b"/>
<use href="#logo" x=".64" y="1" fill="#6949c7"/>
<use href="#logo" x=".28" y=".52" fill="#5debd4"/>
<use href="#logo" fill="#fff8f1"/>
</g></g>
<g font-family="Consolas,Menlo,monospace" font-weight="bold" font-size="7.2">
<text x="24" y="81" fill="#64ffe0">&gt;</text>
<g style="animation:code 9.6s infinite"><text x="31" y="81" fill="#f4eaff" textLength="94" lengthAdjust="spacing">Full-stack developer</text><g style="animation:cursor 1.2s steps(1) infinite"><rect x="129" y="75" width="4" height="7" fill="#64ffe0"/></g></g>
<g opacity="0" style="animation:swap 9.6s infinite"><text x="31" y="81" fill="#f4eaff" textLength="104" lengthAdjust="spacing">Building AI companions</text><g style="animation:cursor 1.2s steps(1) infinite"><rect x="139" y="75" width="4" height="7" fill="#64ffe0"/></g></g>
</g></g></svg>`
writeFileSync(new URL('../assets/skyline.svg',import.meta.url),svg+'\n')
