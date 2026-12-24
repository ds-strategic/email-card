/* Drew's email approval card v2 – mounts into #ec, reads the email from #em (JSON).
   Always Polished: the preview and both Copy buttons use the Polished builds (Gmail = table build,
   Outlook = Outlook-safe <p> build). No look choice; plain text is just paste-as-text.
   Fonts match each app's default so the email reads as typed there: Gmail = Arial 14px,
   Outlook = Aptos 11pt (Calibri, then Arial, where Aptos isn't installed).
   {{text}} = a question for (or ask of) the reader, marked with a dark blue star, words in normal color:
   in a paragraph it becomes its own paragraph with the star in front; in a list item or row it stays inline with the star at the end.
   Header strip: who + subject on every card; "n":[2,3] adds "Email 2 of 3" there and in every tap sent back to chat. */
(function(){
const $=i=>document.getElementById(i),root=$('ec'),M=JSON.parse($('em').textContent);
const css='.ec-l{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#3A5F9E;margin:10px 0 4px}.ec-l:first-child{margin-top:0}'+
'.ec-r{display:flex;flex-wrap:wrap;gap:6px;align-items:center}'+
'.ec-b{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:500;padding:7px 10px;border:1.5px solid #9AA8BD!important;border-left:5px solid var(--c,#888780)!important;border-radius:0!important;background:transparent!important;color:inherit!important;cursor:pointer;white-space:nowrap}'+
'.ec-b.on{background:#2F6DB5!important;color:#FFF!important;border:3px solid #14233C!important;border-left:6px solid #14233C!important}'+
'.ec-x{background:#4A4A47!important;color:#FFF!important;border:2px solid #2C2C2A!important}'+
'.ec-s{font-size:12px;font-weight:700;color:#1D9E75;margin-top:6px;min-height:16px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}'+
'.ec-t{font-size:12px;font-weight:500;padding:2px 8px;background:#2F6DB5!important;color:#FFF!important;border:1.5px solid #14233C!important;cursor:pointer;display:none}'+
'.ec-p{display:none;margin-top:6px;border:1.5px solid #9AA8BD;padding:8px 10px;max-height:280px;overflow:auto;background:#FFF;color:#222}.ec-p.open{display:block}'+
'.ec-sub{font-size:12px;opacity:.8;margin-bottom:6px}'+
'.ec-h{display:flex;flex-wrap:wrap;gap:2px 8px;align-items:center;font-size:13px;line-height:1.4;padding:5px 10px;margin-bottom:8px;border-left:5px solid #2F6DB5;background:rgba(47,109,181,.14)}'+
'.ec-n{font-size:12px;font-weight:700;padding:1px 7px;background:#14233C;color:#FFF;border:1px solid #9AA8BD;white-space:nowrap}.ec-w{font-weight:700}.ec-j{min-width:0;overflow-wrap:anywhere}';
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const X=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const SM='\u0001',tail=v=>String(v).replace(/\{\{\s*(.+?)\s*\}\}/g,'$1 '+SM);
const split=p=>String(p).split(/(\{\{.+?\}\})/).map(t=>t.trim()).filter(Boolean).map(t=>({p:t.replace(/^\{\{\s*(.+?)\s*\}\}$/,SM+' $1')}));
const I=v=>X(tail(v)).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" style="color:#185FA5;font-weight:bold;text-decoration:underline">$1</a>').split(SM).join('<span style="color:#0B3D91">★</span>');
const T=v=>tail(v).split(SM).join('★').replace(/\*\*(.+?)\*\*/g,'$1').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'$1 ($2)');
const LK=r=>(r.links||[]).map(l=>'['+l[0]+']('+l[1]+')').join(' · '),G='#0F6E56',C=r=>r.pick?'#1D9E75':'#888780',SG=String(M.sign||'Best,\nDrew').split('\n'),Bk=(M.b||[]).flatMap(x=>x.p?split(x.p):[x]);
const tight=(a,b)=>a&&(a.h||(a.p&&b&&(b.ul||b.ol)));
const plain=()=>Bk.map((x,i)=>(x.p?T(x.p):x.h?x.h+':':x.ul?x.ul.map(v=>'- '+T(v)).join('\n'):x.ol?x.ol.map((v,j)=>(x.start||1)+j+'. '+T(v)).join('\n'):x.total?x.total.join(': '):[x.name+(x.num?' – '+x.num:''),x.warn,x.detail&&T(x.detail),T(LK(x))].filter(Boolean).join('\n'))+(tight(x,Bk[i+1])?'\n':'\n\n')).join('')+SG.join('\n');
const two=(a,b,top)=>'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"'+(top?' style="border-top:1px solid #DDDDDD"':'')+'><tr><td style="font-weight:bold;padding-top:'+(top?6:0)+'px">'+a+'</td><td align="right" style="white-space:nowrap;font-weight:bold;color:'+G+';padding-top:'+(top?6:0)+'px">'+b+'</td></tr></table>';
const SP=sp=>'<tr><td height="'+sp+'" style="height:'+sp+'px;line-height:'+sp+'px;font-size:'+sp+'px">&nbsp;</td></tr>';
const gmail=()=>{const R=(h,sp)=>'<tr><td style="padding:0">'+h+'</td></tr>'+SP(sp);return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.55;color:#222222">'+Bk.map((x,i)=>{const sp=tight(x,Bk[i+1])?4:12;if(x.p)return R(I(x.p),sp);if(x.h)return R('<span style="font-size:11px;font-weight:bold;letter-spacing:.14em;text-transform:uppercase;color:#1F3A68">'+X(x.h)+'</span>',4);if(x.ul||x.ol){const g=x.ul?'ul':'ol';return R('<'+g+(x.ol&&x.start?' start="'+(+x.start)+'"':'')+' style="margin:0;padding-left:22px">'+(x.ul||x.ol).map(v=>'<li>'+I(v)+'</li>').join('')+'</'+g+'>',sp)}if(x.total)return R(two(X(x.total[0]),X(x.total[1]),1),sp);return '<tr><td style="padding:2px 0 2px 12px;border-left:4px solid '+C(x)+'">'+two(X(x.name),X(x.num||''))+(x.warn?'<div style="color:#B4531A;font-size:13px">'+X(x.warn)+'</div>':'')+(x.detail?'<div style="color:#5F5E5A;font-size:13px">'+I(x.detail)+'</div>':'')+(x.links?'<div style="font-size:13px">'+I(LK(x))+'</div>':'')+'</td></tr>'+SP(sp)}).join('')+R(SG.map(X).join('<br>'),0)+'</table>'};
const outlook=()=>{const F='font-family:Aptos,Calibri,Arial,Helvetica,sans-serif;font-size:11pt;line-height:1.5;',P=(h,e)=>'<p style="margin:0;'+F+(e||'')+'">'+h+'</p>',BL=P('&nbsp;'),S4='<p style="margin:0;font-size:4pt;line-height:4pt;mso-line-height-rule:exactly">&nbsp;</p>';return Bk.map((x,i)=>{const gap=tight(x,Bk[i+1])?'':BL;if(x.p)return P(I(x.p))+gap;if(x.h)return P(X(x.h),'font-size:8pt;font-weight:bold;letter-spacing:.14em;text-transform:uppercase;color:#1F3A68')+S4;if(x.ul||x.ol){const g=x.ul?'ul':'ol';return '<'+g+(x.ol&&x.start?' start="'+(+x.start)+'"':'')+' style="margin:4pt 0 0 0;">'+(x.ul||x.ol).map(v=>'<li style="margin:0 0 4pt 0;'+F+'">'+I(v)+'</li>').join('')+'</'+g+'>'+BL}if(x.total)return P('<b>'+X(x.total[0])+'</b> <b style="color:'+G+'">'+X(x.total[1])+'</b>')+gap;return P('<b>'+X(x.name)+'</b>'+(x.num?' <b style="color:'+G+'">'+X(x.num)+'</b>':'')+(x.warn?'<br><span style="color:#B4531A">'+X(x.warn)+'</span>':'')+(x.detail?'<br><span style="color:#5F5E5A;font-size:10pt">'+I(x.detail)+'</span>':'')+(x.links?'<br>'+I(LK(x)):''),'border-left:4px solid '+C(x)+';padding-left:10px')+gap}).join('')+P(SG.map(X).join('<br>'))};
const g=M.to!=='outlook',star=k=>(k==='gmail')===g?'★ ':'';
const btn=(id,label,c)=>'<span class="ec-b" id="'+id+'" role="button" tabindex="0" aria-pressed="false" style="--c:'+c+'">'+label+'</span>';
const N=Array.isArray(M.n)&&M.n[1]>1?'Email '+(+M.n[0])+' of '+(+M.n[1]):'',ref=N?N+' – '+(M.who?M.who+' – ':'')+M.subj:'';
root.innerHTML='<div class="ec-h">'+(N?'<span class="ec-n">'+N+'</span>':'')+(M.who?'<span class="ec-w">'+X(M.who)+'</span>':'')+'<span class="ec-j">'+X(M.subj)+'</span></div>'+
'<div class="ec-l">Copy to paste – nothing sent</div><div class="ec-r">'+btn('ec-cs','Copy subject','#1D9E75')+btn('ec-cg',star('gmail')+'Copy for Gmail','#1D9E75')+btn('ec-co',star('outlook')+'Copy for Outlook','#1D9E75')+'</div>'+
'<div class="ec-s"><span id="ec-st"></span><span class="ec-t" id="ec-pt" role="button" tabindex="0">Show preview ▾</span></div><div class="ec-p" id="ec-px"><div class="ec-sub">Subject: <span id="ec-pvt"></span></div><div id="ec-pvb"></div></div>'+
'<div class="ec-l">Or I put it in the app</div><div class="ec-r">'+btn('ec-dg','Gmail draft','#888780')+btn('ec-do','Outlook draft','#888780')+(M.send?btn('ec-sn','Send now – '+X(M.send),'#888780'):'')+'</div>'+
'<div class="ec-r" style="margin-top:10px"><input id="ec-in" type="text" placeholder="Changes, or a note with your pick" style="flex:1;min-width:140px"><span class="ec-b" id="ec-rv" role="button" tabindex="0" style="--c:#2F6DB5">Revise</span><span class="ec-b ec-x" id="ec-al" role="button" tabindex="0">All set</span></div>';
const st2=$('ec-st'),px=$('ec-px'),pt=$('ec-pt'),inp=$('ec-in');
const kb=(e,f)=>{if(!e)return;e.addEventListener('click',f);e.addEventListener('keydown',k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();f()}})};
const op=v=>{px.classList.toggle('open',v);pt.textContent=v?'Hide preview ▴':'Show preview ▾'};
const mark=id=>{root.querySelectorAll('.ec-b').forEach(b=>{if(b.id.slice(0,4)==='ec-c'){b.classList.toggle('on',b.id===id);b.setAttribute('aria-pressed',String(b.id===id));b.textContent=b.textContent.replace(/^✓ /,'');if(b.id===id)b.textContent='✓ '+b.textContent}})};
const show=h=>{$('ec-pvt').textContent=M.subj;$('ec-pvb').innerHTML=h;pt.style.display='inline-block';op(false)};
const fb=(el,ok)=>{op(true);const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);let d=false;try{d=document.execCommand('copy')}catch(e){}if(d){s.removeAllRanges();op(false);st2.textContent=ok}else st2.textContent='Selected – press Ctrl+C or long-press Copy.'};
const put=(el,p,ok)=>{st2.textContent='Copying…';try{if(!navigator.clipboard||!window.ClipboardItem)throw 0;navigator.clipboard.write([new ClipboardItem(p)]).then(()=>{st2.textContent=ok},()=>fb(el,ok))}catch(e){fb(el,ok)}};
const B=(x,y)=>new Blob([x],{type:y});
const body=(id,h,app)=>{mark(id);show(h);put($('ec-pvb'),{'text/html':B(h,'text/html'),'text/plain':B(plain(),'text/plain')},'✓ Copied for '+app+' – paste it in')};
kb($('ec-cg'),()=>body('ec-cg',gmail(),'Gmail'));kb($('ec-co'),()=>body('ec-co',outlook(),'Outlook'));
kb($('ec-cs'),()=>{mark('ec-cs');put($('ec-pvt'),{'text/plain':B(M.subj,'text/plain')},'✓ Subject copied')});
kb(pt,()=>op(!px.classList.contains('open')));
show(g?gmail():outlook());
const say=m=>{const n=inp.value.trim();sendPrompt((ref?ref:'Email')+': '+m+(n?' · Note: '+n:''))};
kb($('ec-dg'),()=>say('Gmail draft'));kb($('ec-do'),()=>say('Outlook draft'));kb($('ec-sn'),()=>say('Approve & send ('+M.send+')'));
kb($('ec-rv'),()=>{if(inp.value.trim())say('Revise');else{inp.focus();st2.textContent='Type the change first.'}});
inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&inp.value.trim()){e.preventDefault();say('Revise')}});
kb($('ec-al'),()=>sendPrompt('All set – close out'+(ref?' · '+ref:'')));
})();
