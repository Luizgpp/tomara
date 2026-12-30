// Os seis visuais do Tomara. Cada um recebe o mesmo mapa e só muda o desenho.
// cena(st, ativo): a tela inicial. arte(p): o desenho de uma parte. st[p] = {ws, n, v, sub, nome}
window.VISUAIS=(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const T=(x,y,s,t,o='')=>`<text x="${x}" y="${y}" font-size="${s}" ${o}>${t}</text>`;
const D=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const ORD=['pes','exp','des','con'];
const bt=(p,s,at,inner)=>at?`<g class="isl" role="button" tabindex="0" data-a="ilha" data-p="${p}" aria-label="${s.nome}: ${s.sub}">${inner}</g>`:`<g>${inner}</g>`;
const pop=(w,s)=>w.novo?`<g class="pop">${s}</g>`:s;
const svg=(at,hh,inner)=>`<svg class="cena" viewBox="0 0 390 ${hh}" preserveAspectRatio="xMidYMin slice" ${at?'role="group" aria-label="Meu mapa"':'aria-hidden="true"'}>${inner}</svg>`;
const crop=(x,y,w,hh,inner)=>`<svg viewBox="${x} ${y} ${w} ${hh}" aria-hidden="true">${inner}</svg>`;

/* arquipélago */
const arqui=(()=>{
const ilha=(x,y,k,top,lit,side,inner)=>`<g transform="translate(${x} ${y}) scale(${k})">
<ellipse cx="6" cy="26" rx="118" ry="24" fill="#04384a" opacity=".45"/>
${D('M-112 10C-116 26-70 40-6 40S110 30 114 12C112 2 60-6 0-6S-108 0-112 10z','#bff0e4','opacity=".55"')}
${D('M-100 6C-104 20-62 32-4 32S100 24 102 8C100-2 56-8 0-8S-98-4-100 6z','#ffe3a6')}
${D('M-100 6C-104 20-62 32-4 32S100 24 102 8c-6 10-50 16-104 16S-92 16-100 6z','#e0a868')}
${D('M-86 2C-88-10-66-14-50-22-30-34 26-36 46-24c16 4 40 10 40 24-4 12-42 18-88 18S-84 14-86 2z',side)}
${D('M-86-2C-86-12-66-16-50-24-30-36 26-38 46-26c16 4 40 10 40 22-6 10-42 14-88 14S-82 8-86-2z',top)}
${D('M8-34c16 0 30 2 38 8 16 4 40 10 40 22-3 5-14 8-28 10C70-6 48-24 8-34z',lit)}
${inner}</g>
`;
const palm=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0C-3-18 2-34 8-46" stroke="#7a4a2c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M2-2C0-18 4-34 9-45" stroke="#b9794a" stroke-width="1.8" fill="none"/>${['M8-46C-6-58-20-54-26-42-14-46-2-46 8-46z','M8-46C0-64-12-68-22-64-8-60 2-54 8-46z','M8-46C10-62 22-68 32-62 20-60 14-54 8-46z','M8-46C22-56 36-50 40-38 30-44 18-46 8-46z','M8-46C16-42 24-34 24-24 18-32 12-38 8-46z'].map((d,i)=>D(d,i%2?'#2f9e6b':'#1c7a56')).join('')}</g>`;
const DF=`<defs>
<linearGradient id="ceu" x2="0" y2="1"><stop stop-color="#ff8f6b"/><stop offset=".55" stop-color="#ffb878"/><stop offset="1" stop-color="#ffe6a8"/></linearGradient>
<linearGradient id="mar" x2="0" y2="1"><stop stop-color="#f2b98a"/><stop offset=".05" stop-color="#4a9f9c"/><stop offset=".17" stop-color="#16788a"/><stop offset="1" stop-color="#063f58"/></linearGradient>
<radialGradient id="halo"><stop stop-color="#fff3c4" stop-opacity=".95"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>
<linearGradient id="feixe" x1="1" x2="0"><stop stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>
<clipPath id="c1"><rect width="390" height="844"/></clipPath></defs>`;
const I={exp:()=>ilha(92,322,.72,'#4e9f8a','#7cc79b','#2b6f6b',`${D('M-66 0L-26-92-12-74 6-128 30-86 40-94 78-2z','#56639c')}${D('M6-128L30-86 40-94 78-2H18C30-40 4-80 6-128z','#8a7fb4')}${D('M6-128l16 28-8 8-8-6-8 10-6-4z','#fff4e2')}${D('M-26-92l9 12-7 9-6-5-6 6z','#fff4e2')}<path d="M4-70c-6 22 8 34-2 66" stroke="#dff8ff" stroke-width="7" fill="none" stroke-linecap="round"/>`),des:()=>ilha(294,430,.8,'#3fa36c','#8fd07a','#226e59',`${D('M-8-10c4-22 2-36-4-54h24c-6 18-6 34 0 54z','#7b4a33')}${D('M6-64h14c-6 18-6 34 0 54H8c4-20 2-36-2-54z','#a86a45')}<g fill="#1f7a55"><circle cx="-28" cy="-76" r="30"/><circle cx="38" cy="-72" r="28"/><circle cx="4" cy="-104" r="36"/></g><g fill="#43ae69"><circle cx="-22" cy="-84" r="23"/><circle cx="42" cy="-80" r="21"/><circle cx="12" cy="-112" r="27"/></g><g fill="#9be07f" opacity=".9"><circle cx="48" cy="-88" r="10"/><circle cx="22" cy="-122" r="13"/></g><g fill="#ffb52e"><circle cx="-34" cy="-66" r="6"/><circle cx="-6" cy="-82" r="6"/><circle cx="26" cy="-88" r="6"/><circle cx="46" cy="-62" r="6"/><circle cx="-2" cy="-122" r="5"/></g>`),pes:()=>ilha(108,556,1,'#e9855e','#ffb27d','#a94b4c',`${palm(-66,-2,1)}<ellipse cx="8" cy="-4" rx="54" ry="7" fill="#8f3b43" opacity=".5"/>${D('M-36-4v-46l34-26 0 72z','#ffe9cf')}${D('M-2-76l52 10v62H-2z','#fffaf0')}${D('M-46-46L-4-86 2-76-38-40z','#c73e44')}${D('M-4-86l52 10 12 26-54-12z','#e8574f')}${D('M-4-86l52 10 2 5-52-9z','#ff8d74')}<rect x="8" y="-38" width="15" height="34" rx="7" fill="#2d5f8f"/><rect x="31" y="-42" width="12" height="13" fill="#ffc83d"/><rect x="-28" y="-40" width="10" height="13" fill="#ffc83d"/>${D('M-52-2c-2-10 6-14 12-10 6-8 18-2 16 8z','#5c9a4e')}`),con:()=>ilha(270,682,1.05,'#2c7f96','#5cc0bd','#174f6e',`${D('M-60 0c0-14 16-24 30-20 10-12 34-8 38 4 14-4 30 4 32 16z','#5b6b8c')}${D('M8-16c14-4 30 4 32 16H6z','#8898b5')}${D('M-22-14l7-82h22l7 82z','#fff')}${D('M-2-96h9l7 82H0z','#d9e2ee')}${D('M-19-44l2-20h26l2 20z','#e8574f')}${D('M-1-64h10l2 20H0z','#b93b44')}<rect x="-20" y="-101" width="32" height="6" rx="2" fill="#23385c"/><rect x="-13" y="-117" width="18" height="16" fill="#ffe27a"/>${D('M-17-117L-4-131 9-117z','#e8574f')}${D('M-4-131l13 14h-9z','#b93b44')}${palm(58,4,.8)}`)};
const L={exp:[24,366],des:[212,486],pes:[38,616],con:[22,712]};
const lab=(p,s)=>`<g font-family="Gabarito" fill="#fff"><text x="${L[p][0]}" y="${L[p][1]}" font-size="21" font-weight="800">${s.nome}</text><text x="${L[p][0]}" y="${L[p][1]+19}" font-size="14.5" font-weight="600" fill="#e2fbf6">${s.sub}</text></g>${s.ws.slice(0,9).map((w,i)=>pop(w,`<circle cx="${L[p][0]+6+i*15}" cy="${L[p][1]+33}" r="${w.v?5.5:4}" fill="${w.v?'#ffd23f':'#0b5468'}" stroke="${w.v?'#fff6d2':'#bdeee4'}" stroke-width="1.6"/>`)).join('')}`;
const F=`<rect width="390" height="330" fill="url(#ceu)"/><circle cx="286" cy="258" r="130" fill="url(#halo)"/><circle cx="286" cy="262" r="42" fill="#fff6d2"/>
<g fill="#fff0cf" opacity=".75"><path d="M-20 196c30-16 60-6 74-2 14-14 48-12 58 2 20-2 40 2 46 8H-20z"/><path d="M262 158c14-10 34-8 42 0 12-8 40-4 48 6 20-2 44 2 50 6H252c0-6 4-10 10-12z" opacity=".7"/></g>
${D('M150 306c26-16 40-34 58-34s34 20 52 24 60-8 84 0 40 10 60 12v6H150z','#e59a78')}${D('M210 308c30-10 62-14 90-8s70-4 100 6v8H200z','#c97f70')}
<rect y="304" width="390" height="540" fill="url(#mar)"/>
<g fill="#fff3c8">${[[286,312,80,4,.9],[284,323,58,4,.8],[290,336,72,4.5,.65],[280,351,44,5,.55],[292,368,54,5,.4],[284,388,34,5,.3]].map(([x,y,w,h,o])=>`<rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" rx="${h/2}" opacity="${o}"/>`).join('')}</g>
<g stroke="#8fdcd0" stroke-linecap="round" fill="none" opacity=".5">${[[30,392,1],[190,352,.8],[346,470,1.1],[212,500,1.2],[20,498,1.2],[186,612,1.5],[30,690,1.7],[356,590,1.4],[60,742,1.8]].map(([x,y,k])=>`<path d="M${x-14*k} ${y}q${7*k} ${-5*k} ${14*k} 0t${14*k} 0" stroke-width="${2*k}"/>`).join('')}</g>
<path d="M118 338C200 366 330 372 306 428S96 470 98 540 330 620 268 694" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray=".1 10" stroke-linecap="round" opacity=".8"/>
`,X=`<path d="M258 566L-10 640v74z" fill="url(#feixe)" opacity=".32"/>`,B=`<g transform="translate(346 562) scale(.95)"><path d="M-40 14q30 7 78 0" stroke="#d9fff6" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>${D('M-20 2h42c-3 10-9 13-15 13h-14C-14 15-19 9-20 2z','#8a3b3a')}${D('M-20 2h42l-1 4h-40z','#d96a4e')}${D('M0-2v-40c14 10 20 24 22 40z','#fff8e6')}${D('M-3-2v-32c-9 8-13 20-14 32z','#ffcf6b')}</g>
`;
return{cena:(st,at)=>svg(at,844,DF+`<g clip-path="url(#c1)">${F}${['exp','des','pes'].map(p=>bt(p,st[p],at,I[p]()+lab(p,st[p]))).join('')}${X}${bt('con',st.con,at,I.con()+lab('con',st.con))}${B}</g>`),
 arte:p=>crop(...{exp:[6,220,172,140],des:[196,322,196,150],pes:[-12,440,240,164],con:[146,534,248,196]}[p],I[p]())}})();

/* selos */
const selos=(()=>{
const dente=(w,h,r=5,p=13)=>{let d=`M0 0`;const nx=Math.round(w/p),ny=Math.round(h/p),px=w/nx,py=h/ny;
 for(let i=0;i<nx;i++)d+=`h${(px-2*r)/2}a${r} ${r} 0 0 0 ${2*r} 0h${(px-2*r)/2}`;for(let i=0;i<ny;i++)d+=`v${(py-2*r)/2}a${r} ${r} 0 0 0 0 ${2*r}v${(py-2*r)/2}`;
 for(let i=0;i<nx;i++)d+=`h${-(px-2*r)/2}a${r} ${r} 0 0 0 ${-2*r} 0h${-(px-2*r)/2}`;for(let i=0;i<ny;i++)d+=`v${-(py-2*r)/2}a${r} ${r} 0 0 0 0 ${-2*r}v${-(py-2*r)/2}`;return d+'z'};
const selo=(x,y,w,h,rot,id,bg,art,nome,val,inkc)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><path d="${dente(w,h)}" fill="#0b1f52" opacity=".28" transform="translate(3 6)"/><path d="${dente(w,h)}" fill="#fffdf6"/><clipPath id="s${id}"><rect x="11" y="11" width="${w-22}" height="${h-22}"/></clipPath><g clip-path="url(#s${id})"><rect width="${w}" height="${h}" fill="${bg}"/>${art}</g>
<g font-family="Barlow Condensed" font-weight="700" fill="${inkc}">${T(19,h-22,nome.length>12?21.5:23,nome)}<text x="${w-20}" y="46" font-size="34" text-anchor="end">${val}</text></g></g>`;
const carimbo=(x,y,r,rot,l1,l2)=>`<g transform="translate(${x} ${y}) rotate(${rot})" fill="none" stroke="#1a1a2e" stroke-width="2.2" opacity=".82"><circle r="${r}"/><circle r="${r-6}" stroke-width="1.2"/><g stroke-width="2.2">${[-15,-5,5,15].map(k=>`<path d="M${r+3} ${k}q9-6 18 0t18 0 14 0"/>`).join('')}</g><g font-family="Barlow Condensed" font-weight="700" fill="#1a1a2e" stroke="none" text-anchor="middle">${T(0,-3,15,l1)}${T(0,14,15,l2)}</g></g>`;
const hat=(id,c,a,g=5,w=1.4)=>`<pattern id="${id}" width="${g}" height="${g}" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})"><rect width="${w}" height="${g}" fill="${c}"/></pattern>`;
const DF=`<defs>${hat('h1','#8d1f2c',45)}${hat('h2','#0d3b73',-45)}${hat('h3','#0d4a35',45)}${hat('h4','#14306b',90,4,1.2)}<clipPath id="c2"><rect width="390" height="844"/></clipPath></defs>`;
const I={pes:(n,v)=>selo(18,184,170,212,-2.5,1,'#ff9d7a',`<circle cx="118" cy="74" r="34" fill="#ffe08a"/>${D('M0 168c40-26 120-30 170-6v60H0z','#c4394a')}${D('M0 168c40-26 120-30 170-6v60H0z','url(#h1)','opacity=".45"')}${D('M34 158v-52l38-32v84z','#ffe6cf')}${D('M72 74l56 10v74H72z','#fffaf0')}${D('M34 158v-52l38-32v84z','url(#h1)','opacity=".25"')}${D('M22 112L70 66l8 10-46 44z','#7c1a2a')}${D('M70 66l58 11 13 30-62-14z','#a92638')}${D('M70 66l58 11 13 30-62-14z','url(#h1)','opacity=".6"')}<rect x="84" y="118" width="16" height="40" rx="8" fill="#7c1a2a"/><rect x="108" y="112" width="13" height="15" fill="#ffc91f"/><rect x="46" y="116" width="12" height="16" fill="#ffc91f"/>${D('M140 160c-6-20 4-34 10-48 8 14 16 30 8 48z','#1f7a55')}${D('M150 112c8 14 16 30 8 48h-8z','#0d4a35')}`,n,v,'#fff'),exp:(n,v)=>selo(204,204,168,206,2,2,'#9fdcf5',`${D('M0 150L48 64l22 30L104 34l64 110v70H0z','#2a6cc0')}${D('M104 34l64 110v30h-70c14-50-4-90 6-140z','#184a96')}${D('M104 34l64 110v30h-70c14-50-4-90 6-140z','url(#h2)','opacity=".6"')}${D('M104 34l20 34-10 9-9-7-10 13-8-8z','#fff')}${D('M48 64l12 17-9 11-7-7-9 8z','#fff')}<path d="M92 96c-10 26 12 38-2 82" stroke="#fff" stroke-width="13" fill="none"/><path d="M95 98c-8 26 12 38 0 80" stroke="#9fdcf5" stroke-width="2.5" fill="none"/>${D('M0 162c50-14 120-10 168 0v50H0z','#0d3b73')}${D('M0 170q14-7 28 0t28 0 28 0 28 0 28 0 28 0','none','stroke="#7fc4ec" stroke-width="2"')}`,n,v,'#fff'),des:(n,v)=>selo(24,430,176,208,1.5,3,'#ffe27a',`${D('M0 164c50-20 130-18 176 0v50H0z','#0b6b4a')}${D('M78 166c6-30 4-46-4-68h28c-6 24-6 40 2 68z','#7a4425')}${D('M90 98h12c-6 24-6 40 2 68H92c4-24 2-46-2-68z','#542b16')}<g fill="#17875c"><circle cx="56" cy="84" r="33"/><circle cx="122" cy="84" r="33"/><circle cx="88" cy="58" r="38"/></g>${D('M88 20a38 38 0 0 1 36 32 33 33 0 1 1-24 55c12-20 14-56-12-87z','#0d5a40')}${D('M88 20a38 38 0 0 1 36 32 33 33 0 1 1-24 55c12-20 14-56-12-87z','url(#h3)','opacity=".7"')}<g fill="#ff8a1f"><circle cx="48" cy="92" r="8"/><circle cx="76" cy="70" r="8"/><circle cx="104" cy="88" r="8"/><circle cx="132" cy="76" r="8"/><circle cx="92" cy="40" r="7"/><circle cx="60" cy="64" r="6"/></g>`,n,v,'#fff'),con:(n,v)=>selo(214,440,160,226,-2,4,'#1c4fb8',`${D('M78 70L0 40v62z','#ffe27a','opacity=".85"')}<g fill="#fff">${[[24,30],[48,18],[110,28],[136,60],[20,120],[134,104]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.8"/>`).join('')}</g>${D('M0 178c30-26 50-34 76-30s60 8 84 30v50H0z','#122a68')}${D('M62 156l8-72h26l8 72z','#fffdf6')}${D('M84 84h12l8 72H86z','url(#h4)','opacity=".75"')}${D('M66 122l3-22h28l3 22z','#e2394a')}<rect x="62" y="78" width="42" height="7" fill="#fffdf6"/><rect x="72" y="60" width="22" height="18" fill="#ffc91f"/>${D('M67 60l16-16 16 16z','#e2394a')}${D('M0 188q13-7 26 0t26 0 26 0 26 0 26 0 26 0','none','stroke="#7fa8f0" stroke-width="2"')}`,n,v,'#fff')};
const NM={pes:'Pessoal',exp:'Experiências',des:'Desenvolvimento',con:'Conquistas'},K={pes:[54,226,-12],exp:[238,246,-8],des:[62,650,6],con:[268,684,8]};
const MES=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];
const car=(p,s)=>{const w=s.ws.filter(w=>w.v).sort((a,b)=>a.v<b.v?1:-1)[0];if(!w)return'';const[a,m,d]=w.v.split('-');return pop(s.ws.find(w=>w.novo)||w,carimbo(K[p][0],K[p][1],29,K[p][2],+d+' '+MES[m-1],a))};
const F=`<rect width="390" height="844" fill="#ffc91f"/><g>${Array.from({length:16},(_,i)=>`<path d="M${i*28-10} 0h14l-8 14h-14z" fill="${i%2?'#0b6b4a':'#1c4fb8'}"/>`).join('')}</g><path d="M110 330C210 380 180 420 280 440S120 560 110 620 160 690 226 690" fill="none" stroke="#122a68" stroke-width="2.5" stroke-dasharray="7 7"/>`;
return{cena:(st,at)=>svg(at,844,DF+`<g clip-path="url(#c2)">${F}${ORD.map(p=>bt(p,st[p],at,I[p](NM[p],st[p].n)+car(p,st[p]))).join('')}</g><text x="24" y="742" font-family="Barlow Condensed" font-weight="600" font-size="19" fill="#122a68">Desejo vivido ganha carimbo com a data.</text>`),
 arte:p=>crop(...{pes:[10,174,196,232],exp:[190,194,196,226],des:[10,422,200,230],con:[204,426,186,250]}[p],DF+I[p](NM[p],''))}})();

/* fitas */
const fitas=(()=>{
const fita=(i,y,cor,luz,som,txt,amp,rot)=>{const L=460,h=44,p=(o)=>`M-40 ${o}C${60} ${o-amp} ${120} ${o+amp} ${200} ${o}S${340} ${o-amp} ${L} ${o+amp/2}`;
 return`<g transform="translate(0 ${y}) rotate(${rot} 195 0)"><g filter="url(#sb)"><path d="${p(0)}" stroke="${cor}" stroke-width="${h}" fill="none"/></g><path d="${p(0)}" stroke="url(#br${i%2})" stroke-width="${h}" fill="none"/><path d="${p(-h/2+4)}" stroke="${luz}" stroke-width="1.5" fill="none" opacity=".8" stroke-dasharray="3 3"/><path d="${p(h/2-4)}" stroke="${som}" stroke-width="1.5" fill="none" opacity=".8" stroke-dasharray="3 3"/><path id="t${i}" d="${p(8.5)}" fill="none"/><text font-family="Antonio" font-weight="700" font-size="20" letter-spacing=".6" fill="${cor==='#f08a00'?'#3a1140':'#fff'}"><textPath href="#t${i}" startOffset="62">${txt}</textPath></text>
 </g>`};
const laco=(y,cor,luz,som,amp,rot)=>`<g transform="translate(0 ${y}) rotate(${rot} 195 0)"><g transform="translate(338 ${-amp*.35})">${D('M0-4c-20-26-40-22-36-6s22 14 36 10z',cor)}${D('M0-4c20-26 40-22 36-6s-22 14-36 10z',cor)}${D('M-8-6c-10-10-20-11-20-5s12 7 20 7zM8-6c10-10 20-11 20-5s-12 7-20 7z',som)}${D('M-5 4l-20 44 13-5 5 12L4 6zM5 4l20 44-13-5-5 12L-4 6z',cor)}${D('M-5 4l-12 26 6 2L2 6zM5 4l12 26-6 2L-2 6z',som,'opacity=".55"')}<rect x="-9" y="-11" width="18" height="18" rx="5" fill="${luz}"/></g></g>`;
const cores={p:['#e0245e','#ff9dbc','#96103b'],e:['#0878d1','#8fd2ff','#05498a'],d:['#0c8f4d','#8fe6b0','#055a30'],c:['#f08a00','#ffd58a','#a85500']};
const DF=`<defs><filter id="sb" filterUnits="userSpaceOnUse" x="-60" y="-60" width="560" height="140"><feDropShadow dx="0" dy="7" stdDeviation="5" flood-color="#20103a" flood-opacity=".35"/></filter>
${[0,1].map(k=>`<linearGradient id="br${k}" gradientUnits="userSpaceOnUse" x1="-40" x2="460" y1="0" y2="0">${[[0,'#000',.18],[.16,'#fff',k?.24:.05],[.34,'#000',k?.02:.2],[.52,'#fff',k?.05:.24],[.72,'#000',.2],[.88,'#fff',.2],[1,'#000',.15]].map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`).join('')}<clipPath id="c3"><rect width="390" height="844"/></clipPath></defs>`.replace('height="844"','height="9999"');
const CO={pes:'p',exp:'e',des:'d',con:'c'},AMP=[7,-8,9,-7,7,-9,8,-7],ROT=[-3,2,-1.5,3.2,-2.6,1.6,-2,2.4];
const corta=(t,n)=>{t=[...t];return t.length>n?t.slice(0,n-1).join('').trim()+'…':t.join('')};
const cena=(st,at)=>{const ws=ORD.flatMap(p=>st[p].ws),n=Math.max(ws.length,1),hh=Math.max(844,206+n*64+130),lc=[];
 const itens=(ws.length?ws:[{t:'Escreva o primeiro',p:'pes',vazio:1}]).map((w,i)=>{const y=206+i*64,c=cores[CO[w.p]],a=AMP[i%8],r=ROT[i%8];const s=fita(i,y,...c,esc(corta(w.t.toUpperCase(),w.v?26:31)),a,r);if(w.v)lc.push(pop(w,laco(y,...c,a,r)));
  return !at?s:w.vazio?`<g class="isl" role="button" tabindex="0" data-a="novo" aria-label="Escrever o primeiro desejo">${s}</g>`:`<g class="isl" role="button" tabindex="0" data-a="abrir" data-id="${w.id}" aria-label="${esc(w.t)}. ${st[w.p].nome}${w.v?', vivido':''}">${s}</g>`}).join('');
 return svg(at,hh,DF+`<g clip-path="url(#c3)"><rect width="390" height="${hh}" fill="#fbd9e6"/>${itens}<g pointer-events="none">${lc.join('')}</g></g>`)};
return{cena,arte:p=>crop(150,-46,240,104,DF+fita(90,0,...cores[CO[p]],'',7,-2)+laco(0,...cores[CO[p]],7,-2))}})();

/* 4. vila: projeção isométrica, luz vinda da esquerda */
const vila=(()=>{const U=17,P=(x,y,z=0)=>[((x-y)*.866*U),((x+y)*.5*U-z*U)];
const poly=(ps,f)=>`<polygon points="${ps.map(p=>P(...p).map(n=>n.toFixed(1)).join()).join(' ')}" fill="${f}" stroke="${f}" stroke-width=".5" stroke-linejoin="round"/>`;
const box=(x,y,z,w,d,h,[t,l,r])=>poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],l)+poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],r)+poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],t);
const sh=(x,y,w,d,c,k=1)=>`<g opacity=".28">${poly([[x+w,y,0],[x+w+k,y-k*.35,0],[x+w+k,y+d-k*.35,0],[x+w,y+d,0]],c)}</g>`;
const fl=(x,y,z,w,h,c)=>poly([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],c);   /* na face esquerda (y fixo) */
const fr=(x,y,z,d,h,c)=>poly([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],c);   /* na face direita (x fixo) */
const casa=(x,y,w,d,h,rh,[wl,wr],[ra,rb],g)=>{const m=x+w/2,o=.18;return sh(x,y,w,d,g,1.3)
 +fr(x+w,y,0,d,h,wr)+poly([[x,y+d,0],[x+w,y+d,0],[x+w,y+d,h],[m,y+d,h+rh],[x,y+d,h]],wl)
 +poly([[x-o,y-o,h-o*.8],[m,y-o,h+rh],[m,y+d+o,h+rh],[x-o,y+d+o,h-o*.8]],ra)
 +poly([[x+w+o,y-o,h-o*.8],[m,y-o,h+rh],[m,y+d+o,h+rh],[x+w+o,y+d+o,h-o*.8]],rb)
 +fl(x+w*.36,y+d,0,w*.28,h*.62,'#2d2a6e')+fr(x+w,y+d*.18,h*.34,d*.22,h*.36,'#ffd84d')+fr(x+w,y+d*.6,h*.34,d*.22,h*.36,'#ffd84d')};
const arv=(x,y,k,[a,b,c],g)=>{const [X,Y]=P(x,y);return `<g transform="translate(${X} ${Y}) scale(${k})"><ellipse cx="9" cy="1" rx="16" ry="6" fill="${g}" opacity=".28"/><rect x="-2.5" y="-15" width="5" height="16" rx="2" fill="#7a4532"/><circle cy="-26" r="15" fill="${a}"/><path d="M9-38A15 15 0 0 1-6-12.500 16 16 0 0 0 9-38z" fill="${b}"/><circle cx="-5" cy="-32" r="5" fill="${c}"/></g>`};
const pin=(x,y,k,g)=>{const [X,Y]=P(x,y);return `<g transform="translate(${X} ${Y}) scale(${k})"><ellipse cx="8" cy="1" rx="14" ry="5" fill="${g}" opacity=".28"/><rect x="-2" y="-8" width="4" height="9" fill="#5c3a3a"/>${[[0,14],[-11,11.5],[-21,9]].map(([v,r])=>`<path d="M0 ${v-24}L${-r} ${v-5}Q0 ${v+1} 0 ${v}z" fill="#3fbf92"/><path d="M0 ${v-24}L${r} ${v-5}Q0 ${v+1} 0 ${v}z" fill="#14806a"/>`).join('')}</g>`};
const bandeira=(x,y,z,k=1)=>{const [X,Y]=P(x,y,z);return `<g transform="translate(${X} ${Y}) scale(${k})"><path d="M0 0V-31" stroke="#1d1b54" stroke-width="2.6" stroke-linecap="round"/><path d="M1-31c8-5 13 4 22-1v15c-9 5-14-4-22 1z" fill="#ff3d6e"/><path d="M12-29.500c4 1.600 7 .5 11-2.500v15c-4 3-7 3.600-11 1.600z" fill="#cf1f52"/></g>`};
const lote=(cx,cy,[t,l,r],inner)=>`<g transform="translate(${cx} ${cy})"><g transform="translate(10 26)" opacity=".2">${poly([[-3.3,-3.3],[3.3,-3.3],[3.3,3.3],[-3.3,3.3]],'#1d1b54')}</g>${box(-3.3,-3.3,-1,6.6,6.6,.55,['#9a6a58','#a8705a','#6d4150'])}${box(-3.3,-3.3,-.45,6.6,6.6,.45,[t,l,r])}${inner}</g>`;
const G='#0c4a3c';
const verde=['#7ddc8c','#46b86f','#2b8f62'],areia=['#ffd98f','#eeb15f','#c98350'],neve=['#a6e3f0','#64bcd8','#3f8fb8'],rosa=['#ffb0b8','#ef7f92','#c4587a'];
const A1=['#37b679','#1a8f63','#7fdf9f'],A2=['#ff9f43','#e2703a','#ffcf7a'];
const pes=lote(116,262,verde,poly([[-.5,3.3,0],[.5,3.3,0],[.5,.6,0],[-.5,.6,0]],'#ffe9b8')
 +arv(-2.5,-2.3,.95,A1,G)+arv(2.5,-2.5,.85,A1,G)
 +casa(-1.5,-1.9,3,2.5,1.7,1.35,['#fff4e6','#d9c3d8'],['#ff7a5c','#cf4358'],G)+box(.55,-1.4,2.4,.45,.45,1,['#fff','#f0dcd2','#b98fa0'])
 +arv(-2.6,1.6,.7,A2,G)+box(1.4,1.7,0,1.3,.4,.35,['#ffd84d','#f0a93a','#c4773a']));
const montes=(x,y,w,h,s)=>{const m=[x+w/2,y+w/2,h],f=(p,k)=>p.map((v,i)=>v+(m[i]-v)*k);const a=[x,y+w,0],b=[x+w,y+w,0],c=[x+w,y,0];return poly([a,b,m],'#7c86e8')+poly([b,c,m],'#4a4bb0')+poly([f(a,.62),f(b,.7),f(b,.58),m],'#fff')+poly([f(a,.62),f(b,.58),m],'#fff')+poly([f(b,.58),f(c,.66),m],'#c9cdf8')};
const exp=lote(278,384,neve,montes(-3,-3,3.6,4.3)+montes(-.6,-3.1,2.9,2.9)+pin(-2.7,1.2,.85,'#1d5a80')+pin(2.6,-.7,.8,'#1d5a80')
 +poly([[-1.3,1.1,0],[1.9,.7,0],[2.7,1.9,0],[1.6,3,0],[-.9,2.7,0]],'#2f7fd0')+poly([[-.9,1.5,0],[1.6,1.1,0],[2,1.7,0],[-.6,2,0]],'#5fb0ee')
 +(()=>{const [X,Y]=P(.8,2.2);return `<g transform="translate(${X} ${Y})"><path d="M-14-3h27c-2 7-6 9-10 9h-8c-5 0-8-3-9-9z" fill="#e2503f"/><path d="M0-5v-25C10-23 14-13 14-5z" fill="#fff"/><path d="M-2-5v-19C-9-18-12-11-12-5z" fill="#ffd84d"/></g>`})());
const des=lote(116,508,areia,arv(-2.5,-2.4,.9,A1,'#8a4a30')+box(-1.9,-2.1,0,3.8,2.7,.35,['#fff','#e9dccf','#b99aa8'])+sh(-1.6,-1.8,3.2,2.1,'#8a4a30',1.4)
 +box(-1.6,-1.8,.35,3.2,2.1,1.9,['#8f7bff','#7a62f0','#4a3aa8'])
 +[0,1,2,3].map(i=>box(-1.6+i*.86,.3,.35,.34,.3,1.9,['#fff','#fff','#c9bfe8'])).join('')+fr(1.6,-1.4,1,.5,.8,'#ffd84d')+fr(1.6,-.5,1,.5,.8,'#ffd84d')
 +box(-1.9,-2.1,2.25,3.8,2.7,.3,['#fff','#efe4f7','#b7a5d6'])
 +box(-1,-1.5,2.55,2,1.4,.3,['#ff6b6b','#e84a5f','#a82f58'])+box(-.8,-1.4,2.85,1.8,1.3,.3,['#ffe27a','#f3b83f','#c07f35'])+box(-.9,-1.6,3.15,1.7,1.3,.3,['#5fd3c4','#2fa9a5','#1b7286'])
 +arv(-2.6,1.7,.75,A2,'#8a4a30')+arv(2.5,1.9,.85,A1,'#8a4a30')+box(-.2,2,0,1.2,.4,.35,['#ff9f9f','#e2606e','#a83c5e']));
const con=lote(278,628,rosa,arv(-2.7,-2.3,.8,A1,'#8a2e58')+sh(-1.5,-1.5,3,3,'#8a2e58',1.6)
 +box(-2,-2,0,4,4,.4,['#fff','#eadcf0','#b598c4'])+box(-1.45,-1.45,.4,2.9,2.9,.45,['#fff','#e0cfe8','#a888bc'])+box(-.75,-.75,.85,1.5,1.5,.7,['#5a4fd0','#4038a8','#2a2478'])
 +(()=>{const [X,Y]=P(0,0,1.55);return `<g transform="translate(${X} ${Y})"><path d="M-9 0h18l-3-7h-12z" fill="#e59a1c"/><path d="M-3-6h6v-12h-6z" fill="#f3b22c"/><path d="M-18-50c-12-2-13 18 3 21M18-50c12-2 13 18-3 21" stroke="#e59a1c" stroke-width="5" fill="none"/><path d="M-19-56h38c0 24-6 38-19 40-13-2-19-16-19-40z" fill="#ffc933"/><path d="M4-56h15c0 24-6 38-19 40 8-8 7-24 4-40z" fill="#e59a1c"/><ellipse cy="-56" rx="19" ry="5" fill="#ffe89a"/><path d="M-12-48c0 10 2 18 6 23" stroke="#fff3c4" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>`})()
 +arv(2.7,-2,.7,A2,'#8a2e58')+arv(-2.6,2.5,.65,A2,'#8a2e58'));
const ponte=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1+7}L${x2} ${y2+7}" stroke="#5c4a94" stroke-width="15"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff6e4" stroke-width="15"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#c9b7dc" stroke-width="15" stroke-dasharray="1.500 9"/>`;
const rot=(x,y,n,s,e)=>`<g font-family="Bricolage Grotesque" text-anchor="${e||'start'}" fill="#1d1b54"><text x="${x}" y="${y}" font-size="20" font-weight="800">${n}</text><text x="${x}" y="${y+19}" font-size="14.5" font-weight="600">${s}</text></g>`;
const nuv=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0c0-14 16-20 26-12C32-28 60-26 62-8 76-12 86 0 78 8H6C2 8 0 4 0 0z" fill="#fff"/><path d="M4 7h74c5-4 4-10 0-13 0 8-20 9-34 8S14 4 4 7z" fill="#cfd8ff"/></g>`;
const LOT={pes,exp,des,con},C={pes:[116,262],exp:[278,384],des:[116,508],con:[278,628]},RT={pes:[374,222,'end'],exp:[20,398],des:[374,484,'end'],con:[20,700]};
const flags=(p,s)=>`<g transform="translate(${C[p]})">${s.ws.filter(w=>w.v).slice(0,5).map((w,i)=>pop(w,bandeira(-2.6+i*1.25,3.02,0,.82))).join('')}</g>`;
const F=`<rect width="390" height="844" fill="#a9baff"/>
${nuv(312,176,.75)}${nuv(-22,352,.8)}${nuv(18,664,.85)}
${ponte(170,300,224,346)}${ponte(224,420,170,470)}${ponte(170,546,224,592)}
`;
return{cena:(st,at)=>svg(at,844,`<g clip-path="url(#c4)">${F}${ORD.map(p=>bt(p,st[p],at,LOT[p]+flags(p,st[p])+rot(RT[p][0],RT[p][1],st[p].nome,st[p].sub,RT[p][2]))).join('')}</g><clipPath id="c4"><rect width="390" height="844"/></clipPath>`),
 arte:p=>crop(C[p][0]-112,C[p][1]-(p==='exp'?104:92),224,p==='exp'?190:178,LOT[p])}})();

/* 5. jardim: papel recortado */
const jardim=(()=>{
const ramo=(x,y,rot,k,c,n=5,w=17)=>{let s=`<path d="M0 4C4-30-4-60 2-${n*24+6}" stroke-width="${w*.72}"/>`;for(let i=0;i<n;i++){const Y=-10-i*23,L=54-Math.abs(i-1.4)*9;s+=`<path d="M0 ${Y}Q${L*.55} ${Y-2} ${L} ${Y-26}" stroke-width="${w-i}"/><path d="M0 ${Y-9}Q${-L*.55} ${Y-10} ${-L} ${Y-35}" stroke-width="${w-i}"/>`}return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" stroke="${c}" fill="none" stroke-linecap="round">${s}</g>`};
const flor=(x,y,k,c,m,n=7,rot=0)=>`<g transform="translate(${x} ${y}) scale(${k}) rotate(${rot})">${Array.from({length:n},(_,i)=>`<path transform="rotate(${i*360/n+(i%2?4:-3)}) scale(1 ${1+(i%3)*.07})" d="M-5-6C-22-22-19-47-3-52 15-54 23-26 6-6z" fill="${c}"/>`).join('')}<circle r="13" fill="${m}"/></g>`;
const botao=(x,y,rot,k,c,s,L=60)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><path d="M0 0C5-${L*.4} -3-${L*.7} 0-${L}" stroke="${s}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0-${L-6}C-19-${L} -17-${L+27} 1-${L+43} 18-${L+25} 18-${L-1} 0-${L-6}z" fill="${c}"/><path d="M-13-${L+4}C-9-${L-14} 9-${L-14} 14-${L+3} 6-${L-2} 4-${L+9} 0-${L+15} -4-${L+8} -7-${L-1} -13-${L+4}z" fill="${s}"/></g>`;
const haste=(a,b,c,d,s)=>`<path d="M${a} ${b}Q${a+9} ${(b+d)/2} ${c} ${d}" stroke="${s}" stroke-width="8" fill="none"/>`;

const PN={pes:{b:[0,158,208,306],bg:'#1f3fd1',ink:'#fff',s:'#0c1d78',c:['#ffc21a','#ff8fb0'],f:['#fff','#ff5a1f',7],r:()=>ramo(178,470,10,1.02,'#0f2596',6)+ramo(34,476,-9,.82,'#6fc3ff',5)},
 exp:{b:[212,158,178,250],bg:'#ff5a1f',ink:'#3d0716',s:'#7a1430',c:['#fff','#ffd9e2'],f:['#ffb3cb','#7a1430',6],r:()=>ramo(236,420,-6,.85,'#c92f12',5)+ramo(372,414,8,.78,'#ffc21a',5,16)},
 des:{b:[0,468,188,280],bg:'#ffb3cb',ink:'#3d0716',s:'#0a4a35',c:['#e3203f','#ffc21a'],f:['#e3203f','#ffc21a',8],r:()=>ramo(92,752,0,1.12,'#0b7a4b',6,19)},
 con:{b:[192,412,198,336],bg:'#0b7a4b',ink:'#fff',s:'#04382a',c:['#ffb3cb','#ffb3cb'],f:['#ffc21a','#e3203f',8],r:()=>ramo(232,756,-5,1,'#075a3a',7)+ramo(352,756,8,1.02,'#7fd36b',6)}};
const ALT=[96,62,110,74,88];
const pan=(p,ws,txt)=>{const{b:[x,y,w,h],bg,ink,s,c,f,r}=PN[p],m=Math.min(ws.length,5),k=Math.min(1.1,w/m/72+.22),id='j'+p;
 const it=ws.slice(0,5).map((d,i)=>{const cx=x+w*(i+.5)/m,B=y+h+4;if(!d.v)return[0,botao(cx,B,(i-(m-1)/2)*5,1,c[i%2],s,Math.min(ALT[i],h*.36))];const cy=y+Math.max(122,h*.45)+(i%2)*34,X=Math.max(x+44*k,Math.min(x+w-44*k,cx));return[1,haste(X,cy,cx,B,s)+pop(d,flor(X,cy,k,f[0],f[1],f[2],i*9))]}).sort((a,b)=>a[0]-b[0]).map(z=>z[1]).join('');
 return`<clipPath id="${id}"><path d="M${x} ${y+2}L${x+w-3} ${y}L${x+w} ${y+h-3}L${x+2} ${y+h}z"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>${r()}${it}</g>${txt?`<text x="${x+14}" y="${y+33}" font-family="Bagel Fat One" font-size="21" fill="${ink}">${txt.nome}</text><text x="${x+14}" y="${y+53}" font-family="Figtree" font-weight="700" font-size="14.5" fill="${ink}">${txt.sub}</text>`:''}`};
return{cena:(st,at)=>svg(at,844,`<rect width="390" height="844" fill="#fff"/>${ORD.map(p=>bt(p,st[p],at,pan(p,st[p].ws,st[p]))).join('')}`),
 arte:p=>{const[x,y,w,h]=PN[p].b;return crop(x,y+h*.2,w,h*.8,pan(p,[{},{v:1},{}]))}}})();

/* 6. lanternas na água */
const lanternas=(()=>{
const C={p:['#ffd2b0','#ff7f50','#b3392f','#ff8a55'],e:['#fff0b3','#ffbd3d','#b8691a','#ffc44f'],d:['#e3f7b0','#9ccf4a','#4c7f2c','#b2e05c'],c:['#ffd0dc','#f26b93','#96305f','#ff7fa6']};
const lan=(x,y,k,c,on)=>{const o=on?1:.62;return `<g transform="translate(${x} ${y}) scale(${k})">${on?`<circle cy="-24" r="92" fill="url(#g${c})"/>`:`<circle cy="-20" r="48" fill="url(#g${c})" opacity=".45"/>`}
<g opacity="${on?.85:.42}"><path d="M-21 8h42l-5 60q-16 8-32 0z" fill="url(#r${c})"/>${[18,28,39,51].map((v,i)=>`<path d="M${-26+i*2} ${v}q13-4 26 0t${26-i*2} 0" stroke="#052a30" stroke-width="${2.6+i*.7}" fill="none"/>`).join('')}</g>
<ellipse cy="8" rx="32" ry="7" fill="#04191f" opacity=".65"/><path d="M-29 3L0-5 29 3 0 13z" fill="#6b3f2a"/><path d="M-29 3L0 13v5L-29 7z" fill="#8a5434"/><path d="M29 3L0 13v5L29 7z" fill="#472519"/>
<g><path d="M-22-46L0-39V9L-22 2z" fill="url(#l${c})"/><path d="M22-46L0-39V9L22 2z" fill="url(#d${c})"/><path d="M-22-46L0-53 22-46 0-39z" fill="${on?'#fffbe8':C[c][0]}" opacity="${on?1:.8}"/>${on?`<path d="M-5-46q5-15 5-15t5 15q-5 5-10 0z" fill="#fff"/>`:`<path d="M-22-46L0-53 22-46 0-39V9L-22 2zM0-39L22-46V2L0 9z" fill="#0a2f3a" opacity=".34"/>`}
<path d="M-22-46L0-39 22-46M0-39V9M-22-22L0-15 22-22" stroke="${on?C[c][1]:'#123a42'}" stroke-width="1.300" fill="none" opacity=".75"/></g></g>`};
const rot=(x,y,n,s,c,a='start')=>`<g font-family="Lexend" text-anchor="${a}"><text x="${x}" y="${y}" font-size="18.500" font-weight="600" fill="#fff">${n}</text><text x="${x}" y="${y+19}" font-size="14" font-weight="500" fill="${C[c][0]}">${s}</text></g>`;
const defs=Object.entries(C).map(([k,[a,b,d,g]])=>`<radialGradient id="g${k}"><stop stop-color="${g}" stop-opacity=".62"/><stop offset=".45" stop-color="${g}" stop-opacity=".17"/><stop offset="1" stop-color="${g}" stop-opacity="0"/></radialGradient><linearGradient id="r${k}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".3" stop-color="${b}" stop-opacity=".7"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></linearGradient><radialGradient id="l${k}" cx=".75" cy=".62" r=".9"><stop stop-color="#fffbe0"/><stop offset=".35" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient><radialGradient id="d${k}" cx=".2" cy=".62" r="1"><stop stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${d}"/></radialGradient>`).join('');
const DF=`<defs>${defs}<linearGradient id="nt" x2="0" y2="1"><stop stop-color="#0b2b45"/><stop offset="1" stop-color="#2b6a78"/></linearGradient><linearGradient id="ag" x2="0" y2="1"><stop stop-color="#1f5f6d"/><stop offset=".25" stop-color="#0d4453"/><stop offset="1" stop-color="#05212f"/></linearGradient><clipPath id="c6"><rect width="390" height="844"/></clipPath></defs>`,F=`<rect width="390" height="260" fill="url(#nt)"/><path d="M0 214c40-34 70-30 104-46 30-14 52 8 88 14 34 4 60-34 98-34 40 0 60 30 100 34v70H0z" fill="#1b5060"/><path d="M0 236c30-16 60-10 90-20s60 2 100 6 60-20 100-18 60 14 100 12v36H0z" fill="#103c4b"/>
<rect y="244" width="390" height="600" fill="url(#ag)"/><g stroke="#5aa6ab" stroke-linecap="round" fill="none" opacity=".3">${[[60,262,1],[300,268,1.1],[176,300,1.2],[350,342,1.2],[30,392,1.4],[214,420,1.3],[352,500,1.5],[24,548,1.5],[196,610,1.6],[360,664,1.8],[40,730,1.9]].map(([x,y,k])=>`<path d="M${x-18*k} ${y}h${36*k}M${x-6*k} ${y+5*k}h${20*k}" stroke-width="${1.500*k}"/>`).join('')}</g>
`;
const R={pes:[48,200,330,.64,'p'],exp:[196,352,446,.8,'e'],des:[50,184,572,.92,'d'],con:[212,348,700,1.05,'c']},RT={pes:[368,304,'end'],exp:[22,434],des:[368,556,'end'],con:[22,684]};
const fila=(p,ws)=>{const[a,b,y,k,c]=R[p],l=ws.slice(0,5),m=l.length;return l.map((w,i)=>[y+(i%2?-26:4)*k,w,m===1?(a+b)/2:a+(b-a)*i/(m-1)]).sort((x,z)=>x[0]-z[0]).map(([yy,w,x])=>w.v?pop(w,lan(x,yy,k*(m>4?.86:1),c,1)):lan(x,yy,k*(m>4?.8:.95),c)).join('')};
return{cena:(st,at)=>svg(at,844,DF+`<g clip-path="url(#c6)">${F}${ORD.map(p=>bt(p,st[p],at,fila(p,st[p].ws)+rot(RT[p][0],RT[p][1],st[p].nome,st[p].sub,R[p][4],RT[p][2]))).join('')}</g>`),
 arte:p=>crop(-90,-84,180,140,DF+lan(0,0,1,R[p][4],1))}})();
return{vila:{...vila,n:'Vila',d:'Um bairro em miniatura. Cada desejo vivido finca uma bandeira.'},
 jardim:{...jardim,n:'Jardim',d:'Papel recortado. Cada desejo é um botão que abre em flor.'},
 lanternas:{...lanternas,n:'Lanternas',d:'Um lago à noite. O desejo vivido se acende.'},
 arquipelago:{...arqui,n:'Arquipélago',d:'Ilhas ao amanhecer. O desejo vivido vira uma luz.'},
 selos:{...selos,n:'Selos',d:'Uma coleção de selos. O desejo vivido ganha carimbo.'},
 fitas:{...fitas,n:'Fitas',d:'Uma fita por desejo. O vivido ganha um laço.'}};
})();
