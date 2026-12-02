import{readdirSync as R,readFileSync as F,mkdirSync as M,writeFileSync as W}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,isE=v=>v?.e!==undefined,isN=v=>v===+v,isS=v=>typeof v==='string',isB=v=>typeof v==='boolean',isA=Array.isArray;
const[DV,VA,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c})),tr=v=>isN(v)?0:isS(v)?1:2,MN=Math.min,MX=Math.max,th=e=>{throw e},lc=s=>s.toLowerCase(),uc=s=>s.toUpperCase(),LT='ABCDEFGHIJKLMNOPQRSTUVWXYZ',rn=(c,r)=>LT[c]+r;
const tn=v=>{if(isE(v))th(v);if(isN(v))return v;if(v===null)return 0;if(isB(v))return v?1:0;const s=v.trim();if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/.test(s))th(VA);return parseFloat(s)/(s.at(-1)==='%'?100:1)},tt=v=>{if(isE(v))th(v);if(v===null)return'';if(isS(v))return v;if(isB(v))return v?'TRUE':'FALSE';return String(Number(v.toPrecision(15)))},tb=v=>{if(isE(v))th(v);if(isB(v))return v;if(v===null)return false;if(isN(v))return v!==0;const s=lc(v);if(s==='true'||s==='false')return s==='true';th(VA)},ti=v=>Math.trunc(tn(v)),cmp=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=isN(b)?0:isS(b)?'':false;if(b===null)b=isN(a)?0:isS(a)?'':false;if(tr(a)!==tr(b))return tr(a)<tr(b)?-1:1;if(isS(a)){a=lc(a);b=lc(b)}return a<b?-1:a>b?1:0},ds=(y,m,d)=>{if(y<1900||y>9999)th(NU);const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;if(!(s>=61&&s<=2958465))th(NU);return s};
function ps(s){let i=0,pk=null;const RE=/^\$?([A-Za-z])\$?(\d+)$/,RL=[],pp=()=>pk??(pk=tk()),nx=()=>{const t=pp();pk=null;return t};
function tk(){while(s[i]===' ')i++;const c=s[i];if(c===undefined)return null;if(c==='"'){i++;let t='';for(;;){const j=s.indexOf('"',i);t+=s.slice(i,j);if(s[j+1]==='"'){t+='"';i=j+2}else{i=j+1;break}}return['s',t]}const m=/^(\d+\.?\d*|\.\d+|[A-Za-z0-9_$]+|<=|>=|<>|.)/.exec(s.slice(i));i+=m[0].length;return m[0]}
function pr(){const t=nx();if(t==='('){const v=ex(1);nx();return v}if(isA(t))return t;if(t==+t)return['n',+t];const m=t.match(RE);
if(m){const col=LT.indexOf(uc(m[1])),row=+m[2];if(pp()===':'){nx();const m2=nx().match(RE),c2=LT.indexOf(uc(m2[1])),r2=+m2[2],c1=MN(col,c2),r1=MN(row,r2),c3=MX(col,c2),r3=MX(row,r2);for(let r=r1;r<=r3;r++)for(let c=c1;c<=c3;c++)RL.push(rn(c,r));return['g',c1,r1,c3,r3]}RL.push(rn(col,row));return['r',col,row]}
if(pp()==='('){nx();const a=[];if(pp()===')')nx();else for(;;){a.push(ex(1));if(nx()!==',')break}return['c',uc(t),a]}
const u=uc(t);return u==='TRUE'||u==='FALSE'?['b',u==='TRUE']:['x']}
function sg(){const t=pp();if(t==='-'||t==='+'){nx();return['u',t,sg()]}let v=pr();while(pp()==='%'){nx();v=['u','%',v]}return v}
function ex(min){let v=sg();for(;;){const t=pp(),p={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}[t];if(p===undefined||p<min)return v;nx();v=['o',t,v,ex(p+1)]}}return[ex(1),RL]}
function sv(tx){const cs={},od=[],ed={},cc={};for(const ln of tx.split('\n'))if(ln){const[rf,c]=ln.split('\t');if(c[0]==='='){[cs[rf],ed[rf]]=ps(c.slice(1));od.push(rf)}else cs[rf]=c[0]==="'"?c.slice(1):c==='TRUE'||c==='FALSE'?c==='TRUE':/^-?\d+(\.\d+)?$/.test(c)?+c:c}
for(const rf of od){const sn={},st=[...ed[rf]];while(st.length){const x=st.pop();if(x===rf){cc[rf]=1;break}if(sn[x])continue;sn[x]=1;st.push(...(ed[x]||[]))}}
const mm={},wd=a=>a[0]==='r'?1:a[3]-a[1]+1,ht=a=>a[0]==='r'?1:a[4]-a[2]+1,ca=(a,r,c)=>a[0]==='r'?c2(rn(a[1],a[2])):c2(rn(a[1]+c-1,a[2]+r-1)),rg=a=>{if(!'rg'.includes(a[0]))th(VA);return a};
function c2(rf){if(!(rf in cs))return null;const c=cs[rf];if(!isA(c))return c;if(cc[rf])return CI;if(!(rf in mm)){mm[rf]=CI;try{mm[rf]=ev(c)}catch(e){if(!isE(e))throw e;mm[rf]=e}}return mm[rf]}
function co(a){if(a[0]==='r')return[ca(a,1,1)];if(a[0]==='g'){const o=[];for(let r=1;r<=ht(a);r++)for(let c=1;c<=wd(a);c++)o.push(ca(a,r,c));return o}return null}
function lk(v,ls,ty){let f=-1;for(let i=0;i<ls.length;i++){const c=ls[i];if(c===null||isE(c)||tr(c)!==tr(v))continue;const k=cmp(c,v);if(ty===0){if(k===0)return i}else if(ty>0?k>0:k<0)break;else f=i}return f}
function cl(nm,ag){const k='SUM,AVERAGE,MIN,MAX,COUNT,CONCAT,IF,LEFT,RIGHT,LEN,DATE,YEAR,MONTH,DAY,VLOOKUP,INDEX,MATCH'.split(',').indexOf(nm),A=ag.length,[a0,a1,a2,a3]=ag;if(k<0)th(NM);
if(k<6){if(A<1)th(VA);let s='',c=0;const ns=[];const o1=v=>{if(k===5)s+=tt(v);else if(k===4){if(isN(v))c++}else{if(isE(v))th(v);if(isN(v))ns.push(v)}};
for(const a of ag){const x=co(a);if(x)x.forEach(o1);else if(k===5)s+=tt(ev(a));else if(k===4){try{const v=ev(a);if(isN(v)||isB(v))c++;else if(isS(v)){tn(v);c++}}catch(e){if(!isE(e))throw e}}else ns.push(tn(ev(a)))}
if(k===5)return s;if(k===4)return c;if(k<2){if(k===1&&!ns.length)th(DV);const r=ns.reduce((a,b)=>a+b,0)/(k?ns.length:1);if(!isFinite(r))th(NU);return r}if(!ns.length)return 0;return k===2?MN(...ns):MX(...ns)}
if(k===6){if(A<2||A>3)th(VA);return tb(ev(a0))?ev(a1):A===3?ev(a2):false}
if(k<9){if(A<1||A>2)th(VA);const s=tt(ev(a0)),n=A===2?ti(ev(a1)):1;if(n<0)th(VA);return k===7?s.slice(0,n):s.slice(MX(0,s.length-n))}
if(k<10){if(A!==1)th(VA);return tt(ev(a0)).length}
if(k<11){if(A!==3)th(VA);return ds(ti(ev(a0)),ti(ev(a1)),ti(ev(a2)))}
if(k<14){if(A!==1)th(VA);const s=Math.floor(tn(ev(a0)));if(s<61||s>2958465)th(NU);const d=new Date(s*864e5-2209161600000);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k-11]}
if(k<15){if(A<3||A>4)th(VA);const v=ev(a0);if(v===null)th(NA);const t=rg(a1),col=ti(ev(a2)),ap=A===4?tb(ev(a3)):true;if(col<1)th(VA);if(col>wd(t))th(RF);const ix=lk(v,co(t[0]==='r'?t:['g',t[1],t[2],t[1],t[4]]),ap?1:0);if(ix<0)th(NA);return ca(t,ix+1,col)}
if(k<16){if(A<2||A>3)th(VA);const g=rg(a0),w=wd(g),h=ht(g),r1=ti(ev(a1)),row=A===3||!(h===1&&w>1)?r1:1,col=A===3?ti(ev(a2)):h===1&&w>1?r1:1;if(row<1||col<1)th(VA);if(row>h||col>w)th(RF);return ca(g,row,col)}
if(A<2||A>3)th(VA);const v=ev(a0);if(v===null)th(NA);const g=rg(a1),ty=A===3?Math.sign(ti(ev(a2))):1;if(wd(g)>1&&ht(g)>1)th(NA);const ix=lk(v,co(g),ty);if(ix<0)th(NA);return ix+1}
function ev(a){const t=a[0];if('nsb'.includes(t))return a[1];if(t==='x'||t==='g')th(t==='x'?NM:VA);if(t==='r'){const v=c2(rn(a[1],a[2]));if(isE(v))th(v);return v}if(t==='u'){const v=ev(a[2]);if(a[1]==='+')return v;const n=tn(v);return a[1]==='%'?n/100:n===0?0:-n}
if(t==='o'){const op=a[1],l=ev(a[2]);if(op==='&')return tt(l)+tt(ev(a[3]));if(!'+-*/^'.includes(op)){const c=cmp(l,ev(a[3]));return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[op]}const ln=tn(l),r2=tn(ev(a[3])),rs=op==='+'?ln+r2:op==='-'?ln-r2:op==='*'?ln*r2:op==='/'?(r2===0?th(DV):ln/r2):ln===0&&r2===0?th(NU):ln===0&&r2<0?th(DV):Math.pow(ln,r2);if(rs!==rs||!isFinite(rs))th(NU);return rs}
const v=cl(a[1],a[2]);if(isE(v))th(v);return v}
return od.map(rf=>{const v=c2(rf);return rf+'\t'+(isE(v)?v.e:v===null?'0':isN(v)?isFinite(v)?String(v):'#NUM!':isB(v)?v?'TRUE':'FALSE':JSON.stringify(v))+'\n'}).join('')}
for(const id of R(I)){M(O+'/'+id,{recursive:true});W(O+'/'+id+'/values.txt',sv(F(I+'/'+id+'/workbook.txt','utf8')))}
