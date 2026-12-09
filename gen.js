/* 자동 생성 문제 — 누를 때마다 숫자·표·문장 조합을 새로 뽑아 문제를 만든다.
   GEN 배열의 각 항목: {s 과목, u 단원, t 유형, f: 문제 객체를 돌려주는 함수}
   f가 돌려주는 객관식 문제는 o[0]이 정답이 아니어도 되며 a에 정답 번호를 넣는다. */
(function(){
const R = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const pick = a => a[Math.floor(Math.random()*a.length)];
const shuf = a => {a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd = (a,b) => {a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const M = '−';
const eul = n => (n%10===0 || [1,3,6,7,8].includes(n%10)) ? '을' : '를';
const sn = n => n<0 ? M+(-n) : String(n);           // −3
const pn = n => n<0 ? `(${M}${-n})` : `(+${n})`;      // (−3), (+3)
const SUP = {0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹'};
const sup = n => String(n).split('').map(c=>SUP[c]).join('');
/* 정답 + 오답 후보로 5지선다를 만든다. 후보가 모자라면 fill()로 채운다. */
function mc(q, ans, cands, fill, extra){
  const o = [String(ans)];
  for(const c of cands){ const s=String(c); if(!o.includes(s) && o.length<5) o.push(s); }
  let guard = 0;
  while(o.length<5 && guard++<200){ const s=String(fill()); if(!o.includes(s)) o.push(s); }
  return Object.assign({t:'mc', q, o, a:0}, extra||{});
}
const numFill = (v, d) => () => v + (Math.random()<.5?-1:1)*R(1, d||5);
function frac(n, d){ if(d<0){n=-n;d=-d} const g=gcd(n,d)||1; n/=g; d/=g; return d===1 ? sn(n) : (n<0? M:'')+Math.abs(n)+'/'+d; }
function lin(a, b, v){ v=v||'x'; let s = a===0 ? '' : (a===1? v : a===-1? M+v : sn(a)+v);
  if(b!==0) s += s ? (b>0?' + ':' − ')+Math.abs(b) : sn(b); return s || '0'; }
const piStr = (n, d) => { const g=gcd(n,d); n/=g; d/=g; return (n===1&&d===1?'':n)+'π'+(d===1?'':'/'+d); };
const GEN = [];
const add = (s,u,f,t,st) => GEN.push({s,u,f,t:t||'mc',st:!!st});

/* ───────── 수학 ───────── */
/* Ⅰ 소인수분해 */
const fac = m => Object.entries(m).filter(([,e])=>e>0).map(([p,e])=>p+(e>1?sup(e):'')).join(' × ');
add('mat',1,()=>{
  let m, n;
  do{ m={2:R(0,4),3:R(0,3),5:R(0,2),7:R(0,1)}; n=Object.entries(m).reduce((v,[p,e])=>v*p**e,1); }
  while(n<24 || n>720 || Object.values(m).filter(e=>e>0).length<2);
  const bad = [];
  for(const p of Object.keys(m)) if(m[p]>0){ bad.push(fac({...m,[p]:m[p]+1})); if(m[p]>1) bad.push(fac({...m,[p]:m[p]-1})); }
  const ps=Object.keys(m).filter(p=>m[p]>0); if(ps.includes('2')&&m[2]>=2) bad.push(fac({...m,2:m[2]-2})+' × 4');
  const jo = n%10===0 || [1,3,6,7,8].includes(n%10) ? '을' : '를';
  return mc(`${n}${jo} 소인수분해한 것으로 옳은 것은?`, fac(m), shuf(bad), ()=>fac({2:R(1,4),3:R(0,3),5:R(0,2)}), {e:`${n} = ${fac(m)}`});
});
add('mat',1,()=>{
  let m; do{ m={2:R(0,4),3:R(0,3),5:R(0,2),7:R(0,1)} }while(Object.values(m).filter(e=>e>0).length<2);
  const es=Object.values(m).filter(e=>e>0), d=es.reduce((v,e)=>v*(e+1),1);
  const n=Object.entries(m).reduce((v,[p,e])=>v*p**e,1);
  return mc(`${fac(m)}의 약수의 개수는?`, d+'개', [es.reduce((v,e)=>v*e,1)+'개', es.reduce((v,e)=>v+e,0)+'개', (d-1)+'개', (d+1)+'개', (d*2)+'개'], ()=>R(2,40)+'개',
    {e:`약수의 개수는 (지수+1)을 모두 곱한다. ${es.map(e=>`(${e}+1)`).join(' × ')} = ${d}개 (이 수는 ${n})`});
});
add('mat',1,()=>{
  let g,x,y; do{ g=pick([2,3,4,5,6,8,9,10,12,14,15]); x=R(2,9); y=R(2,9); }while(x===y || gcd(x,y)!==1);
  const a=g*x, b=g*y, l=g*x*y, askG=Math.random()<.5;
  return mc(`두 수 ${a}, ${b}의 ${askG?'최대공약수':'최소공배수'}는?`, askG?g:l, askG?[l,g*2,g/ (g%2?1:2), x*y]:[g,a*b,l*2,l/ (l%2?1:2)], numFill(askG?g:l, askG?4:12),
    {e:`${a} = ${g} × ${x}, ${b} = ${g} × ${y}이므로 최대공약수는 ${g}, 최소공배수는 ${g} × ${x} × ${y} = ${l}`});
});
add('mat',1,()=>{
  let s,m,n; do{ s=pick([2,3,4,5,6]); m=pick([2,3,5,6,7,10,11,14,15]); n=s*s*m }while(n>600);
  return mc(`${n}에 가장 작은 자연수 a를 곱하여 어떤 자연수의 제곱이 되게 하려고 한다. a의 값은?`, m, [2,3,5,6,7,10,s,s*m].filter(v=>v!==m), ()=>R(2,15),
    {e:`${n} = ${s}${sup(2)} × ${m}이므로 지수가 홀수인 ${m}${eul(m)} 한 번 더 곱해야 제곱수가 된다.`});
});
add('mat',1,()=>{
  let g,x,y; do{ g=pick([3,4,6,8,9,12,15]); x=R(2,7); y=R(2,7); }while(x===y||gcd(x,y)!==1);
  return {t:'sa', q:`두 수 ${g*x}, ${g*y}의 최대공약수를 구하시오.`, a:[String(g)], e:`${g*x} = ${g} × ${x}, ${g*y} = ${g} × ${y} → 최대공약수 ${g}`};
},'sa');

/* Ⅱ 정수와 유리수 */
const nz = (a,b) => {let v; do{v=R(a,b)}while(v===0); return v};
add('mat',2,()=>{
  const a=nz(-9,9), b=nz(-9,9), c=nz(-6,6), op=pick(['+','−']);
  const r = op==='+' ? a + b*c : a - b*c, wrong = op==='+' ? (a+b)*c : (a-b)*c;
  return mc(`다음을 계산하면? ${pn(a)} ${op} ${pn(b)} × ${pn(c)}`, sn(r), [sn(wrong), sn(-r), sn(op==='+'? a-b*c : a+b*c)], ()=>sn(r+nz(-6,6)),
    {e:`곱셈을 먼저 한다. ${pn(b)} × ${pn(c)} = ${sn(b*c)}, ${sn(a)} ${op} (${sn(b*c)}) = ${sn(r)}`});
});
add('mat',2,()=>{
  const a=nz(-8,8), b=nz(-8,8), c=nz(-5,5), d=R(2,3);
  const r = a - b + c**d;
  return mc(`다음을 계산하면? ${pn(a)} − ${pn(b)} + ${pn(c)}${sup(d)}`, sn(r), [sn(a+b+c**d), sn(a-b-c**d), sn(a-b+c*d), sn(a-b+(-1)**(d)*Math.abs(c)**d)].filter(x=>x!==sn(r)), ()=>sn(r+nz(-5,5)),
    {e:`${pn(c)}${sup(d)} = ${sn(c**d)}, ${sn(a)} − (${sn(b)}) + (${sn(c**d)}) = ${sn(r)}`});
});
add('mat',2,()=>{
  let q1,q2,p1,p2; do{ q1=pick([2,3,4,5,6]); q2=pick([2,3,4,6]); p1=nz(-5,5); p2=nz(-5,5) }while(gcd(p1,q1)!==1||gcd(p2,q2)!==1||q1===q2&&p1===p2);
  const N=p1*q2 - p2*q1, D=q1*q2;
  return mc(`다음을 계산하면? (${p1<0?M:'+'}${Math.abs(p1)}/${q1}) − (${p2<0?M:'+'}${Math.abs(p2)}/${q2})`, frac(N,D),
    [frac(p1*q2+p2*q1, D), frac(-N, D), frac(p1-p2, q1+q2), frac(p1-p2, D)], ()=>frac(N+nz(-4,4), D),
    {e:`통분하면 ${frac(p1*q2,D)} − (${frac(p2*q1,D)}) = ${frac(N,D)}`});
});
add('mat',2,()=>{
  const n=R(2,6), strict=Math.random()<.5;
  const c = strict ? 2*n-1 : 2*n+1;
  return mc(`절댓값이 ${n}${strict?'보다 작은':' 이하인'} 정수의 개수는?`, c+'개', [(2*n)+'개', n+'개', (strict?2*n+1:2*n-1)+'개', (n+1)+'개'], ()=>R(2,15)+'개',
    {e:`${strict?`${M}${n-1}부터 ${n-1}까지`:`${M}${n}부터 ${n}까지`}의 정수이므로 ${c}개 (0 포함)`});
});
add('mat',2,()=>{
  const pool = shuf([[-3.5,`${M}3.5`],[-2,`${M}2`],[-1/2,`${M}1/2`],[0,'0'],[1.2,'1.2'],[5/2,'5/2'],[3,'+3'],[-7/3,`${M}7/3`],[-0.3,`${M}0.3`],[4,'4'],[-4.2,`${M}4.2`],[2/3,'2/3']]).slice(0,5);
  const kind = pick(['작은','큰','절댓값이 가장 큰','절댓값이 가장 작은']);
  let best;
  if(kind==='작은') best = pool.reduce((m,x)=>x[0]<m[0]?x:m);
  else if(kind==='큰') best = pool.reduce((m,x)=>x[0]>m[0]?x:m);
  else if(kind==='절댓값이 가장 큰') best = pool.reduce((m,x)=>Math.abs(x[0])>Math.abs(m[0])?x:m);
  else best = pool.reduce((m,x)=>Math.abs(x[0])<Math.abs(m[0])?x:m);
  const ties = pool.filter(x=>kind.startsWith('절댓값') ? Math.abs(x[0])===Math.abs(best[0]) : x[0]===best[0]);
  if(ties.length>1) return null;
  const qq = kind.startsWith('절댓값') ? `다음 수 중 ${kind} 수는?` : `다음 수 중 가장 ${kind} 수는?`;
  return {t:'mc', q:qq, o:pool.map(x=>x[1]), a:pool.indexOf(best), fix:1, e:`수직선 위에 나타내어 비교한다. 답: ${best[1]}`};
});

/* Ⅲ 문자와 식 */
add('mat',3,()=>{
  const x=nz(-4,4), p=nz(-3,3), q=nz(-6,6), r=nz(-9,9);
  const v = p*x*x + q*x + r;
  const expr = `${p===1?'':p===-1?M:sn(p)}x² ${q<0?'−':'+'} ${Math.abs(q)===1?'':Math.abs(q)}x ${r<0?'−':'+'} ${Math.abs(r)}`;
  return mc(`x = ${sn(x)}일 때, ${expr}의 값은?`, sn(v), [sn(-p*x*x+q*x+r), sn(p*x*x-q*x+r), sn(p*2*x+q*x+r)], ()=>sn(v+nz(-8,8)),
    {e:`x에 (${sn(x)})를 대입: ${sn(p)} × (${sn(x)})² + (${sn(q)}) × (${sn(x)}) + (${sn(r)}) = ${sn(v)}`});
});
add('mat',3,()=>{
  const k=R(2,4), a=nz(-4,5), b=nz(-6,6), m=R(2,4), c=nz(-4,5), d=nz(-6,6);
  const A=k*a-m*c, B=k*b-m*d;
  if(A===0) return null;
  const inner=(p,q)=>`${p===1?'':p===-1?M:sn(p)}x ${q<0?'−':'+'} ${Math.abs(q)}`;
  return mc(`${k}(${inner(a,b)}) − ${m}(${inner(c,d)})를 간단히 하면?`, lin(A,B),
    [lin(A, k*b+m*d), lin(k*a+m*c, B), lin(k*a-c, k*b-d), lin(A, -B)], ()=>lin(A+nz(-3,3), B),
    {e:`분배법칙: ${lin(k*a,k*b)} ${'−'} (${lin(m*c,m*d)}) = ${lin(A,B)}`});
});
add('mat',3,()=>{
  let a,c,x0,b,d; do{ a=nz(-6,7); c=nz(-6,7); x0=nz(-6,6); b=nz(-10,10); d=a*x0+b-c*x0 }while(a===c || d===0);
  const L=lin(a,b), Rr=lin(c,d);
  return mc(`일차방정식 ${L} = ${Rr}의 해는?`, `x = ${sn(x0)}`, [`x = ${sn(-x0)}`, `x = ${sn(x0+1)}`, `x = ${sn(x0-1)}`, (d-b)%(a+c)===0&&a+c!==0?`x = ${sn((d-b)/(a+c))}`:`x = ${sn(x0+2)}`], ()=>`x = ${sn(x0+nz(-5,5))}`,
    {e:`이항하면 ${lin(a-c,0)} = ${sn(d-b)}, x = ${sn(x0)}`});
});
add('mat',3,()=>{
  let a,c,x0,b,d; do{ a=nz(-5,6); c=nz(-5,6); x0=nz(-7,7); b=nz(-9,9); d=a*x0+b-c*x0 }while(a===c || d===0);
  return {t:'sa', q:`일차방정식 ${lin(a,b)} = ${lin(c,d)}을(를) 푸시오. (x의 값만 쓰시오.)`, a:[String(x0), sn(x0), `x=${x0}`, `x=${sn(x0)}`], e:`x = ${sn(x0)}`};
},'sa');
add('mat',3,()=>{
  const price=pick([500,800,1000,1200,1500]), n=R(3,8), money=pick([10000,20000]), x=money-price*n;
  if(x<=0) return null;
  return mc(`한 개에 ${price}원인 공책을 x권 사고 ${money}원을 냈을 때의 거스름돈을 x를 사용한 식으로 나타내면?`, `(${money} − ${price}x)원`,
    [`(${price}x − ${money})원`, `(${money} + ${price}x)원`, `(${money} − ${price})x원`, `(${money} − x)원`], ()=>`(${money} − ${price+100}x)원`,
    {e:`낸 돈 − 공책값 = ${money} − ${price} × x`});
});

/* Ⅳ 좌표평면과 그래프 */
add('mat',4,()=>{
  const zero=Math.random()<.2; const a=zero?0:nz(-7,7), b=nz(-7,7);
  const Q = a===0 ? '어느 사분면에도 속하지 않는다' : a>0&&b>0?'제1사분면':a<0&&b>0?'제2사분면':a<0&&b<0?'제3사분면':'제4사분면';
  const O=['제1사분면','제2사분면','제3사분면','제4사분면','어느 사분면에도 속하지 않는다'];
  return {t:'mc', q:`점 (${sn(a)}, ${sn(b)})은(는) 어느 사분면 위의 점인가?`, o:O, a:O.indexOf(Q), fix:1, e:a===0?'x좌표가 0이면 y축 위의 점이므로 어느 사분면에도 속하지 않는다.':`x좌표 ${a>0?'양수':'음수'}, y좌표 ${b>0?'양수':'음수'} → ${Q}`};
});
add('mat',4,()=>{
  const a=nz(-5,5), p=nz(-4,4), r=nz(-6,6);
  return mc(`y = ax의 그래프가 점 (${sn(p)}, ${sn(a*p)})을 지날 때, x = ${sn(r)}에서 y의 값은?`, sn(a*r), [sn(-a*r), sn(a+r), sn(r), sn(a*p*r)], ()=>sn(a*r+nz(-5,5)),
    {e:`${sn(a*p)} = a × (${sn(p)}) → a = ${sn(a)}, y = ${sn(a)} × (${sn(r)}) = ${sn(a*r)}`});
});
add('mat',4,()=>{
  const k=pick([6,8,12,18,24,-6,-12,-24,30,36]), ds=[]; for(let i=1;i<=Math.abs(k);i++) if(Math.abs(k)%i===0) ds.push(i,-i);
  const p=pick(ds), r=pick(ds.filter(x=>x!==p));
  return mc(`y = a/x의 그래프가 점 (${sn(p)}, ${sn(k/p)})을 지날 때, x = ${sn(r)}에서 y의 값은?`, sn(k/r), [sn(-k/r), sn(k*r), sn(k/p), sn(r)], ()=>sn(k/r+nz(-4,4)),
    {e:`a = xy = ${sn(p)} × (${sn(k/p)}) = ${sn(k)}, y = ${sn(k)} ÷ (${sn(r)}) = ${sn(k/r)}`});
});
add('mat',4,()=>{
  const a=nz(-6,6), b=nz(-6,6); if(Math.abs(a)===Math.abs(b)) return null;
  const k=pick(['x축','y축','원점']); const v = k==='x축'?[a,-b]:k==='y축'?[-a,b]:[-a,-b];
  const f=(x,y)=>`(${sn(x)}, ${sn(y)})`;
  return mc(`점 (${sn(a)}, ${sn(b)})과 ${k}에 대하여 대칭인 점의 좌표는?`, f(...v), [f(a,-b),f(-a,b),f(-a,-b),f(b,a),f(-b,-a)].filter(s=>s!==f(...v)), ()=>f(nz(-6,6),nz(-6,6)),
    {e:`${k}에 대하여 대칭 → ${k==='x축'?'y좌표의 부호':k==='y축'?'x좌표의 부호':'x, y좌표의 부호'}가 바뀐다.`});
});

/* Ⅴ 기본 도형과 작도 */
add('mat',5,()=>{
  let p,q,x0,a,ang,c; do{ p=R(2,5); q=R(2,6); x0=R(10,35); a=R(0,30); ang=p*x0+a; c=q*x0-ang }while(p===q||ang>=170||c===0);
  const ctx = pick([['두 직선이 한 점에서 만날 때 생기는','맞꼭지각'],['평행한 두 직선 l, m이 다른 한 직선과 만날 때 생기는','동위각'],['평행한 두 직선 l, m이 다른 한 직선과 만날 때 생기는','엇각']]);
  const e1=`${p}x${a?` + ${a}`:''}`, e2=`${q}x ${c>0?'−':'+'} ${Math.abs(c)}`;
  return mc(`${ctx[0]} 두 ${ctx[1]}의 크기가 각각 (${e1})°, (${e2})°일 때, x의 값은?`, x0, [x0+5, x0-5, x0+10, Math.round((180-a+c)/(p+q))], ()=>x0+nz(-8,8),
    {e:`${ctx[1]}의 크기는 같으므로 ${e1} = ${e2}, x = ${x0}`});
});
add('mat',5,()=>{
  const n=R(4,6), k=pick(['직선','선분','반직선']); const v = k==='반직선'? n*(n-1) : n*(n-1)/2;
  return mc(`어느 세 점도 한 직선 위에 있지 않은 서로 다른 ${n}개의 점 중 두 점을 이어 만들 수 있는 서로 다른 ${k}의 개수는?`, v+'개', [n*(n-1)+'개', n*(n-1)/2+'개', n+'개', 2*n+'개', (n*(n-1)/2+1)+'개'].filter(s=>s!==v+'개'), ()=>R(5,30)+'개',
    {e:`두 점을 고르는 방법은 ${n*(n-1)/2}가지. 직선과 선분은 ${n*(n-1)/2}개, 반직선은 방향이 2가지이므로 ${n*(n-1)}개`});
});
add('mat',5,()=>{
  const x=R(25,80), k=pick(['여각','보각']); const v=k==='여각'?90-x:180-x;
  if(k==='여각' && x>=90) return null;
  return {t:'sa', q:`크기가 ${x}°인 각의 ${k==='보각'?'평각을 이루도록 하는 나머지 각(보각)':'직각을 이루도록 하는 나머지 각(여각)'}의 크기를 구하시오. (숫자만)`, a:[String(v), v+'°'], e:`${k==='보각'?180:90}° − ${x}° = ${v}°`};
},'sa');

/* Ⅵ 평면도형의 성질 */
add('mat',6,()=>{
  const n=R(5,12), kind=pick(['합','대각선','한 내각','한 외각']);
  if(kind==='합') return mc(`${n}각형의 내각의 크기의 합은?`, 180*(n-2)+'°', [180*(n-1)+'°', 180*(n-3)+'°', 180*n+'°', 360+'°'], ()=>180*R(2,12)+'°', {e:`180° × (${n} − 2) = ${180*(n-2)}°`});
  if(kind==='대각선') return mc(`${n}각형의 대각선의 개수는?`, n*(n-3)/2+'개', [n*(n-3)+'개', n-3+'개', n*(n-1)/2+'개', (n*(n-3)/2+n)+'개'], ()=>R(5,60)+'개', {e:`${n} × (${n} − 3) ÷ 2 = ${n*(n-3)/2}개`});
  const N = pick([5,6,8,9,10,12]);
  if(kind==='한 내각') return mc(`정${N}각형의 한 내각의 크기는?`, 180*(N-2)/N+'°', [360/N+'°', 180*(N-2)+'°', (180*(N-2)/N+10)+'°', (180*(N-2)/N-10)+'°'], ()=>R(60,170)+'°', {e:`180° × (${N} − 2) ÷ ${N} = ${180*(N-2)/N}°`});
  return mc(`정${N}각형의 한 외각의 크기는?`, 360/N+'°', [180*(N-2)/N+'°', 180/N+'°', 360*N/ (N) +'°', (360/N+10)+'°'], ()=>R(20,90)+'°', {e:`외각의 합은 항상 360°이므로 360° ÷ ${N} = ${360/N}°`});
});
add('mat',6,()=>{
  const n=R(5,12), d=n*(n-3)/2, s=180*(n-2), k=Math.random()<.5;
  return mc(k?`대각선의 개수가 ${d}개인 다각형은?`:`내각의 크기의 합이 ${s}°인 다각형은?`, n+'각형', [(n+1)+'각형',(n-1)+'각형',(n+2)+'각형',(n+3)+'각형'], ()=>R(4,15)+'각형',
    {e:k?`n(n − 3) ÷ 2 = ${d}를 만족하는 n = ${n}`:`180° × (n − 2) = ${s}° → n = ${n}`});
});
add('mat',6,()=>{
  let r,t; do{ r=R(2,12); t=pick([30,36,40,45,60,72,90,120,135,150]) }while((r*t)%180!==0 || (r*r*t)%360!==0);
  const k=Math.random()<.5;
  const L=piStr(r*t/180,1), S=piStr(r*r*t/360,1);
  return mc(`반지름의 길이가 ${r} cm, 중심각의 크기가 ${t}°인 부채꼴의 ${k?'호의 길이':'넓이'}는?`, k?L+' cm':S+' cm²',
    k?[piStr(2*r*t/180,1)+' cm', S+' cm', piStr(r,1)+' cm', piStr(2*r,1)+' cm']
     :[piStr(r*r*t/180,1)+' cm²', L+' cm²', piStr(r*r,1)+' cm²', piStr(r*r*t/90,1)+' cm²'],
    ()=> (k?piStr(Math.max(1,r*t/180+nz(-4,4)),1)+' cm':piStr(Math.max(1,r*r*t/360+nz(-6,6)),1)+' cm²'),
    {e:k?`2π × ${r} × ${t}/360 = ${L} cm`:`π × ${r}² × ${t}/360 = ${S} cm²`});
});
add('mat',6,()=>{
  const r=R(2,10), k=Math.random()<.5;
  return mc(`반지름의 길이가 ${r} cm인 원의 ${k?'둘레의 길이':'넓이'}는?`, k?piStr(2*r,1)+' cm':piStr(r*r,1)+' cm²', k?[piStr(r,1)+' cm', piStr(r*r,1)+' cm', piStr(4*r,1)+' cm']:[piStr(2*r,1)+' cm²', piStr(4*r*r,1)+' cm²', piStr(r*r*2,1)+' cm²'], ()=>piStr(Math.max(1,(k?2*r:r*r)+nz(-5,5)),1)+(k?' cm':' cm²'),
    {e:k?`2 × π × ${r} = ${2*r}π cm`:`π × ${r}² = ${r*r}π cm²`});
});

/* Ⅶ 입체도형의 성질 */
add('mat',7,()=>{
  const n=R(3,9), sh=pick(['각기둥','각뿔','각뿔대']), what=pick(['면','모서리','꼭짓점']), KN={3:'삼',4:'사',5:'오',6:'육',7:'칠',8:'팔',9:'구'};
  const T={각기둥:{면:n+2,모서리:3*n,꼭짓점:2*n},각뿔:{면:n+1,모서리:2*n,꼭짓점:n+1},각뿔대:{면:n+2,모서리:3*n,꼭짓점:2*n}}[sh];
  return mc(`${KN[n]}${sh}의 ${what}의 개수는?`, T[what]+'개', [n+'개',(n+1)+'개',(n+2)+'개',2*n+'개',3*n+'개',(2*n+2)+'개'].filter(s=>s!==T[what]+'개'), ()=>R(3,30)+'개',
    {e:`${KN[n]}${sh}: 면 ${T.면}개, 모서리 ${T.모서리}개, 꼭짓점 ${T.꼭짓점}개`});
});
add('mat',7,()=>{
  const r=R(2,6), h=R(3,10), k=pick(['원기둥 부피','원기둥 겉넓이','원뿔 부피']);
  if(k==='원기둥 부피') return mc(`밑면의 반지름의 길이가 ${r} cm, 높이가 ${h} cm인 원기둥의 부피는?`, piStr(r*r*h,1)+' cm³', [piStr(2*r*h,1)+' cm³', piStr(r*h,1)+' cm³', piStr(2*r*r*h,1)+' cm³', piStr(2*r*r+2*r*h,1)+' cm³'], ()=>piStr(Math.max(1,r*r*h+nz(-12,12)),1)+' cm³', {e:`π × ${r}² × ${h} = ${r*r*h}π cm³`});
  if(k==='원기둥 겉넓이') return mc(`밑면의 반지름의 길이가 ${r} cm, 높이가 ${h} cm인 원기둥의 겉넓이는?`, piStr(2*r*r+2*r*h,1)+' cm²', [piStr(r*r+2*r*h,1)+' cm²', piStr(2*r*r+r*h,1)+' cm²', piStr(r*r*h,1)+' cm²', piStr(2*r*h,1)+' cm²'], ()=>piStr(Math.max(1,2*r*r+2*r*h+nz(-10,10)),1)+' cm²', {e:`밑넓이 2개 + 옆넓이 = 2 × ${r*r}π + 2π × ${r} × ${h} = ${2*r*r+2*r*h}π cm²`});
  const H=h, v=r*r*H;
  if(v%3!==0) return null;
  return mc(`밑면의 반지름의 길이가 ${r} cm, 높이가 ${H} cm인 원뿔의 부피는?`, piStr(v/3,1)+' cm³', [piStr(v,1)+' cm³', piStr(r*H,1)+' cm³', piStr(r*r,1)+' cm³', piStr(2*v/3,1)+' cm³'], ()=>piStr(Math.max(1,v/3+nz(-8,8)),1)+' cm³', {e:`(1/3) × π × ${r}² × ${H} = ${v/3}π cm³`});
});
add('mat',7,()=>{
  const k=Math.random()<.5;
  if(k){ const a=R(2,8),b=R(2,8),c=R(2,10); return mc(`가로 ${a} cm, 세로 ${b} cm, 높이 ${c} cm인 직육면체의 겉넓이는?`, 2*(a*b+b*c+c*a)+' cm²', [a*b*c+' cm²', (a*b+b*c+c*a)+' cm²', (2*a*b+b*c+c*a)+' cm²', 2*(a+b)*c+' cm²'], ()=>R(20,300)+' cm²', {e:`2 × (${a*b} + ${b*c} + ${c*a}) = ${2*(a*b+b*c+c*a)} cm²`}); }
  const r=pick([3,6]), v=4*r*r*r/3, s=4*r*r, k2=Math.random()<.5;
  return mc(`반지름의 길이가 ${r} cm인 구의 ${k2?'부피':'겉넓이'}는?`, k2?piStr(v,1)+' cm³':piStr(s,1)+' cm²', k2?[piStr(r*r*r,1)+' cm³', piStr(s,1)+' cm³', piStr(2*v,1)+' cm³']:[piStr(r*r,1)+' cm²', piStr(2*r*r,1)+' cm²', piStr(v,1)+' cm²'], ()=>piStr(Math.max(1,(k2?v:s)+nz(-10,10)),1)+(k2?' cm³':' cm²'),
    {e:k2?`(4/3) × π × ${r}³ = ${v}π cm³`:`4 × π × ${r}² = ${s}π cm²`});
});

/* Ⅷ 자료의 정리와 해석 */
add('mat',8,()=>{
  const n=pick([5,6,7]); let d; do{ d=Array.from({length:n},()=>R(2,20)); }while(d.reduce((a,b)=>a+b,0)%n!==0);
  const m=d.reduce((a,b)=>a+b,0)/n, s=[...d].sort((a,b)=>a-b);
  const med = n%2 ? s[(n-1)/2] : (s[n/2-1]+s[n/2])/2;
  const kind = Math.random()<.5 ? '평균' : '중앙값';
  const v = kind==='평균'? m : med;
  return mc(`다음 자료의 ${kind}은?  ${d.join(', ')}`, v, [kind==='평균'?med:m, d[Math.floor(n/2)], s[0]+s[n-1]>>1, v+1].filter(x=>x!==v), ()=>v+nz(-3,3),
    {e:kind==='평균'?`합 ${d.reduce((a,b)=>a+b,0)} ÷ ${n} = ${m}`:`크기순: ${s.join(', ')} → ${n%2?'가운데 값':'가운데 두 값의 평균'} ${med}`});
});
add('mat',8,()=>{
  const N=pick([20,25,40,50]), f=R(2,N/2|0), r=f/N;
  const k=Math.random()<.5;
  if(k) return mc(`전체 도수가 ${N}인 도수분포표에서 도수가 ${f}인 계급의 상대도수는?`, String(r), [String(f/100), String((N-f)/N), String(Math.round(N/f*100)/100), String(r*2)].filter(x=>x!==String(r)), ()=>String(R(1,9)/10), {e:`상대도수 = 그 계급의 도수 ÷ 도수의 총합 = ${f} ÷ ${N} = ${r}`});
  return mc(`도수의 총합이 ${N}이고 어떤 계급의 상대도수가 ${r}일 때, 이 계급의 도수는?`, f, [N-f, Math.round(r*100), f+1, f*2], ()=>f+nz(-4,4), {e:`도수 = 도수의 총합 × 상대도수 = ${N} × ${r} = ${f}`});
});
add('mat',8,()=>{
  const lo=pick([40,50,60,140,150]), w=pick([5,10]), cls=Array.from({length:5},(_,i)=>[lo+i*w, lo+(i+1)*w]);
  const fr=cls.map(()=>R(1,9)), miss=R(0,4), T=fr.reduce((a,b)=>a+b,0);
  const tbl=[['계급','도수']].concat(cls.map((c,i)=>[`${c[0]} 이상 ~ ${c[1]} 미만`, i===miss?'A':String(fr[i])]), [['합계',String(T)]]);
  return mc('다음 도수분포표에서 A의 값은?', fr[miss], [T-fr[miss], fr[miss]+1, fr[miss]+2, Math.max(1,fr[miss]-1)], ()=>R(1,12), {tbl, e:`A = ${T} − (나머지 도수의 합 ${T-fr[miss]}) = ${fr[miss]}`});
});

/* ───────── 과학 ───────── */
add('sci',3,()=>{
  const m=pick([0.5,1,2,3,4]), c=pick([1,0.2,0.5]), dt=R(2,8)*5, sub={1:'물',0.2:'어떤 금속',0.5:'식용유'}[c], Q=Math.round(c*m*dt*100)/100;
  const k=Math.random()<.6;
  if(k) return mc(`비열이 ${c} kcal/(kg·℃)인 ${sub} ${m} kg의 온도를 ${dt} ℃ 높이는 데 필요한 열량은?`, Q+' kcal', [Math.round(m*dt*100)/100+' kcal', Math.round(c*dt*100)/100+' kcal', Math.round(c*m*100)/100+' kcal', Q*2+' kcal'], ()=>R(1,80)+' kcal', {e:`열량 = 비열 × 질량 × 온도 변화 = ${c} × ${m} × ${dt} = ${Q} kcal`});
  return mc(`질량 ${m} kg인 물질에 ${Q} kcal의 열을 가했더니 온도가 ${dt} ℃ 올라갔다. 이 물질의 비열은?`, c+' kcal/(kg·℃)', [c*2, c/2, 1/c, Math.round(Q/m*100)/100].filter(x=>x!==c).map(x=>(Math.round(x*100)/100)+' kcal/(kg·℃)'), ()=>R(1,9)/10+' kcal/(kg·℃)', {e:`비열 = 열량 ÷ (질량 × 온도 변화) = ${Q} ÷ (${m} × ${dt}) = ${c}`});
});
add('sci',3,()=>{
  let m1,m2,t1,t2,T; do{ m1=R(1,4); m2=R(1,4); t1=R(1,9)*10; t2=R(1,9)*10; T=(m1*t1+m2*t2)/(m1+m2) }while(t1===t2 || T!==Math.floor(T));
  return mc(`${t1} ℃의 물 ${m1} kg과 ${t2} ℃의 물 ${m2} kg을 섞었다. 열이 외부로 빠져나가지 않는다면 열평형 온도는?`, T+' ℃', [(t1+t2)/2+' ℃', Math.abs(t1-t2)+' ℃', (T+5)+' ℃', (T-5)+' ℃'], ()=>R(10,90)+' ℃',
    {e:`뜨거운 물이 잃은 열량 = 차가운 물이 얻은 열량. ${m1}×(${t1}−T) = ${m2}×(T−${t2})처럼 세우면 T = ${T} ℃`});
});
add('sci',5,()=>{
  const m=pick([6,12,18,30,60,3,0.5]), k=pick(['지구 무게','달 질량','달 무게']);
  const w=Math.round(9.8*m*100)/100, wm=Math.round(9.8*m/6*100)/100;
  if(k==='지구 무게') return mc(`질량이 ${m} kg인 물체의 지구에서의 무게는? (질량 1 kg인 물체의 무게는 9.8 N)`, w+' N', [m+' N', wm+' N', Math.round(m/9.8*100)/100+' N', w*2+' N'], ()=>R(5,200)+' N', {e:`무게 = 9.8 × 질량 = 9.8 × ${m} = ${w} N`});
  if(k==='달 질량') return mc(`지구에서 질량이 ${m} kg인 물체를 달에 가져갔을 때 달에서의 질량은? (달의 중력은 지구의 약 1/6)`, m+' kg', [Math.round(m/6*100)/100+' kg', m*6+' kg', w+' kg', wm+' kg'], ()=>R(1,99)+' kg', {e:'질량은 장소가 바뀌어도 변하지 않는다.'});
  return mc(`지구에서 무게가 ${w} N인 물체를 달에 가져갔을 때 달에서의 무게는? (달의 중력은 지구의 약 1/6)`, wm+' N', [w+' N', Math.round(w*6*100)/100+' N', m+' N', Math.round(m/6*100)/100+' N'], ()=>R(1,99)+' N', {e:`달에서의 무게 = 지구 무게 × 1/6 = ${wm} N`});
});
add('sci',5,()=>{
  const f1=R(1,4), x1=pick([2,3,4]), f2=f1*R(2,4);
  return mc(`어떤 용수철에 ${f1} N의 힘을 가했더니 ${x1} cm 늘어났다. 같은 용수철에 ${f2} N의 힘을 가하면 늘어난 길이는? (탄성 한계 안)`, f2/f1*x1+' cm', [x1+f2-f1+' cm', f2+' cm', x1*f2+' cm', (f2/f1*x1+x1)+' cm'], ()=>R(2,30)+' cm', {e:`용수철이 늘어난 길이는 힘의 크기에 비례: ${x1} × ${f2/f1} = ${f2/f1*x1} cm`});
});
add('sci',6,()=>{
  let p1,v1,p2,v2; do{ p1=R(1,4); v1=pick([20,30,40,60,80,100,120]); p2=R(1,6); v2=p1*v1/p2 }while(p1===p2 || v2!==Math.floor(v2));
  return mc(`온도가 일정할 때 ${p1}기압에서 부피가 ${v1} mL인 기체에 가하는 압력을 ${p2}기압으로 바꾸면 기체의 부피는?`, v2+' mL', [v1*p2/p1+' mL', v1+' mL', (v1+ (p1-p2)*10)+' mL', v2*2+' mL'], ()=>R(5,200)+' mL', {e:`보일 법칙: 압력 × 부피 = 일정. ${p1} × ${v1} = ${p2} × V, V = ${v2} mL`});
});

/* ───────── 영어 ───────── */
const NAMES=['Minho','Sora','Jiwoo','Tom','Emma','Yuna','Ben','Mina','Leo','Hana'];
add('eng',3,()=>{
  const ns=shuf(NAMES).slice(0,4), ages=shuf([12,13,14,15,16,11]).slice(0,4), hs=shuf([150,155,158,162,165,170]).slice(0,4);
  const st=[];
  for(let i=0;i<4;i++) for(let j=0;j<4;j++) if(i!==j){
    st.push([`${ns[i]} is older than ${ns[j]}.`, ages[i]>ages[j]]);
    st.push([`${ns[i]} is younger than ${ns[j]}.`, ages[i]<ages[j]]);
    st.push([`${ns[i]} is taller than ${ns[j]}.`, hs[i]>hs[j]]);
    st.push([`${ns[i]} is shorter than ${ns[j]}.`, hs[i]<hs[j]]);
  }
  for(let i=0;i<4;i++){
    st.push([`${ns[i]} is the oldest of the four.`, ages[i]===Math.max(...ages)]);
    st.push([`${ns[i]} is the youngest of the four.`, ages[i]===Math.min(...ages)]);
    st.push([`${ns[i]} is the tallest of the four.`, hs[i]===Math.max(...hs)]);
    st.push([`${ns[i]} is the shortest of the four.`, hs[i]===Math.min(...hs)]);
  }
  const want = Math.random()<.5; // true: 일치하는 것 하나
  const T=shuf(st.filter(s=>s[1]===want)), F=shuf(st.filter(s=>s[1]!==want));
  const o=shuf([T[0], ...F.slice(0,4)]);
  return {t:'mc', q:`다음 표를 보고, 표의 내용과 ${want?'일치하는':'일치하지 않는'} 것을 고르면?`, tbl:[['', ...ns], ['Age', ...ages.map(a=>a+' years old')], ['Height', ...hs.map(h=>h+' cm')]],
    o:o.map(s=>s[0]), a:o.indexOf(T[0]), ex:1, e:`${T[0][0]} → 표와 ${want?'일치':'불일치'}`};
});
const ADJ=[['big','bigger','biggest','biger','bigest'],['hot','hotter','hottest','hoter','hotest'],['happy','happier','happiest','happyer','happyest'],['easy','easier','easiest','easyer','easyest'],['famous','more famous','most famous','famouser','famousest'],['beautiful','more beautiful','most beautiful','beautifuler','beautifulest'],['good','better','best','gooder','goodest'],['bad','worse','worst','badder','baddest'],['large','larger','largest','largeer','largeest'],['tall','taller','tallest','more tall','most tall'],['heavy','heavier','heaviest','heavyer','heavyest'],['fast','faster','fastest','more fast','most fast'],['interesting','more interesting','most interesting','interestinger','interestingest'],['thin','thinner','thinnest','thiner','thinest'],['many','more','most','manier','maniest']];
add('eng',3,()=>{
  const s=shuf(ADJ).slice(0,5), bad=R(0,4);
  const o=s.map((w,i)=>i===bad ? `${w[0]} – ${w[3]} – ${w[4]}` : `${w[0]} – ${w[1]} – ${w[2]}`);
  return {t:'mc', q:'다음 중 원급–비교급–최상급의 형태가 잘못된 것은?', o, a:bad, e:`${s[bad][0]} – ${s[bad][1]} – ${s[bad][2]}가 옳다.`};
});
const VERB=[['go','went','goed'],['eat','ate','eated'],['see','saw','seed'],['buy','bought','buyed'],['catch','caught','catched'],['take','took','taked'],['make','made','maked'],['meet','met','meeted'],['find','found','finded'],['think','thought','thinked'],['stop','stopped','stoped'],['plan','planned','planed'],['study','studied','studyed'],['cry','cried','cryed'],['play','played','plaied'],['run','ran','runned'],['write','wrote','writed'],['come','came','comed'],['drop','dropped','droped'],['fall','fell','falled'],['throw','threw','throwed'],['bring','brought','bringed'],['put','put','putted'],['read','read','readed']];
add('eng',4,()=>{
  const s=shuf(VERB).slice(0,5), bad=R(0,4), q=Math.random()<.5;
  const o=s.map((v,i)=>(i===bad)===q ? `${v[0]} – ${v[2]}` : `${v[0]} – ${v[1]}`);
  return {t:'mc', q: q?'다음 중 동사의 과거형이 잘못 짝 지어진 것은?':'다음 중 동사의 과거형이 바르게 짝 지어진 것은?', o, a:bad, e:s.map(v=>`${v[0]} – ${v[1]}`).join(', ')};
});
const NOUN=[['a cat','s'],['two dogs','p'],['some milk','s'],['many books','p'],['a big tree','s'],['three students','p'],['a lot of snow','s'],['some water','s'],['five apples','p'],['an old piano','s'],['a few chairs','p'],['much homework','s']];
const PLACE=['in the box','on the desk','in the park','in the fridge','in the classroom','on the street'];
add('eng',4,()=>{
  const n1=pick(NOUN), n2=pick(NOUN.filter(x=>x!==n1)), t1=pick(['now','yesterday']), t2=pick(['now','last week']);
  const v=(n,t)=> t==='now' ? (n[1]==='p'?'are':'is') : (n[1]==='p'?'were':'was');
  const ans=`${v(n1,t1)} – ${v(n2,t2)}`;
  const all=[]; for(const a of ['is','are','was','were']) for(const b of ['is','are','was','were']) all.push(`${a} – ${b}`);
  const o=shuf([ans, ...shuf(all.filter(x=>x!==ans)).slice(0,4)]);
  return {t:'mc', q:'다음 빈칸에 들어갈 말이 순서대로 바르게 짝 지어진 것은?', bx:`• There ______ ${n1[0]} ${pick(PLACE)} ${t1}.\n• There ______ ${n2[0]} ${pick(PLACE)} ${t2}.`, o, a:o.indexOf(ans), ex:1,
    e:`${n1[0]}는 ${n1[1]==='p'?'복수':'단수(셀 수 없음)'}·${t1==='now'?'현재':'과거'} → ${v(n1,t1)}, ${n2[0]}는 ${n2[1]==='p'?'복수':'단수(셀 수 없음)'}·${t2==='now'?'현재':'과거'} → ${v(n2,t2)}`};
});
const TOI={obj:['I want to visit Jeju Island.','She decided to learn the guitar.','We hope to win the game.','He planned to clean his room.','They need to save water.','I like to read comic books.','Jimin promised to help me.'],
  cmp:['My dream is to be a doctor.','His job is to teach music.','Our goal is to reduce trash.','The plan is to meet at noon.','My hobby is to take pictures.'],
  pur:['I went to the store to buy milk.','He got up early to catch the bus.','She studied hard to pass the test.','We went to the park to pick up trash.','I saved money to buy a bike.']};
const TOL={obj:'목적어(~하는 것을)',cmp:'보어(~하는 것이다)',pur:'목적(~하기 위해)'};
add('eng',5,()=>{
  const ks=shuf(Object.keys(TOI)), main=ks[0], odd=ks[1];
  const same=shuf(TOI[main]).slice(0,4), diff=pick(TOI[odd]);
  const o=shuf([...same, diff]);
  return {t:'mc', q:'다음 문장의 to부정사 중 쓰임이 나머지와 다른 것은?', o, a:o.indexOf(diff), ex:1, e:`"${diff}"의 to부정사는 ${TOL[odd]}, 나머지는 ${TOL[main]}로 쓰였다.`};
});
const VOC=[['reduce','줄이다'],['reuse','재사용하다'],['recycle','재활용하다'],['borrow','빌리다'],['lend','빌려주다'],['secondhand','중고의'],['leftover','남은 음식'],['eyewitness','목격자'],['criminal','범인, 범죄자'],['guard','경비원'],['damage','손상시키다'],['carry','나르다, 들고 다니다'],['forget','잊다'],['environment','환경'],['trash','쓰레기'],['plastic','플라스틱'],['protect','보호하다'],['challenge','도전'],['favor','부탁, 호의'],['allow','허락하다'],['bright','밝은'],['heavy','무거운'],['quiet','조용한'],['wear','입다, 쓰다'],['throw away','버리다'],['pick up','줍다'],['turn off','끄다'],['eat out','외식하다'],['one by one','하나씩'],['at the same time','동시에']];
add('eng',2,()=>{
  const sh=shuf(VOC), s=sh.slice(0,5), other=sh.slice(5).map(w=>w[1]), q=Math.random()<.5, k=R(0,4);
  const o=s.map((w,i)=>{
    const right=(i===k)===q;
    return `${w[0]} – ${right ? w[1] : other.pop()}`;
  });
  return {t:'mc', q: q?'다음 중 단어와 뜻이 바르게 짝 지어진 것은?':'다음 중 단어와 뜻이 잘못 짝 지어진 것은?', o, a:k, e:s.map(w=>`${w[0]}: ${w[1]}`).join(' / ')};
});
add('eng',2,()=>{
  const w=pick(VOC);
  return {t:'sa', q:`다음 뜻에 알맞은 영어 단어(표현)를 쓰시오: ${w[1]}`, a:[w[0]], e:`${w[1]} = ${w[0]}`};
},'sa');

/* ───────── 지식형 과목: OX 진술을 섞어 새 문제 만들기 ───────── */
function stmtGens(){
  const groups = {};
  for(const q of BANK) if(q.t==='ox' && ['soc','sci','kor','mor','eng','mat'].includes(q.s)){
    const k=q.s+'|'+q.u; (groups[k]=groups[k]||{T:[],F:[]})[q.a?'T':'F'].push(q.q);
  }
  for(const [k,g] of Object.entries(groups)){
    const [s,u]=k.split('|'); const U=+u;
    if(g.F.length>=1 && g.T.length>=4) add(s,U,()=>{
      const f=pick(g.F), t=shuf(g.T).slice(0,4), o=shuf([f,...t]);
      return {t:'mc', q:'다음 설명 중 옳지 않은 것은?', o, a:o.indexOf(f), ex:1, e:`옳지 않은 설명: "${f}"`};
    },'mc',1);
    if(g.F.length>=1 && g.T.length>=3) add(s,U,()=>{
      const nt=R(1,Math.min(4,g.T.length)), nf=Math.min(4-nt, g.F.length); if(nt+nf<4) return null;
      const items=shuf([...shuf(g.T).slice(0,nt).map(x=>[x,1]), ...shuf(g.F).slice(0,nf).map(x=>[x,0])]);
      const c=items.filter(x=>x[1]).length; const O=['1개','2개','3개','4개','없다'];
      return {t:'mc', q:'<보기>에서 옳은 설명의 개수는?', bogi:items.map(x=>x[0]), o:O, a:c===0?4:c-1, fix:1, ex:1, e:`옳은 것: ${items.map((x,i)=>x[1]?'ㄱㄴㄷㄹ'[i]:'').join('')||'없음'}`};
    },'mc',1);
    if(g.F.length>=2 && g.T.length>=2) add(s,U,()=>{
      const items=shuf([...shuf(g.T).slice(0,2).map(x=>[x,1]), ...shuf(g.F).slice(0,2).map(x=>[x,0])]);
      const L='ㄱㄴㄷㄹ', ans=items.map((x,i)=>x[1]?L[i]:'').filter(Boolean).join(', ');
      const pairs=[]; for(let i=0;i<4;i++) for(let j=i+1;j<4;j++) pairs.push(L[i]+', '+L[j]);
      const o=[ans, ...shuf(pairs.filter(p=>p!==ans)).slice(0,4)].sort();
      return {t:'mc', q:'<보기>에서 옳은 것만을 고른 것은?', bogi:items.map(x=>x[0]), o, a:o.indexOf(ans), fix:1, ex:1, e:`옳은 것은 ${ans}이다.`};
    },'mc',1);
  }
}

/* 앱에서 부르는 함수: 과목 s, 단원 목록 us에 대해 새 문제를 만든다 */
window.GEN = GEN;
window.genReady = () => { if(!window.__stmt){ stmtGens(); window.__stmt=1; } };
window.genMake = (s, us, per) => {
  genReady();
  const out=[], seen=new Set();
  const gens = GEN.filter(g=>g.s===s && us.includes(g.u) && !g.st);
  for(const u of us){ const st=GEN.filter(g=>g.s===s && g.u===u && g.st); if(st.length) gens.push(st[Math.floor(Math.random()*st.length)]); }
  for(const g of gens){
    let made=0, tries=0;
    const want = g.st ? 1 : per;
    while(made<want && tries++<want*8){
      let q; try{ q=g.f(); }catch(e){ q=null; }
      if(!q || !q.o && q.t==='mc') continue;
      if(q.t==='mc' && (q.o.length<5 || new Set(q.o).size!==q.o.length || q.a<0)) continue;
      q.s=s; q.u=g.u; q.g=1; q.e=q.e||'';
      const key=q.q+'|'+(q.bx||'')+'|'+JSON.stringify(q.o||'')+JSON.stringify(q.tbl||'')+JSON.stringify(q.bogi||'');
      if(seen.has(key)) continue; seen.add(key); q.key=key; out.push(q); made++;
    }
  }
  return out;
};
window.genHas = (s, u) => { genReady(); return GEN.some(g=>g.s===s && g.u===u); };
})();
