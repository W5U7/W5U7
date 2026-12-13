// Node 22+ and sharp. Read the public calendar without a GitHub token.
import { createRequire } from 'node:module'
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
const source='https://github.com/users/W5U7/contributions'
const day=86400000
const iso=t=>new Date(t).toISOString().slice(0,10)
const attr=(s,k)=>s.match(new RegExp('(?:^|\\s)'+k+'=["\\x27]([^"\\x27]+)["\\x27]','i'))?.[1]

export function calendar(html,now=Date.now()){
  const counts=new Map(), dates=new Map()
  for(const [tag] of html.matchAll(/<td\b[^>]*\bdata-date=[^>]*>/gi)){
    const date=attr(tag,'data-date'),id=attr(tag,'id')
    if(id&&/^\d{4}-\d\d-\d\d$/.test(date))dates.set(id,date)
  }
  for(const [,attrs,body] of html.matchAll(/<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/gi)){
    const date=dates.get(attr(attrs,'for'))
    const value=body.replace(/<[^>]*>/g,'').trim().match(/^(No|[\d,]+) contributions? on\b/i)
    if(!date||!value)continue
    const n=value[1].toLowerCase()==='no'?0:Number(value[1].replaceAll(',',''))
    if(Number.isSafeInteger(n) && n>=0)counts.set(date,n)
  }
  const end=[...counts.keys()].filter(d=>d<=iso(now)).sort().at(-1)
  if(!end||end<iso(now-day))throw Error('Missing or stale public contribution calendar')
  return Array.from({length:28},(_,i)=>{
    const date=iso(Date.parse(end)-(27-i)*day)
    if(!counts.has(date))throw Error('Incomplete contribution data for '+date)
    return {date,count:counts.get(date)}
  })
}
const dateLabel=d=>new Date(d).toLocaleString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
const round=v=>Math.round(v*10)/10
const text=(x,y,txt,size,color,anchor='start',weight=500)=>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}">${txt}</text>`
export function graph(data,mobile=false,frame=0){
  const pulse=(1-Math.cos(frame*Math.PI/12))/2
  const eyes=(frame===22||frame===23) ? 0.2 : 1
  const width=mobile?620:1080
  const peak=Math.max(...data.map(d=>d.count))
  const total=data.reduce((a,b)=>a+b.count,0)
  const days=data.filter(d=>d.count>0).length
  const rawStep=Math.max(1,peak/3)
  const unit=10**Math.floor(Math.log10(rawStep))
  const step=Math.ceil(rawStep/unit)*unit
  const mint='#69f9da',white='#faf6ff',muted='#c4bfe1'
  const left=mobile?54:76,right=width-56,bottom=270,top=mobile?141:126
  const X=i=>round(left+i*(right-left)/(data.length-1))
  const Y=v=>round(bottom-v*(bottom-top)/(3*step))
  const coords=data.map(({count},i)=>X(i)+' '+Y(count))
  const line='M'+coords.join(' L')
  const end=data.at(-1).date
  const summary=`${total} contributions in 28 days, ${days} active days. ${data[0].date} to ${end}.`
  let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="334" viewBox="0 0 ${width} 334" role="img" aria-labelledby="title details">
<title id="title">W5U7 · GitHub activity · ${summary}</title>
<desc id="details">${data.map(({date,count})=>date+': '+count).join(', ')}</desc>
<defs>
<linearGradient id="night" x2="1" y2=".3"><stop stop-color="#10112c"/><stop offset=".6" stop-color="#1d1941"/><stop offset="1" stop-color="#301a42"/></linearGradient>
<linearGradient id="trace"><stop stop-color="#79c3ff"/><stop offset=".34" stop-color="#62ffe0"/><stop offset=".65" stop-color="#b9a2ff"/><stop offset="1" stop-color="#ff81ab"/></linearGradient>
<linearGradient id="shade" x2="0" y2="1"><stop stop-color="#b693ff" stop-opacity=".4"/><stop offset="1" stop-color="#8d53dc" stop-opacity=".07"/></linearGradient>
</defs>
<rect width="${width}" height="334" rx="14" fill="url(#night)"/>
<g font-family="Consolas,Menlo,monospace">
<g transform="translate(31 22) scale(2)" shape-rendering="crispEdges">
  <path fill="#cac0ff" d="M1 2h2v1h2v2h8v-2h2v-1h2v5h1v7h-2v2H2v-2H0V7h1z"/>
  <path fill="#fff5e6" d="M2 4h1v1h2v1h8V5h2V4h1v4h1v5h-2v2H3v-2H1V8h1z"/>
  <path fill="#62ffe0" d="M0 8h2v5H0zm16 0h2v5h-2zM5 3V2h8v1z"/>
  <g transform="translate(0 10) scale(1 ${eyes}) translate(0 -10)"><path fill="#161027" d="M5 8h1v3H5zm7 0h1v3h-1z"/></g>
  <path fill="#161027" d="M8 11h2v1H8z"/><path fill="#ff8cac" d="M3 11h2v1H3zm10 0h2v1h-2z"/>
</g>
${text(82,50,'GitHub activity',29,white,'start',700)}
${text(width-38,mobile?88:49,total+' contribution'+(total===1?'':'s')+'  ·  '+days+' active day'+(days===1?'':'s'),mobile?22:23,mint,'end',700)}
${text(38,mobile?88:84,mobile?end.slice(0,4):'Last 28 days',mobile?21:18,muted)}
${text(width-38,mobile?50:84,mobile?'Last 28 days':data[0].date+'  —  '+end,mobile?22:18,muted,'end')}`
  for(let i=0;i<=3;i++){
    const y=Y(i*step)
    svg+=`<path d="M${left} ${y}H${right}" stroke="#504669" stroke-dasharray="5 6"/>`+text(left-14,y+6,i*step,mobile?21:18,muted,'end')
  }
  for(const i of (mobile?[0,9,18,27]:[0,5,11,16,22,27])){
    svg+=`<path d="M${X(i)} ${bottom+7}V${top}" stroke="#443867" stroke-dasharray="4 6"/>`+text(X(i),309,dateLabel(data[i].date),mobile?22:19,muted,'middle')
  }
  svg+=`<path d="M${left} ${top}V${bottom}H${right}" stroke="#80769c" stroke-width="1.5" fill="none"/>
  <path d="${line} V${bottom}H${left}Z" fill="url(#shade)"/>
  <path d="${line}" fill="none" stroke="url(#trace)" stroke-width="11" stroke-linejoin="round" opacity=".12"/>
  <path d="${line}" fill="none" stroke="url(#trace)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`
  data.forEach(({count,date},i)=>{
    const x=X(i),y=Y(count)
    if(count===peak&&peak>0)svg+=`<circle cx="${x}" cy="${y}" r="${round(9+5*pulse)}" fill="#f7abff" opacity="${round(.12+.3*pulse)}"/>`
    svg+=`<circle cx="${x}" cy="${y}" r="${count?5.4:3.2}" fill="${count&&count===peak?'#ff9eae':count?white:'#171432'}" stroke="${count?white:'#b1b4de'}" stroke-width="2"><title>${date} · ${count}</title></circle>`
  })
  svg+=`</g></svg>`
  return svg+'\n'
}
export async function renderGif(data,mobile=false){
  const sharp=createRequire(import.meta.url)('sharp')
  const frames=[]
  const cache=new Map()
  for(let frame=0;frame<48;frame++){
    const svg=graph(data,mobile,frame)
    if(!cache.has(svg))cache.set(svg,await sharp(Buffer.from(svg)).png().toBuffer())
    frames.push(cache.get(svg))
  }
  return sharp(frames,{join:{animated:true}})
    .gif({loop:0,delay:100,dither:0,effort:5,interPaletteMaxError:6})
    .toBuffer()
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const cache=process.argv[2]
  let html
  if(cache)html=readFileSync(cache,'utf8')
  else{
    const res=await fetch(source,{headers:{'User-Agent':'W5U7-profile','Accept-Language':'en-US'},signal:AbortSignal.timeout(20000)})
    if(!res.ok)throw Error('Calendar returned HTTP '+res.status)
    html=await res.text()
  }
  const points=calendar(html,process.env.PREVIEW_DATE?Date.parse(process.env.PREVIEW_DATE):Date.now())
  const output=await renderGif(points)
  const small=await renderGif(points,true)
  writeFileSync(new URL('../assets/activity.gif',import.meta.url),output)
  writeFileSync(new URL('../assets/activity-mobile.gif',import.meta.url),small)
  console.log(points.at(0).date,'to',points.at(-1).date, points.reduce((n,d)=>n+d.count,0),'contributions')
}
