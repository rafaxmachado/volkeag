// Perfis do casting, seleção da marca, janela de reels, barra fixa e brief rápido.
{
const {cast,fmt,esc,$,draw}=window.VK;
const T={MUSICA:'Música',BELEZA:'Beleza',BEAUTY:'Beleza',DIVERSIDADE:'Diversidade',MODA:'Moda',FASHION:'Moda',LIFESTYLE:'Lifestyle',EMPODERAMENTO:'Empoderamento',GAMER:'Games',ARTE:'Arte',ALTERNATIVA:'Alternativo',ENTRETENIMENTO:'Entretenimento',HUMOR:'Humor',MAKEUP:'Maquiagem',TRAVEL:'Viagem',LUXO:'Luxo',GASTRONOMIA:'Gastronomia'};
const STD=['Visualizações','Interações','Alcance'];
// Dados do "Casting 2026 atualizado" (PDF da Volke).
const P={
liaclark:{x:'352K',t:'MUSICA BELEZA DIVERSIDADE MODA',a:['25–34','21–24'],w:'30%',m:'70%',mt:[['630K','Média de views por post'],['61K','Média de contas alcançadas'],['10K','Média de interações']],b:'Pioneira do funk LGBTQIA+ e uma das primeiras drag queens a estourar na música brasileira. Em 2026, comemorou 10 anos de carreira com a turnê do álbum Fenomenal, no Brasil e na Europa.'},
baddiebony:{x:'227K',t:'MUSICA LIFESTYLE EMPODERAMENTO GAMER',a:['25–34','21–24'],w:'59%',m:'41%',mt:[['208K','Média de views por post'],['33K','Média de contas alcançadas'],['411','Média de interações']],b:'Uma das vozes mais comentadas do rap brasileiro. Lançou o álbum KM2 em 2025, sobre autoestima, autonomia e periferia, e foi a primeira artista brasileira a se apresentar no From The Block, em Nova York.'},
miabadgyal:{x:'23K',t:'MUSICA ARTE DIVERSIDADE ALTERNATIVA',a:['25–34','18–24'],w:'39%',m:'60%',mt:[['636K','Média de views por post'],['10K','Interações'],['88K','Alcance']],b:'Multiartista travesti da Zona Leste de São Paulo, chamada de “princesa do underground”. O álbum MUCHO SEXY (2025), entre funk, reggaetón e eletrônica, ganhou versão ao vivo com audiovisual em 2026.'},
jvgoncalves__:{t:'ARTE LIFESTYLE ENTRETENIMENTO',a:['18–24','25–34'],w:'15%',m:'85%',mt:[['4M'],['214K'],['271K']],b:'Ator, João Victor mostra os bastidores da carreira, a rotina e os looks, com uma conversa próxima e um engajamento alto no Instagram.'},
brunamarinii:{t:'ENTRETENIMENTO LIFESTYLE MODA',a:['25–34','18–24'],w:'87,2%',m:'12,8%',mt:[['8.7M'],['447K'],['2.2M']],b:'Marini é referência no universo sáfico: fala de relacionamentos entre mulheres e da noite LGBTQIA+ com humor, e também produz festas e eventos para essa comunidade.'},
pedroggualberto:{t:'BEAUTY LIFESTYLE MODA',a:['25–34','18–24'],w:'42,1%',m:'57,9%',mt:[['3.3M'],['200K'],['2.2M']],b:'Pedro fala de moda masculina, streetwear e luxo, com compras, viagens e skincare no meio da rotina.'},
carolthome_:{t:'FASHION LIFESTYLE BEAUTY',a:['25–34','18–24'],w:'49,1%',m:'50,9%',mt:[['1M'],['180K'],['223K']],b:'Carol mistura trends de dança com moda, beleza e vida na praia, e leva o público para os bastidores de semanas de moda e eventos.'},
lupazos:{t:'HUMOR LIFESTYLE ENTRETENIMENTO',a:['25–34','18–24'],w:'84,5%',m:'15,4%',mt:[['168K'],['583K'],['1M']],b:'Luana Pazos é a cara do humor sobre Harry Potter e cultura pop: esquetes, transformações e unboxings de colecionáveis, com mais de 3 milhões de seguidores no TikTok.'},
marialuisaneves:{t:'BEAUTY LIFESTYLE MODA',a:['25–34','18–24'],w:'93,8%',m:'6,2%',mt:[['10M'],['40K'],['967K']],b:'Malu fala de looks, cuidados com o cabelo e beleza, e cobre eventos do setor com estética forte e um jeito sensível de contar histórias. No TikTok, passa de 1 milhão de seguidores.'},
kaanade:{t:'BEAUTY LIFESTYLE ENTRETENIMENTO',a:['25–34','18–24'],w:'91,8%',m:'8,2%',mt:[['57M'],['2.7M'],['1.4M']],b:'Kaanade faz vídeos curtos de humor e estilo que conversam com as tendências da internet, além de testes de comida, beleza e viagens. São quase 4 milhões de seguidores no TikTok, com público dentro e fora do Brasil.'},
'mariane.xs':{t:'HUMOR LIFESTYLE ENTRETENIMENTO',a:['25–34','18–24'],w:'92,1%',m:'7,9%',mt:[['2.5M'],['260K'],['578K']],b:'Mariane Xavier faz humor da vida em São Paulo: metrô, transporte público e situações que todo paulistano reconhece, além de dicas de filmes e cultura pop.'},
iguinhooi:{t:'MODA LIFESTYLE ENTRETENIMENTO',a:['25–34','18–24'],w:'77%',m:'23%',mt:[['11M'],['756K'],['6M']],b:'Igor mistura música, moda e momentos a dois: clipes, parcerias musicais e looks, sempre com estética cuidada.'},
talecof:{t:'HUMOR LIFESTYLE ENTRETENIMENTO',a:['25–34','18–24'],w:'43,9%',m:'56,1%',mt:[['13M'],['3.6M'],['5.1M']],b:'Tales mistura humor, lifestyle e entretenimento com estética contemporânea, e tem um dos engajamentos mais altos do casting: mais de 40 mil curtidas por post, em média, no Instagram.'},
bobcapelao:{t:'HUMOR LIFESTYLE',a:['18–24','24–34'],w:'78,7%',m:'21,3%',mt:[['1.5M'],['185K'],['515K']],b:'Conhecido no TikTok como “Bob Capelão, a rainha”, Bob faz humor do cotidiano com uma persona própria, em vídeos curtos que geram identificação imediata.'},
nathanypetrin:{t:'BEAUTY LIFESTYLE FASHION',a:['25–34','18–24'],w:'84,1%',m:'15,9%',mt:[['1M'],['76K'],['301K']],b:'Também das Irmãs Petrin, Nathany fala de amor-próprio, bem-estar e feminilidade com legendas poéticas, e leva as irmãs para os vídeos de rotina e humor no TikTok.'},
emmanuelcaxito:{t:'ENTRETENIMENTO LIFESTYLE HUMOR',a:['25–34','18–24'],w:'25,6%',mt:[['13M'],['581K'],['2M']],b:'Humor de casal ao lado da esposa, a creator Marcella Bragança: esquetes de ciúme, rotina a dois e viagens. No TikTok, a média passa de 1 milhão de visualizações por vídeo.'},
anadutravaz:{t:'FASHION LIFESTYLE BEAUTY',a:['25–34','18–24'],w:'92,1%',m:'7,9%',mt:[['1.4M'],['31K'],['208K']],b:'A “supervulgar” da internet. Ana fala de relacionamento, autoestima e sexualidade com deboche e sem filtro, em vídeos curtos e podcasts, com um posicionamento sex positive que incentiva liberdade e autoconfiança.'},
marianypetrin:{t:'BEAUTY LIFESTYLE MODA',a:['25–34','18–24'],w:'95,8%',m:'4,2%',mt:[['4.5M'],['92K'],['443K']],b:'Mary é uma das Irmãs Petrin, que cresceram no YouTube com o canal Beleza Teen. Hoje fala de moda, beleza, autocuidado e viagens para 2,2 milhões de seguidores no Instagram.'},
micheleollieer:{t:'GAMER LIFESTYLE MODA',a:['25–34','18–24'],w:'72,9%',m:'27,1%',mt:[['10M'],['298K'],['1.3M']],b:'Michele vive o universo alternativo: cosplay de terror e de personagens como Wandinha, moda gótica e games, com uma conversa direta e próxima do público jovem.'},
ismeiow:{t:'MAKEUP FASHION LIFESTYLE',a:['25–34','18–24'],w:'82,8%',m:'17,1%',mt:[['36.6M'],['1.8M'],['2.8M']],b:'Drag queen, maquiadora e youtuber de São Paulo. Ismeiow faz transformações de maquiagem artística, tutoriais e reviews com humor, e soma cerca de 5 milhões de seguidores nas redes.'},
'juliana.xerez':{t:'LIFESTYLE TRAVEL LUXO',a:['25–34','35–44'],w:'45%',m:'55%',mt:[['636K'],['174K'],['156K']],b:'Designer com marca própria de joias finas, Juliana cria conteúdo de styling, “arrume-se comigo”, acessórios e viagens, com olhar de luxo.'},
'kauana.h':{t:'GASTRONOMIA BEAUTY LIFESTYLE',a:['25–34','18–24'],w:'81,3%',m:'18,7%',mt:[['7.6M'],['256K'],['2M']],b:'Kauana conta histórias enquanto cozinha: receitas com humor e papo de amiga que fizeram dela uma das maiores creators de comida do TikTok, com mais de 7 milhões de seguidores.'},
gabiisteca:{t:'ARTE HUMOR LIFESTYLE',a:['25–34','18–24'],w:'68,5%',m:'32,5%',mt:[['12M'],['1.7M'],['3.6M']],b:'Gabriela Araujo faz humor com pé na arte: escreve, atua e roteiriza, e transita entre esquetes, poesia, curtas e teatro.'}
};window.VKP=P;window.VKT=T;
const WA='5531973037067';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const k=s=>String(s).replace('.',',').replace(/K$/,' mil').replace(/M$/,' mi');
const fm=n=>{const f=fmt(n);return f[0]+' '+f[1]};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- seleção ---------- */
let sel=new Set();try{sel=new Set(JSON.parse(localStorage.getItem('vk-sel')||'[]').filter(h=>cast.some(c=>c.h===h)))}catch(e){}
window.vkSel=sel;
const save=()=>{try{localStorage.setItem('vk-sel',JSON.stringify([...sel]))}catch(e){}};
const selBar=$('sel'),mbar=$('mbar');
const selMsg=()=>'Olá, Volke! Vim pelo site e montei uma seleção do casting:\n'+[...sel].map(h=>{const c=cast.find(x=>x.h===h);return `• ${c.n} (@${c.h})`}).join('\n')+'\nPodemos conversar?';
const syncSel=()=>{
  const n=sel.size;$('seln').textContent=n;$('selw').textContent=n===1?'creator na sua seleção':'creators na sua seleção';
  $('selnames').textContent=[...sel].map(h=>cast.find(c=>c.h===h).n).join(', ');
  $('selgo').href=wa(selMsg());selBar.hidden=!n;document.body.classList.toggle('hassel',!!n);
  document.querySelectorAll('.fav').forEach(b=>b.setAttribute('aria-pressed',String(sel.has(b.dataset.h))));
  const pb=document.querySelector('#pfin .pfsel');if(pb){const on=sel.has(pb.dataset.h);pb.setAttribute('aria-pressed',String(on));pb.querySelector('span').textContent=on?'Na sua seleção':'Adicionar à seleção'}
  syncBrief()};
const toggle=h=>{sel.has(h)?sel.delete(h):sel.add(h);save();syncSel()};
$('selclr').addEventListener('click',()=>{sel.clear();save();syncSel()});

/* ---------- filtros extras ---------- */
const seg=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$(id).querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));fn(b.dataset.v);draw()});
seg('size',v=>{window.vkSize=v});seg('net',v=>{window.vkNet=v});

/* ---------- perfil ---------- */
const pf=$('pf'),pfin=$('pfin');let cur=null,last=null;
const list=()=>[...document.querySelectorAll('#cast .ck')].map(x=>x.dataset.h);
let pfBase=null;
const openP=h=>{const c=cast.find(x=>x.h===h),d=P[h]||{};cur=h;
  const terr=(d.t||'').split(' ').filter(Boolean).map(x=>`<li>${esc(T[x]||x)}</li>`).join('');
  const nets=[['Instagram',fm(c.f)],c.v?['TikTok',fm(c.v)]:null,d.x?['X',k(d.x)]:null].filter(Boolean);
  const mt=(d.mt||[]).map((m,i)=>`<div><b>${esc(k(m[0]))}</b><span>${esc(m[1]||STD[i])}</span></div>`).join('');
  const both=d.w&&d.m;const pw=parseFloat((d.w||'0').replace(',','.'));
  const aud=d.w?`<div class="pfaud">${both?`<div class="bar" role="img" aria-label="${esc(d.w)} mulheres, ${esc(d.m)} homens"><i style="width:${pw}%"></i></div><div class="barl"><span><b>${esc(d.w)}</b> mulheres</span><span><b>${esc(d.m)}</b> homens</span></div>`:`<div class="barl"><span><b>${esc(d.w)}</b> mulheres</span></div>`}${d.a?`<p class="pfage"><span>Idade principal</span> ${d.a.map(esc).join(' e ')}</p>`:''}</div>`:'';
  const on=sel.has(h);
  pfin.innerHTML=`<div class="pfg"><div class="pfph"><img src="img/c/${esc(h)}.webp" alt="${esc(c.n)}"></div><div class="pfm">
  <span class="pfk">Casting Volke</span><h2 id="pfn">${esc(c.n)}</h2><a class="pfh" href="https://instagram.com/${esc(h)}">@${esc(h)}</a>
  ${terr?`<ul class="pft">${terr}</ul>`:''}<p class="pfbio">${esc(d.b||'')}</p></div></div>
  <div class="pfs"><h3>Seguidores</h3><div class="pfn">${nets.map(n=>`<div><b>${esc(n[1])}</b><span>${n[0]}</span></div>`).join('')}</div></div>
  ${mt?`<div class="pfs"><h3>Desempenho no Instagram</h3><div class="pfn">${mt}</div></div>`:''}
  ${aud?`<div class="pfs"><h3>Público</h3>${aud}</div>`:''}
  <div class="pfa"><a class="btn" href="${wa(`Olá, Volke! Vim pelo site e quero falar sobre ${c.n} (@${h}).`)}">Quero este creator <svg class="arrow"><use href="#arr"/></svg></a><button type="button" class="btn ghost pfsel" data-h="${esc(h)}" aria-pressed="${on}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17s-6.5-4-6.5-8.6A3.6 3.6 0 0 1 10 6.3a3.6 3.6 0 0 1 6.5 2.1C16.5 13 10 17 10 17z"/></svg><span>${on?'Na sua seleção':'Adicionar à seleção'}</span></button><button type="button" class="pflink" data-h="${esc(h)}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2.5-2.5a3.5 3.5 0 0 0-5-5l-1 1M11.5 8.5a3.5 3.5 0 0 0-5 0L4 11a3.5 3.5 0 0 0 5 5l1-1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><span>Copiar link do perfil</span></button></div>`;
  if(pf.hidden){last=document.activeElement;pf.hidden=false;document.body.classList.add('modal');requestAnimationFrame(()=>pf.classList.add('open'))}
  pf.querySelector('.pfp').scrollTop=0;pf.querySelector('.pfp').focus({preventScroll:true});
  const L=list(),i=L.indexOf(h);$('pfprev').disabled=i<=0;$('pfnext').disabled=i<0||i>=L.length-1;
  if(pfBase===null)pfBase=location.hash.startsWith('#casting/')?'#casting':(location.hash||'#home');try{history.replaceState(null,'','#casting/'+h)}catch(err){}};
const closeP=()=>{if(pf.hidden)return;if(pfBase!==null&&location.hash.startsWith('#casting/')){try{history.replaceState(null,'',pfBase)}catch(err){}}pfBase=null;pf.classList.remove('open');document.body.classList.remove('modal');setTimeout(()=>{pf.hidden=true;pfin.innerHTML=''},RM?0:350);if(last)last.focus({preventScroll:true})};
const stepP=d=>{const L=list(),i=L.indexOf(cur);if(L[i+d])openP(L[i+d])};
$('pfprev').addEventListener('click',()=>stepP(-1));$('pfnext').addEventListener('click',()=>stepP(1));
pf.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeP();const s=e.target.closest('.pfsel');if(s)toggle(s.dataset.h)});
$('cast').addEventListener('click',e=>{const f=e.target.closest('.fav');if(f){e.preventDefault();toggle(f.dataset.h);return}const c=e.target.closest('.ck');if(c)openP(c.dataset.h)});

/* ---------- campanhas em janela ---------- */
// Quando o site estiver no domínio próprio, troque para true: o reel toca dentro da janela.
const EMBED=true;
const lb=$('lb'),lbin=$('lbin');let lbLast=null;
document.addEventListener('click',e=>{const a=e.target.closest('.pk');if(!a)return;e.preventDefault();const href=a.dataset.href||'';const im=a.querySelector('img'),t=a.querySelector('.tag'),h=a.querySelector('h3'),w=a.querySelector('.who'),p=a.querySelector('p');
  const id=(href.match(/reel\/([^/]+)/)||[])[1];
  lbin.innerHTML=`<div class="lbm">${EMBED&&id?`<iframe src="https://www.instagram.com/reel/${esc(id)}/embed" title="${esc(h.textContent)}" loading="lazy" allowfullscreen></iframe>`:`<img src="${esc(im.getAttribute('src'))}" alt="">`}</div><div class="lbt"><span class="pfk">${esc(t?t.textContent:'')}</span><h2 id="lbn">${esc(h.textContent)}</h2><span class="pfh">${esc(w?w.textContent:'')}</span><p>${esc(p?p.textContent:'')}</p>${href?`<a class="btn" href="${esc(href)}" target="_blank" rel="noopener">Ver no Instagram <svg class="arrow"><use href="#arr"/></svg></a>`:''}</div>`;
  lbLast=a;lb.hidden=false;document.body.classList.add('modal');requestAnimationFrame(()=>lb.classList.add('open'));lb.querySelector('.lbp').focus({preventScroll:true})});
const closeL=()=>{if(lb.hidden)return;lb.classList.remove('open');document.body.classList.remove('modal');setTimeout(()=>{lb.hidden=true;lbin.innerHTML=''},RM?0:350);if(lbLast)lbLast.focus({preventScroll:true})};
lb.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeL()});

addEventListener('keydown',e=>{if(e.key==='Escape'){closeP();closeL()}if(!pf.hidden&&e.key==='ArrowRight')stepP(1);if(!pf.hidden&&e.key==='ArrowLeft')stepP(-1);
  if(e.key==='Tab'){const box=!pf.hidden?pf:!lb.hidden?lb:null;if(!box)return;const f=[...box.querySelectorAll('a[href],button:not([disabled]),iframe')].filter(x=>x.offsetParent);if(!f.length)return;
    if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}});
addEventListener('hashchange',()=>{closeP();closeL();const p=(document.querySelector('.page:not([hidden])')||{}).dataset;document.body.classList.toggle('oncontact',!!p&&p.p==='contato');document.body.classList.toggle('oncreators',!!p&&p.p==='creators')});

/* ---------- brief rápido ---------- */
const bf=$('bf');
const briefMsg=()=>{const v=n=>(bf.elements[n].value||'').trim();
  const lines=['Olá, Volke! Vim pelo site. Segue um brief rápido:',`Marca: ${v('marca')}`];
  if(v('nome'))lines.push(`Contato: ${v('nome')}`);
  lines.push(`Objetivo: ${v('obj')}`,`Prazo: ${v('prazo')}`,`Verba aproximada: ${v('verba')}`);
  if(sel.size)lines.push('Creators de interesse: '+[...sel].map(h=>cast.find(c=>c.h===h).n).join(', '));
  if(v('msg'))lines.push('',v('msg'));return lines.join('\n')};
function syncBrief(){if(!bf)return;$('bgo').href=wa(briefMsg());const s=$('bsel');if(s){s.hidden=!sel.size;s.querySelector('b').textContent=[...sel].map(h=>cast.find(c=>c.h===h).n).join(', ')}}
bf.addEventListener('input',()=>{$('berr').hidden=true;syncBrief()});bf.addEventListener('change',syncBrief);
bf.addEventListener('submit',e=>e.preventDefault());
$('bgo').addEventListener('click',e=>{if(!bf.elements.marca.value.trim()){e.preventDefault();$('berr').hidden=false;bf.elements.marca.focus()}});
$('bcp').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(briefMsg());b.textContent='Copiado'}catch(err){b.textContent='Não deu para copiar'}setTimeout(()=>b.textContent='Copiar texto',2200)});


/* ---------- inscrição de creators ---------- */
const cf=$('cf');
if(cf){
const at=x=>{x=x.trim();return x&&!x.startsWith('@')&&!x.includes('/')?'@'+x:x};
const cMsg=()=>{const v=n=>(cf.elements[n].value||'').trim();
  const l=['Olá, Volke! Sou creator e quero fazer parte do casting.',`Nome: ${v('nome')}`,`Instagram: ${at(v('ig'))}`];
  if(v('tt'))l.push(`TikTok: ${at(v('tt'))}`);if(v('cidade'))l.push(`Cidade: ${v('cidade')}`);
  l.push(`Conteúdo: ${v('cat')}`,`Seguidores no maior perfil: ${v('seg')}`);if(v('msg'))l.push('',v('msg'));return l.join('\n')};
const syncC=()=>{$('cgo').href=wa(cMsg())};
cf.addEventListener('input',()=>{$('cerr').hidden=true;syncC()});cf.addEventListener('change',syncC);cf.addEventListener('submit',e=>e.preventDefault());
$('cgo').addEventListener('click',e=>{const bad=['nome','ig'].find(n=>!cf.elements[n].value.trim());if(bad){e.preventDefault();$('cerr').hidden=false;cf.elements[bad].focus()}});
$('ccp').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(cMsg());b.textContent='Copiado'}catch(err){b.textContent='Não deu para copiar'}setTimeout(()=>b.textContent='Copiar texto',2200)});
syncC()}

/* ---------- PDF do casting ---------- */
let DL=null;try{if(window.claude&&claude.use)claude.use('downloads').then(d=>{DL=d}).catch(()=>{})}catch(err){}
document.querySelectorAll('a.dl').forEach(a=>a.addEventListener('click',e=>{if(!window.claude)return;e.preventDefault();if(!DL)return;
  const t=a.lastChild,orig=t.textContent;fetch(a.getAttribute('href')).then(r=>r.blob()).then(b=>DL.save({filename:'Casting Volke 2026.pdf',data:b})).catch(()=>{})}));

/* ---------- home ---------- */
if($('hstrip')){
  const fig=c=>`<figure><img src="img/c/${esc(c.h)}.webp" alt="" loading="lazy"><figcaption>${esc(c.n)}</figcaption></figure>`;
  const row=cast.map(fig).join('');$('hstrip').innerHTML=row+row;
  const tot=cast.reduce((a,c)=>a+c.f+c.v,0),nb=document.querySelectorAll('#blist li').length,ne=window.VK_EV||0;
  const st=[[String(cast.length),'creators no casting'],[`${Math.floor(tot/1e6)} mi`,'seguidores somados no Instagram e no TikTok'],[String(ne),'grandes festivais e eventos'],[(()=>{const d=new Date(),m=(d.getFullYear()-2024)*12+d.getMonth()-4,y=Math.floor(m/6)/2;return String(y).replace('.',',')})(),'anos de atuação']];
  $('hstats').innerHTML=st.map(s=>{const[n,u]=s[0].split(' ');return `<li><b>${esc(n)}${u?`<i>${esc(u)}</i>`:''}</b><span>${esc(s[1])}</span></li>`}).join('');
  if($('hpick')){const top=[...cast].sort((a,b)=>(b.f+b.v)-(a.f+a.v)).slice(0,5);
  $('hpick').innerHTML=top.map(c=>{const f=fmt(c.f),v=fmt(c.v);return `<article class="ck" data-h="${esc(c.h)}"><button type="button" class="cko" aria-label="Ver perfil de ${esc(c.n)}"></button><div class="cim"><img src="img/c/${esc(c.h)}.webp" alt="" loading="lazy"><span class="cmore">Ver perfil</span></div><b class="cn">${esc(c.n)}</b><span class="hd">@${esc(c.h)}</span><div class="cmeta"><span class="on"><b>${f[0]} ${f[1]}</b>Instagram</span>${c.v?`<span><b>${v[0]} ${v[1]}</b>TikTok</span>`:''}</div></article>`}).join('');
  $('hpick').addEventListener('click',e=>{const c=e.target.closest('.ck');if(c)openP(c.dataset.h)});}
}

/* ---------- link do perfil ---------- */
pfin.addEventListener('click',async e=>{const b=e.target.closest('.pflink');if(!b)return;const u=location.href.split('#')[0]+'#casting/'+b.dataset.h,sp=b.querySelector('span');
  try{await navigator.clipboard.writeText(u);sp.textContent='Link copiado'}catch(err){sp.textContent=u}setTimeout(()=>sp.textContent='Copiar link do perfil',2400)});
{const m=location.hash.match(/^#casting\/(.+)$/);if(m){const h=decodeURIComponent(m[1]);if(cast.some(c=>c.h===h))setTimeout(()=>openP(h),300)}}
addEventListener('hashchange',()=>{const m=location.hash.match(/^#casting\/(.+)$/);if(m){const h=decodeURIComponent(m[1]);if(cast.some(c=>c.h===h))setTimeout(()=>openP(h),420)}});

/* ---------- PDF da seleção ---------- */
let spP=null;const loadSP=()=>spP||(spP=new Promise((ok,no)=>{const s=document.createElement('script');s.src='pdf/sel-pdf.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)}));
$('selpdf').addEventListener('click',async e=>{const b=e.currentTarget;if(b.disabled||!sel.size)return;const t0=b.textContent;b.disabled=true;b.textContent=window.vkTr?window.vkTr('Gerando PDF…'):'Gerando PDF…';
  try{await loadSP();const doc=await window.vkSelPDF([...sel]);const name='Selecao Volke.pdf';
    if(window.claude){if(DL)await DL.save({filename:name,data:doc.output('blob')})}else doc.save(name)}
  catch(err){}finally{b.disabled=false;b.textContent=t0}});

/* ---------- para creators: fotos ---------- */
if($('crph')){const pick=['kauana.h','baddiebony','emmanuelcaxito'].filter(h=>cast.some(c=>c.h===h));$('crph').innerHTML=pick.map(h=>`<img src="img/c/${esc(h)}.webp" alt="" loading="lazy">`).join('')}

draw();syncSel();
const p0=(document.querySelector('.page:not([hidden])')||{}).dataset;document.body.classList.toggle('oncontact',!!p0&&p0.p==='contato');document.body.classList.toggle('oncreators',!!p0&&p0.p==='creators');
}
