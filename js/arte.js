// Cada instancia tiene sus propios degradados para permitir cambios de color.
let serial=0
const tonos=['#ff5414','#b4b4ad','#585766','#363636']
function art(body,color,label,box='0 0 500 500'){
 const id='g'+serial++
 return `<svg role="img" aria-label="${label}" viewBox="${box}" xmlns="http://www.w3.org/2000/svg"><defs>
 ${Object.entries({coat:[color,'#fff6',color,'#0008',color],ink:['#080809','#363638','#111114','#020203','#29292d'],skin:['#8b4433','#ffc49a','#df8865','#813e32'],metal:['#555','#fff','#777','#fff'],glass:['#07070a','#44424b','#000','#15151a']}).map(([k,v])=>`<linearGradient id="${id+k}" x2="90%" y2="38%">${v.map((s,i)=>`<stop offset="${i/(v.length-1)}" stop-color="${s.includes('#fff6')?color:s.startsWith('#0008')?color:s}"/>`).join('')}</linearGradient>`).join('')}
 <linearGradient id="${id}shade" x2="80%" y2="50%"><stop stop-opacity=".65"/><stop offset=".28" stop-color="white" stop-opacity=".22"/><stop offset=".46" stop-opacity="0"/><stop offset=".8" stop-opacity=".52"/><stop offset="1" stop-opacity=".08"/></linearGradient>
 </defs><g stroke="#100e10" stroke-width="2" stroke-linejoin="round">${body.replaceAll('@',id)}</g></svg>`
}
const path=(d,f='ink',extra='')=>`<path d="${d}" fill="${f==='none'||f.startsWith('#')?f:'url(#@'+f+')'}" ${extra}/>`
const cloth=d=>path(d,'coat')+path(d,'shade')
const line=(d,c='#171416',w=2)=>path(d,'none',`stroke="${c}" stroke-width="${w}"`)
const mirror=s=>s+'<g transform="translate(500 0) scale(-1 1)">'+s+'</g>'
const shades=mirror(path('M49 174Q132 155 246 188L250 210Q232 207 218 246Q198 293 103 269Q66 259 49 174','glass','stroke-width="12"')+line('M74 190L182 184M80 198L121 194','#aaa',3)+path('M55 182L221 121L225 138L67 202'))
const legs=mirror(path('M250 42H153L120 133L99 293L110 306L84 423L102 445L94 461H216L222 357L213 335L251 170')+path('M126 169L203 181L193 277L111 265Z')+line('M126 190L198 200M113 307L188 331L123 317M99 421L186 446M149 67H250M167 69Q175 109 131 121','#79797b'))
function product(i,color=tonos[i%4]){
 let body=[
 mirror(cloth('M250 47Q151 34 160 133L77 170L12 388L78 413L139 272L129 453H251')+line('M161 133L250 180L215 91M172 151L179 255M129 425H250M143 391L190 322H251M77 174L123 254M23 362L87 390')),
 mirror(cloth('M250 54H159L151 119L73 153Q42 208 13 399L84 423L128 286L116 449H250Z')+line('M151 119H250M77 155L127 269M130 184H250M138 258H250M120 338H250M120 412H250M246 55V446M43 264L115 285M30 325L96 350M145 385L187 298','#211f20',5)),
 legs,
 path('M38 313L57 182Q79 145 102 201L172 223L213 148L364 258Q477 272 474 313V351Q337 388 42 351Z','#ecece9')+cloth('M45 291L60 190L91 216L83 245L166 259L219 189L261 219L204 296L155 278L99 309Z')+path('M244 306L304 233L356 265L315 273L295 312ZM40 314Q175 297 295 328L474 309V333L315 352L40 342Z')+line('M212 180L269 183M233 197L293 201M260 211L307 218','#888',6),
 cloth('M50 295Q56 92 219 112Q345 108 364 287L463 348Q401 394 214 316Z')+path('M210 316L364 287L463 348Q381 399 210 316')+line('M220 111Q184 163 214 314M225 114Q314 148 321 291M53 276L210 299L360 270'),
 shades][i]
 return art(body,color,['Buzo','Campera','Cargo','Zapatilla','Gorra','Lentes'][i])
}
// Retrato de campaña, capas de pelo, piel, óptica y nylon.
function model(i=0,view=0,portrait=false){
 const back=view===2, side=view%2, c=tonos[i]
 const hair=path('M332 119Q435 -3 494 129Q542 226 652 181Q585 244 534 209Q602 256 683 203Q622 321 500 255L547 296Q431 258 448 158Q432 88 361 149')+
 Array.from({length:12},(_,j)=>line(`M350 117Q448 ${-20+j*7} 476 147T${645+j*4} ${194+j*6}`,j%3?'#151416':'#454143',1.5)).join('')
 let head=hair+path('M267 180L358 167L371 270L404 301L285 366L208 298Q284 261 267 180','skin')+path('M267 181L353 163L313 247L258 281Z','#692f29')+
 path('M222 105Q283 44 355 110L339 189L305 226L246 251Q231 254 224 232L217 219L213 202L196 194L211 167Z','skin')+
 path('M207 139Q182 52 274 38Q374 20 393 115Q397 184 348 216L338 155L312 170L301 126Q247 134 224 90L214 137Z')+
 Array.from({length:8},(_,j)=>line(`M218 ${83+j*5}Q251 ${8+j*7} 367 ${94+j*7}`,'#484041',1)).join('')+
 path('M321 157C349 117 365 172 326 192L315 187','skin')+line('M329 166Q346 140 342 165L330 179','#71342c',4)+
 path('M201 137L243 139L311 129L345 143L303 151Q291 189 239 182L227 159L216 178L200 173Z','glass','stroke-width="5"')+
 line('M241 146L296 138M203 144H216','#ccc',2)+path('M261 144L246 179H255L276 142Z','#fff3','stroke="none"')+
 path('M211 210L223 205L231 207L245 205L225 218L215 216Z','#79302d')+line('M212 196L222 195M242 132L269 121','#441b18',3)+
 line('M329 184C299 232 361 236 343 182','#ded9d0',5)+line('M222 88Q254 125 218 175T232 292M229 95Q262 127 228 188T232 265','#161212',2)
 if(back)head=path('M232 152H363L379 306H218Z','skin')+path('M202 142C157 5 410 -12 395 139L358 218H245Z')+hair
 const sleeve=cloth('M176 314Q103 306 88 380Q52 399 61 456Q25 493 40 542L9 630Q-8 713 86 702L142 668L167 488L218 356Z')+
 line('M91 380Q129 362 182 414L109 388M61 456Q91 441 146 486L78 462M40 542Q79 514 141 567M17 613L99 644M44 665L106 679','#261819',3)+
 path('M66 447L154 470L113 425L189 431L123 493L144 536L61 467Z','#0003','stroke="none"')+line('M104 366L155 383M76 434L114 446M57 514L94 524','#ffffff66',5)
 let body=path('M187 402L211 524L172 633H412L377 508L401 384Z','skin')+
 path('M239 270Q273 365 354 263L413 302L404 385Q428 435 394 480L196 489L174 445Q153 414 196 366L178 310Z')+
 line('M195 458Q273 479 390 451M213 473L380 465','#686566')+
 path('M167 580L284 602L398 567L420 673H141Z')+line('M159 599L282 623L405 587','#666')+
 '<g transform="translate(-30 520) scale(1.28)">'+legs+'</g>'+
 path('M93 1100L211 1099L204 1154H39Q24 1129 93 1100M335 1103H446L507 1146L495 1156H333Z','#ddd')+
 sleeve+'<g transform="translate(575 -30) scale(-1 1.08)">'+sleeve+'</g>'+
 cloth('M253 263L148 232L160 299L113 327L163 399L107 587L139 675L211 644L191 494L230 332Z')+
 cloth('M358 252L453 198L463 271Q512 283 513 353L439 453L468 637L350 653L390 481L370 399L396 317Z')+
 line('M144 345L208 376M153 427L202 454M113 540L196 563M390 348L498 312M382 410L467 388M389 483L439 463M371 562L453 534M150 239L216 334L184 484L201 643M450 213L389 320L362 401L380 483L341 649','#24191a',4)+
 line('M157 248L222 335L190 485L208 640M456 220L397 322L371 400L389 482L349 650','#eee',3)+
 path('M407 372L475 354L472 390L405 409Z','#111')+line('M423 379L437 393L455 368','#fff',5)
 if(i===1||i===3||back)body+=cloth('M195 295L244 265Q295 304 359 260L410 304L383 426L405 545L175 555L194 404Z')+line('M187 513L402 505M196 480L231 426H346L385 476')+(back?path('M185 284Q300 164 406 281L320 390L250 378Z'):'')
 if(i===2)body+=path('M176 567L399 554L434 779H115Z')
 if(side)head='<g transform="translate(17 0) scale(.87 1)">'+head+'</g>';if(side)body='<g transform="translate(128 0) scale(.56 1)">'+body+sleeve+'</g>'
 const figure=body+head+(!back?line('M243 284Q267 384 363 273M241 292Q273 417 371 277','#d2c5af',3)+path('M284 352L302 354L289 376Z','metal'):'')
 return art(view===3?'<g transform="translate(580 0) scale(-1 1)">'+figure+'</g>':figure,c,'Conjunto '+['urbano','deportivo','noche','oversize'][i],portrait?'-20 0 660 715':'-20 0 640 1180')
}
