/* 수학 기출 유형 — 기출 사진의 문제 유형을 그대로 따르되 수치를 바꾼 쌍둥이 문제 생성기.
   각 유형: {id, unit, title, sets:[수치 묶음…], make(p) → {q, fig(SVG)|tbl, ans(정답 문자열), wrong:[오답들], sol:[풀이 줄]}}
   원래 기출의 수치는 sets에 넣지 않는다. */
(function(root){
'use strict';
/* ── 수 표기 ── */
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
function fr(n,d=1){ if(d<0){n=-n;d=-d} const g=gcd(n,d); n/=g; d/=g; return d===1?String(n):`${n}/${d}`; }
/* coef = [n,d] → "29π", "(121/4)π", "π" */
function pi(n,d=1){ const g=gcd(n,d); n/=g; d/=g; if(d===1) return (n===1?'':n)+'π'; return `(${n}/${d})π`; }
const lin=(a,n,d=1,u='')=>`(${a} + ${pi(n,d)})${u}`;          // (36 + 6π)cm
/* ── SVG 도우미 ── */
const FONT='Times New Roman, serif', KFONT='Malgun Gothic, Noto Sans CJK KR, sans-serif';
const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>`;
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${((o.fs||14)*1.15).toFixed(1)}" font-family="${o.k?KFONT:FONT}" text-anchor="${o.a||'middle'}" ${o.it?'font-style="italic"':''} fill="#000">${s}</text>`;
const L=(x1,y1,x2,y2,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#000" stroke-width="${o.w||1.4}" ${o.d?'stroke-dasharray="5,4"':''}/>`;
const P=(d,o={})=>`<path d="${d}" fill="${o.f||'none'}" stroke="${o.s===undefined?'#000':o.s}" stroke-width="${o.w||1.4}" ${o.d?'stroke-dasharray="5,4"':''}/>`;
const E=(cx,cy,rx,ry,o={})=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${o.f||'none'}" stroke="#000" stroke-width="${o.w||1.4}" ${o.d?'stroke-dasharray="5,4"':''}/>`;
const C=(cx,cy,r,o={})=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.f||'none'}" stroke="${o.s||'#000'}" stroke-width="${o.w||1.4}" ${o.d?'stroke-dasharray="5,4"':''}/>`;
const SH='#d4d4d4', SH2='#ececec';
const rad=a=>a*Math.PI/180;
const pt=(cx,cy,r,deg)=>[+(cx+r*Math.cos(rad(deg))).toFixed(2), +(cy-r*Math.sin(rad(deg))).toFixed(2)];
const arc=(cx,cy,r,a1,a2)=>{const [x1,y1]=pt(cx,cy,r,a1),[x2,y2]=pt(cx,cy,r,a2);return `A ${r} ${r} 0 ${Math.abs(a2-a1)>180?1:0} ${a2>a1?0:1} ${x2} ${y2}`};
const rightMark=(x,y,dx,dy,s=9)=>P(`M ${x+dx*s} ${y} L ${x+dx*s} ${y+dy*s} L ${x} ${y+dy*s}`,{w:1});
/* 수직 원기둥 (위 타원 중심 cx,cy) */
function cyl(cx,top,rx,ry,h,o={}){
  return P(`M ${cx-rx} ${top} L ${cx-rx} ${top+h} A ${rx} ${ry} 0 0 0 ${cx+rx} ${top+h} L ${cx+rx} ${top}`,{f:o.f||'none'})
   + P(`M ${cx-rx} ${top+h} A ${rx} ${ry} 0 0 1 ${cx+rx} ${top+h}`,{d:1})
   + E(cx,top,rx,ry,{f:o.ft||o.f||'#fff'});
}

const TYPES=[];
const add=t=>TYPES.push(t);

/* ═════════ Ⅵ 평면도형 (부채꼴·원) ═════════ */
add({id:'sec2',unit:6,title:'두 부채꼴을 겹친 도형의 둘레',sets:[[9,9,40,20],[6,12,60,30],[12,12,30,15],[15,15,24,12],[10,8,36,45]],
 make([a,b,al,be]){
  const R=a+b, k=150/R, O=[40,200];
  const arcs=[[a*al,180],[a*be,180],[R*be,180]];                  // 각 호 = 2πr·θ/360 = πrθ/180
  let n=0,d=180; n=a*al+a*be+R*be;                                // 호 길이 합 (π 계수 = n/180)
  const straight=2*a+2*b;
  const [cx,cy]=O, ra=a*k, rR=R*k;
  const s1=`M ${cx} ${cy} L ${pt(cx,cy,ra,0).join(' ')} ${arc(cx,cy,ra,0,al)} Z`;
  const s2=`M ${pt(cx,cy,ra,al).join(' ')} L ${pt(cx,cy,rR,al).join(' ')} ${arc(cx,cy,rR,al,al+be)} L ${pt(cx,cy,ra,al+be).join(' ')} ${arc(cx,cy,ra,al+be,al)} Z`;
  const top=al+be, m1=pt(cx,cy,ra/2,top), m2=pt(cx,cy,(ra+rR)/2,top);
  const fig=svg(260,230, P(s1,{f:SH,s:'none'})+P(s2,{f:SH,s:'none'})
   + P(`M ${cx} ${cy} L ${pt(cx,cy,rR,0).join(' ')} ${arc(cx,cy,rR,0,top)} Z`)
   + P(`M ${pt(cx,cy,ra,0).join(' ')} ${arc(cx,cy,ra,0,top)}`) + L(cx,cy,...pt(cx,cy,rR,al))
   + P(`M ${pt(cx,cy,22,0).join(' ')} ${arc(cx,cy,22,0,al)}`,{w:1}) + T(...pt(cx,cy,36,al/2).map((v,i)=>i?v+5:v+8),`${al}°`,{fs:13})
   + P(`M ${pt(cx,cy,ra+16,al).join(' ')} ${arc(cx,cy,ra+16,al,top)}`,{w:1}) + T(...pt(cx,cy,ra+30,al+be/2),`${be}°`,{fs:13})
   + T(m1[0]-12,m1[1]-6,`${a} cm`,{fs:13}) + T(m2[0]-12,m2[1]-6,`${b} cm`,{fs:13}));
  const piStr=pi(n,d);
  return {q:`다음 그림과 같이 중심이 같고 반지름의 길이가 ${a} cm, ${R} cm인 두 부채꼴을 겹쳐 놓았다. 반지름이 ${a} cm이고 중심각이 ${al}°인 부채꼴과, 큰 부채꼴의 바깥 띠 중 중심각이 ${be}°인 부분에 색칠했을 때, 색칠한 부분의 둘레의 길이는?`,fig,
   ans:`(${straight} + ${piStr}) cm`,
   wrong:[`(${straight} + ${pi(n+a*be,d)}) cm`,`(${straight-2*b} + ${piStr}) cm`,`(${straight+R} + ${piStr}) cm`,`(${straight} + ${pi(a*al+R*be,d)}) cm`,`(${straight+2*b} + ${pi(n,d)}) cm`],
   sol:[`색칠한 부분은 두 조각이다.`,`① 안쪽 부채꼴(반지름 ${a}, ${al}°): 선분 ${a} × 2 + 호 2π × ${a} × ${al}/360 = ${2*a} + ${pi(a*al,180)}`,
        `② 바깥 조각(${be}°): 선분 ${b} × 2 + 작은 호 ${pi(a*be,180)} + 큰 호 ${pi(R*be,180)}`,`합: (${straight} + ${piStr}) cm`]};
 }});
add({id:'ring',unit:6,title:'큰 부채꼴 호의 길이로 고리 모양 둘레 구하기',sets:[[12,6,8],[18,9,6],[12,4,6],[16,8,8],[10,5,5]],
 make([R,w,Lc]){                                      // 바깥 반지름 R, 폭 w, 바깥 호 Lc·π
  const x=180*Lc/R, r=R-w, inner=[r*x,180];         // 안쪽 호 = π r x /180
  const k=150/R, ro=R*k, ri=r*k, cx=30+ro*Math.max(0,-Math.cos(rad(x))), cy=190;
  const ring=`M ${pt(cx,cy,ri,0).join(' ')} L ${pt(cx,cy,ro,0).join(' ')} ${arc(cx,cy,ro,0,x)} L ${pt(cx,cy,ri,x).join(' ')} ${arc(cx,cy,ri,x,0)} Z`;
  const a1=pt(cx,cy,ro+16,x/2);
  const fig=svg(Math.ceil(cx+ro+80),230, P(ring,{f:SH}) + L(cx,cy,...pt(cx,cy,ri,0)) + L(cx,cy,...pt(cx,cy,ri,x))
    + P(`M ${pt(cx,cy,ro+10,0).join(' ')} ${arc(cx,cy,ro+10,0,x)}`,{w:1}) + T(a1[0]+18,a1[1],`${Lc}π cm`,{fs:13})
    + T(cx+ro/2,cy+20,`${R} cm`,{fs:13}) + T(...pt(cx,cy,(ri+ro)/2,x).map((v,i)=>i?v+4:v+(x>90?-26:26)),`${w} cm`,{fs:13}));
  const innerS=pi(r*x,180), tot=[Lc*180+r*x,180];
  return {q:`다음 그림에서 큰 부채꼴의 호의 길이가 ${Lc}π cm일 때, 색칠한 부분의 둘레의 길이는?`,fig,
   ans:`(${2*w} + ${pi(...tot)}) cm`,
   wrong:[`(${w} + ${pi(...tot)}) cm`,`(${2*w} + ${Lc}π) cm`,`(${2*R} + ${pi(...tot)}) cm`,`(${2*w} + ${pi(Lc*180+R*x,180)}) cm`,`${x}°`],
   sol:[`큰 부채꼴의 중심각을 x°라 하면 2π × ${R} × x/360 = ${Lc}π → x = ${x}`,`안쪽 부채꼴의 반지름 = ${R} − ${w} = ${r}, 안쪽 호: 2π × ${r} × ${x}/360 = ${innerS}`,
        `둘레 = 바깥 호 ${Lc}π + 안쪽 호 ${innerS} + 선분 ${w} × 2 = (${2*w} + ${pi(...tot)}) cm`]};
 }});
add({id:'yin',unit:6,title:'지름을 3등분한 반원으로 만든 도형',sets:[['둘레',12],['둘레',18],['둘레',24],['넓이',12],['넓이',18],['넓이',24],['둘레',27]],
 make([kind,D]){
  const W=210, x0=30, yc=115, u=W/3, Rb=W/2, cxA=x0;
  const A=x0,B=x0+u,Cc=x0+2*u,Dd=x0+W;
  const path=`M ${A} ${yc} A ${u} ${u} 0 0 1 ${Cc} ${yc} A ${u/2} ${u/2} 0 0 0 ${Dd} ${yc} A ${u} ${u} 0 0 1 ${B} ${yc} A ${u/2} ${u/2} 0 0 0 ${A} ${yc} Z`;
  const tick=x=>L(x-2,yc-5,x-2,yc+5,{w:1})+L(x+2,yc-5,x+2,yc+5,{w:1});
  const fig=svg(270,230, P(path,{f:SH}) + C(x0+Rb,yc,Rb) + L(A,yc,Dd,yc)
    + tick((A+B)/2)+tick((B+Cc)/2)+tick((Cc+Dd)/2)
    + T(A-12,yc+5,'A',{fs:14})+T(B,yc+18,'B',{fs:14})+T(Cc+10,yc-10,'C',{fs:14})+T(Dd+12,yc+5,'D',{fs:14}));
  const t=D/3;
  if(kind==='둘레') return {q:`다음 그림은 지름 AD의 길이가 ${D} cm인 원이다. AB = BC = CD일 때, 색칠한 부분의 둘레의 길이는?`,fig,
   ans:`${pi(D)} cm`, wrong:[`${pi(2*D/3*1)} cm`,`${pi(4*D/3)} cm`,`${pi(D/3*5)} cm`,`${pi(D*2)} cm`,`${pi(D/2)} cm`],
   sol:[`AB = BC = CD = ${t} cm`,`색칠한 부분의 경계: AC, BD를 지름으로 하는 반원의 호와 AB, CD를 지름으로 하는 반원의 호`,`지름 ${2*t} cm인 반원 2개의 호: π × ${2*t} ÷ 2 × 2 = ${pi(2*t)}`,`지름 ${t} cm인 반원 2개의 호: π × ${t} ÷ 2 × 2 = ${pi(t)}`,`둘레 = ${pi(2*t)} + ${pi(t)} = ${pi(D)} cm`]};
  const area=[D*D,12];
  return {q:`다음 그림은 지름 AD의 길이가 ${D} cm인 원이다. AB = BC = CD일 때, 색칠한 부분의 넓이는?`,fig,
   ans:`${pi(...area)} cm²`, wrong:[`${pi(D*D,9)} cm²`,`${pi(D*D,4)} cm²`,`${pi(D*D,36)} cm²`,`${pi(D*D,6)} cm²`,`${pi(D*D,8)} cm²`],
   sol:[`(지름 ${2*t}인 반원 − 지름 ${t}인 반원) × 2`,`= {½ × π × ${t}² − ½ × π × ${fr(t,2)}²} × 2`,`= ${pi(t*t)} − ${pi(t*t,4)} = ${pi(...area)} cm²`]};
 }});
add({id:'cow',unit:6,title:'정사각형 꽃밭 모퉁이에 묶은 소가 움직이는 넓이',sets:[[2,4],[4,8],[6,8],[6,10],[6,12],[4,7]],
 make([s,Lr]){
  const k=70/s, x=70, y=55, S=s*k;
  const fig=svg(300,210, `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="${SH2}" stroke="#000" stroke-width="1.6"/>`
    + T(x+S/2,y+S/2+5,'꽃밭',{k:1,fs:13}) + T(x+S/2,y+S+18,`${s} m`,{fs:13})
    + P(`M ${x+S} ${y+S} q 25 18 45 4 t 45 6 t 40 -2`,{w:1.2}) + C(x+S,y+S,3.5,{f:'#000'}) + T(x+S+4,y+S+20,'P',{fs:14,it:1})
    + `<rect x="${x+S+128}" y="${y+S-14}" width="34" height="18" rx="6" fill="#fff" stroke="#000"/>`+T(x+S+145,y+S,'소',{k:1,fs:12})
    + T(x+S+80,y+S+30,`끈 ${Lr} m`,{k:1,fs:13}));
  const n2=3*Lr*Lr*1 + 2*(Lr-s)*(Lr-s);   // (3/4)L² + 2·(1/4)(L−s)² = (3L² + 2(L−s)²)/4
  return {q:`다음 그림과 같이 평평한 풀밭에 한 변의 길이가 ${s} m인 정사각형 모양의 꽃밭이 있다. 꽃밭의 꼭짓점 P에 길이가 ${Lr} m인 끈으로 소를 묶어 놓았을 때, 소가 꽃밭 밖에서 최대한 움직일 수 있는 영역의 넓이는? (단, 매듭의 길이와 소의 크기는 생각하지 않는다.)`,fig,
   ans:`${pi(n2,4)} m²`, wrong:[`${pi(3*Lr*Lr,4)} m²`,`${pi(Lr*Lr)} m²`,`${pi(3*Lr*Lr+(Lr-s)*(Lr-s),4)} m²`,`${pi(3*Lr*Lr+4*(Lr-s)*(Lr-s),4)} m²`,`${pi(Lr*Lr+2*(Lr-s)*(Lr-s),4)} m²`],
   sol:[`꽃밭을 피해 움직이는 영역 = 반지름 ${Lr} m, 중심각 270°인 부채꼴 + 끈이 모서리에 걸려 생기는 반지름 ${Lr-s} m, 중심각 90°인 부채꼴 2개`,
        `π × ${Lr}² × 3/4 = ${pi(3*Lr*Lr,4)}`,`π × ${Lr-s}² × 1/4 × 2 = ${pi(2*(Lr-s)*(Lr-s),4)}`,`합 = ${pi(n2,4)} m²`]};
 }});
add({id:'goat',unit:6,title:'직사각형 창고 모서리에 묶은 염소가 움직이는 넓이',sets:[[4,2,6],[6,4,8],[6,2,8],[8,4,10],[2,4,6]],
 make([a,b,Lr]){                                   // 가로 a, 세로 b, 오른쪽 아래 모서리 고리
  const k=Math.min(110/a,80/b), x=60, y=50, W=a*k, H=b*k;
  const fig=svg(300,220, `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${SH2}" stroke="#000" stroke-width="1.6"/>`
   + T(x+W/2,y+H/2+5,'창고',{k:1,fs:13}) + T(x+W/2,y+H+18,`${a} m`,{fs:13}) + T(x+W+22,y+H/2+5,`${b} m`,{fs:13})
   + C(x+W,y+H,3.5,{f:'#000'}) + P(`M ${x+W} ${y+H} q 20 30 50 25 t 45 15`,{w:1.2})
   + `<rect x="${x+W+92}" y="${y+H+30}" width="40" height="18" rx="6" fill="#fff" stroke="#000"/>`+T(x+W+112,y+H+44,'염소',{k:1,fs:12})
   + T(x+W+60,y+H+70,`줄 ${Lr} m`,{k:1,fs:13}));
  const n=3*Lr*Lr+(Lr-a)*(Lr-a)+(Lr-b)*(Lr-b);
  return {q:`다음 그림과 같이 바닥이 가로 ${a} m, 세로 ${b} m인 직사각형 모양의 창고의 오른쪽 아래 모서리에 고리가 고정되어 있고, 이 고리에 길이가 ${Lr} m인 줄로 염소가 묶여 있다. 염소가 창고 밖에서 움직일 수 있는 영역의 넓이는? (단, 매듭의 길이와 염소의 크기는 생각하지 않는다.)`,fig,
   ans:`${pi(n,4)} m²`, wrong:[`${pi(3*Lr*Lr,4)} m²`,`${pi(Lr*Lr)} m²`,`${pi(3*Lr*Lr+2*(Lr-a)*(Lr-a),4)} m²`,`${pi(3*Lr*Lr+(Lr-a)*(Lr-a)+(Lr-b)*(Lr-b)+4,4)} m²`,`${pi(Lr*Lr+(Lr-a)*(Lr-a)+(Lr-b)*(Lr-b),4)} m²`],
   sol:[`반지름 ${Lr} m, 중심각 270°인 부채꼴: ${pi(3*Lr*Lr,4)}`,`줄이 위쪽 모서리에 걸려 생기는 반지름 ${Lr-b} m, 90° 부채꼴: ${pi((Lr-b)*(Lr-b),4)}`,
        `줄이 왼쪽 모서리에 걸려 생기는 반지름 ${Lr-a} m, 90° 부채꼴: ${pi((Lr-a)*(Lr-a),4)}`,`합 = ${pi(n,4)} m²`]};
 }});

/* ═════════ Ⅶ 입체도형 ═════════ */
add({id:'rotTri',unit:7,title:'직각삼각형을 회전시킨 입체도형의 겉넓이',sets:[[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[9,12,15]],
 make([r,h,l]){                                     // 회전축에서 떨어진 직각 꼭짓점: 밑변 r, 높이 h, 빗변 l
  const k=Math.min(130/r,150/h), ax=90, by=190, W=r*k, H=h*k;
  const fig=svg(280,230, L(ax,by+18,ax,by-H-22,{w:1.2,d:1}) + P(`M ${ax-12} ${by-H-12} a 12 5 0 1 0 24 0`,{w:1}) + T(ax+20,by-H-14,'l',{it:1,fs:15})
   + P(`M ${ax} ${by} L ${ax+W} ${by} L ${ax+W} ${by-H} Z`,{f:SH,w:1.6}) + rightMark(ax+W,by,-1,-1)
   + T(ax+W/2,by+18,`${r} cm`,{fs:13}) + T(ax+W+24,by-H/2,`${h} cm`,{fs:13}) + (()=>{const nl=Math.hypot(W,H),nx=-H/nl,ny=-W/nl;return T(Math.max(ax+30,ax+W/2+nx*22),by-H/2+ny*22,`${l} cm`,{fs:13});})());
  const n=r*r+2*r*h+r*l;
  return {q:`다음 그림의 직각삼각형을 직선 l을 회전축으로 하여 1회전 시킬 때 생기는 입체도형의 겉넓이는?`,fig,
   ans:`${pi(n)} cm²`, wrong:[`${pi(2*r*h+r*l)} cm²`,`${pi(r*r+r*l)} cm²`,`${pi(2*r*r+2*r*h+r*l)} cm²`,`${pi(r*r+2*r*h)} cm²`,`${pi(r*r+2*r*h+2*r*l)} cm²`],
   sol:[`생기는 입체도형은 원기둥(반지름 ${r}, 높이 ${h})에서 같은 밑면·높이의 원뿔을 파낸 모양이다.`,`밑면(원): π × ${r}² = ${pi(r*r)}`,
        `원기둥의 옆면: 2π × ${r} × ${h} = ${pi(2*r*h)}`,`원뿔의 옆면: π × ${r} × ${l} = ${pi(r*l)}`,`겉넓이 = ${pi(n)} cm²`]};
 }});
add({id:'coneRoll',unit:7,title:'원뿔을 굴려 원래 자리로 돌아올 때 겉넓이',sets:[[2,3],[3,2],[4,2.5],[2,4.5],[5,2],[6,2.5]],
 make([r,nT]){
  const l=r*nT, nTs=nT%1?`${Math.floor(nT)}바퀴 반`:`${nT}바퀴`;
  const cx=165,cy=118,Rc=90, rb=Rc*r/l, hp=Math.sqrt(Rc*Rc-rb*rb), ang=rad(165), ux=Math.cos(ang), uy=-Math.sin(ang), px=-uy, py=ux;
  const bxc=cx+hp*ux, byc=cy+hp*uy, e1=[bxc+rb*px,byc+rb*py], e2=[bxc-rb*px,byc-rb*py], rotDeg=Math.atan2(py,px)*180/Math.PI;
  const fig=svg(300,240, C(cx,cy,Rc,{d:1,w:1.2}) + P(`M ${cx} ${cy} L ${e1.join(' ')} L ${e2.join(' ')} Z`,{f:SH})
   + `<ellipse cx="${bxc.toFixed(1)}" cy="${byc.toFixed(1)}" rx="${rb.toFixed(1)}" ry="${(rb*0.28).toFixed(1)}" transform="rotate(${rotDeg.toFixed(1)} ${bxc.toFixed(1)} ${byc.toFixed(1)})" fill="#bdbdbd" stroke="#000" stroke-width="1.4"/>`
   + L(bxc,byc,...e2,{w:1}) + C(bxc,byc,2,{f:'#000'}) + C(cx,cy,3,{f:'#000'}) + T(cx+12,cy+6,'O',{fs:14,it:1})
   + T((bxc+e2[0])/2-22,(byc+e2[1])/2,`${r} cm`,{fs:13}));
  const n=r*r+r*l;
  return {q:`다음 그림과 같이 밑면의 반지름의 길이가 ${r} cm인 원뿔을 꼭짓점 O를 중심으로 하여 ${nTs}${nT%1?'을':'를'} 굴렸더니 처음 자리로 돌아왔다. 이 원뿔의 겉넓이는?`,fig,
   ans:`${pi(n)} cm²`, wrong:[`${pi(r*l)} cm²`,`${pi(r*r+2*r*l)} cm²`,`${pi(l*l)} cm²`,`${pi(2*r*r+r*l)} cm²`,`${pi(r*r+r*(l+r))} cm²`,`${pi(n+2*r)} cm²`,`${pi(n-r)} cm²`],
   sol:[`원뿔의 모선의 길이를 x라 하면 (O를 중심으로 그린 원의 둘레) = (밑면의 둘레) × ${nT}`,`2π × x = 2π × ${r} × ${nT} → x = ${l}`,
        `겉넓이 = 밑넓이 π × ${r}² + 옆넓이 π × ${r} × ${l} = ${pi(r*r)} + ${pi(r*l)} = ${pi(n)} cm²`]};
 }});
add({id:'rhombPrism',unit:7,title:'마름모를 밑면으로 하는 사각기둥의 겉넓이',sets:[[6,8,5,7],[12,16,10,5],[10,24,13,6],[6,8,5,10],[12,16,10,8]],
 make([d1,d2,s,h]){
  const cx=105,cy=135, k=Math.min(70/(d1/2),62/(d2/2)), hx=d1/2*k, hy=d2/2*k, ox=Math.min(110,h*13), oy=-ox*0.45;
  const F=[[cx-hx,cy],[cx,cy-hy],[cx+hx,cy],[cx,cy+hy]], Bk=F.map(([x,y])=>[x+ox,y+oy]);
  const poly=ps=>'M '+ps.map(p=>p.join(' ')).join(' L ')+' Z';
  const fig=svg(300,240, P(poly(F),{f:SH}) + L(...Bk[1],...Bk[2])+L(...Bk[2],...Bk[3]) + L(...Bk[0],...Bk[1],{d:1})+L(...Bk[3],...Bk[0],{d:1})
   + L(...F[1],...Bk[1])+L(...F[2],...Bk[2])+L(...F[3],...Bk[3]) + L(...F[0],...Bk[0],{d:1})
   + L(F[0][0],cy,F[2][0],cy,{d:1,w:1}) + L(cx,F[1][1],cx,F[3][1],{d:1,w:1}) + rightMark(cx,cy,1,-1,7)
   + T(cx-hx/2,cy-6,`${d1} cm`,{fs:12}) + T(cx+18,cy+hy/2+4,`${d2} cm`,{fs:12}) + T((F[0][0]+F[3][0])/2-20,(F[0][1]+F[3][1])/2+12,`${s} cm`,{fs:12})
   + T((F[2][0]+Bk[2][0])/2+22,(F[2][1]+Bk[2][1])/2+10,`${h} cm`,{fs:12}));
  const base=d1*d2/2, side=4*s*h;
  return {q:`다음 그림과 같이 두 대각선의 길이가 각각 ${d1} cm, ${d2} cm이고 한 변의 길이가 ${s} cm인 마름모를 밑면으로 하는 사각기둥의 높이가 ${h} cm일 때, 이 사각기둥의 겉넓이는?`,fig,
   ans:`${2*base+side} cm²`, wrong:[`${base+side} cm²`,`${2*d1*d2+side} cm²`,`${2*base+side/2} cm²`,`${2*base+(d1+d2)*h} cm²`,`${2*base+side+2*s} cm²`],
   sol:[`밑넓이 = (대각선 × 대각선) ÷ 2 = ${d1} × ${d2} ÷ 2 = ${base}`,`옆넓이 = (밑면의 둘레) × 높이 = (${s} × 4) × ${h} = ${side}`,`겉넓이 = ${base} × 2 + ${side} = ${2*base+side} cm²`]};
 }});
add({id:'sphInCyl',unit:7,title:'원기둥 안에 꼭 맞게 들어간 구의 부피',sets:[[3,2],[3,4],[6,2],[6,3],[3,5]],
 make([r,n]){
  const k=Math.min(48/r,260/(2*r*n)*1), R=r*k, x0=20, y=110;
  let b=P(`M ${x0} ${y-R} L ${x0+2*R*n} ${y-R} M ${x0} ${y+R} L ${x0+2*R*n} ${y+R}`) + E(x0,y,R*0.3,R) + E(x0+2*R*n,y,R*0.3,R,{f:'#fff'});
  for(let i=0;i<n;i++){const c=x0+R+2*R*i; b+=C(c,y,R,{f:SH}) + E(c,y,R*0.3,R,{d:1,w:1});}
  const cylV=2*n*r*r*r, sV=[4*r*r*r,3];
  const fig=svg(Math.max(160,x0*2+2*R*n+20),220,b);
  return {q:`다음 그림과 같이 부피가 ${cylV}π cm³인 원기둥 안에 크기가 같은 구 ${n}개가 꼭 맞게 들어가 있다. 이때 구 한 개의 부피는?`,fig,
   ans:`${pi(...sV)} cm³`, wrong:[`${pi(2*r*r*r)} cm³`,`${pi(r*r*r)} cm³`,`${pi(3*r*r*r)} cm³`,`${pi(8*r*r*r,3)} cm³`,`${pi(cylV,3)} cm³`,`${pi(4*r*r*r)} cm³`],
   sol:[`구의 반지름을 r이라 하면 원기둥은 밑면의 반지름 r, 높이 ${2*n}r`,`부피: π × r² × ${2*n}r = ${2*n}πr³ = ${cylV}π → r³ = ${r*r*r}, r = ${r}`,`구 한 개의 부피 = 4/3 × π × ${r}³ = ${pi(...sV)} cm³`]};
 }});
add({id:'cylHole',unit:7,title:'원기둥에 사각기둥 모양 구멍이 뚫린 입체의 부피',sets:[[5,10,3],[6,10,4],[7,8,2],[10,12,5],[6,9,3]],
 make([r,h,a]){
  const cx=140, top=55, rx=80, ry=24, H=130, sq=a/r*rx*0.8;
  const qd=(dx,dy)=>`M ${cx-sq/2+dx} ${top-sq*0.18+dy} L ${cx+sq/2+dx} ${top-sq*0.18+dy} L ${cx+sq/2-8+dx} ${top+sq*0.18+dy} L ${cx-sq/2-8+dx} ${top+sq*0.18+dy} Z`;
  const fig=svg(300,230, cyl(cx,top,rx,ry,H,{f:SH2,ft:'#e3e3e3'}) + P(qd(4,0),{f:'#fff'})
   + P(qd(4,H),{d:1,w:1}) + [[-sq/2+4,-sq*0.18],[sq/2+4,-sq*0.18],[sq/2-4,sq*0.18],[-sq/2-4,sq*0.18]].map(([dx,dy])=>L(cx+dx,top+dy,cx+dx,top+dy+H,{d:1,w:1})).join('')
   + L(cx-sq/2-6,top,cx-rx,top,{d:1,w:1}) + C(cx,top,2,{f:'#000'}) + L(cx,top,cx-sq/2-6,top,{d:1,w:0.8}) + T(cx-rx/2-14,top+16,`${r} cm`,{fs:12}) + T(cx+rx+26,top+H/2,`${h} cm`,{fs:13})
   + T(cx,top-sq*0.18-6,`${a} cm`,{fs:12}));
  return {q:`다음 그림과 같이 밑면의 반지름의 길이가 ${r} cm, 높이가 ${h} cm인 원기둥에 밑면이 한 변의 길이가 ${a} cm인 정사각형인 사각기둥 모양의 구멍이 뚫려 있다. 이 입체도형의 부피는?`,fig,
   ans:`(${r*r*h}π − ${a*a*h}) cm³`, wrong:[`(${r*r*h}π + ${a*a*h}) cm³`,`(${2*r*h}π − ${a*a*h}) cm³`,`(${r*r*h}π − ${a*a}) cm³`,`(${r*r*h}π − ${4*a*h}) cm³`,`(${r*h*r*2}π − ${a*a*h}) cm³`],
   sol:[`원기둥의 부피: π × ${r}² × ${h} = ${r*r*h}π`,`구멍(사각기둥)의 부피: ${a} × ${a} × ${h} = ${a*a*h}`,`입체도형의 부피 = (${r*r*h}π − ${a*a*h}) cm³`]};
 }});
add({id:'cans',unit:6,title:'원기둥 캔을 끈으로 묶는 두 가지 방법',sets:[[3,3],[4,3],[6,3],[3,4],[4,4],[7,3]],
 make([r,n]){
  const R=22, y=85; let b='';
  const hullPath=cs=>{const pts=[];cs.forEach(([x,yy])=>{for(let i=0;i<180;i++){const t=2*Math.PI*i/180;pts.push([x+R*Math.cos(t),yy+R*Math.sin(t)]);}});
    pts.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);const cr=(o,a,c)=>(a[0]-o[0])*(c[1]-o[1])-(a[1]-o[1])*(c[0]-o[0]);const lo=[],up=[];
    for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p);}
    for(const p of pts.slice().reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p);}
    const h=lo.slice(0,-1).concat(up.slice(0,-1));return 'M '+h.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L ')+' Z';};
  const ax=20, A=[...Array(n)].map((_,i)=>[ax+R+2*R*i,y]);
  A.forEach(([x,yy])=>b+=C(x,yy,R,{f:SH2})); b+=P(hullPath(A),{w:1.8});
  b+=L(A[0][0],y,A[0][0]+R,y,{w:1})+C(A[0][0],y,2,{f:'#000'})+T(A[0][0]+R/2,y+R+16,`${r} cm`,{fs:11})+L(A[0][0]+R/2,y+2,A[0][0]+R/2,y+R+4,{w:0.7,d:1})+T(ax+R*n,22,'[방법 A]',{k:1,fs:13});
  const bx=ax+2*R*n+40, Bc=n===3?[[bx+R,y+R*0.9],[bx+3*R,y+R*0.9],[bx+2*R,y+R*0.9-R*Math.sqrt(3)]]:[[bx+R,y-R+12],[bx+3*R,y-R+12],[bx+R,y+R+12],[bx+3*R,y+R+12]];
  Bc.forEach(([x,yy])=>b+=C(x,yy,R,{f:SH2})); b+=P(hullPath(Bc),{w:1.8}); b+=T(bx+2*R,22,'[방법 B]',{k:1,fs:13});
  const fig=svg(bx+4*R+20,175,b);
  const straightA=2*2*r*(n-1), straightB=n===3?3*2*r:4*2*r, diff=straightA-straightB;
  return {q:`다음 그림과 같이 밑면의 반지름의 길이가 ${r} cm인 원기둥 모양의 캔 ${n}개를 [방법 A], [방법 B] 두 가지로 묶으려고 한다. 끈의 길이를 최소로 할 때, 어느 방법의 끈이 몇 cm 더 필요한가? (단, 끈의 매듭의 길이는 생각하지 않는다.)`,fig,
   ans:`방법 A, ${diff} cm`, wrong:[`방법 B, ${diff} cm`,`방법 A, ${diff+2*r} cm`,`방법 B, ${diff*2} cm`,`방법 A, ${diff}π cm`,`두 방법 모두 같다`],
   sol:[`두 방법 모두 곡선 부분을 모으면 원 하나의 둘레 2π × ${r} = ${2*r}π cm이다.`,`[방법 A] 직선 부분: ${2*r*(n-1)} × 2 = ${straightA} cm`,
        `[방법 B] 직선 부분: ${2*r} × ${n===3?3:4} = ${straightB} cm`,`따라서 방법 A의 끈이 ${straightA} − ${straightB} = ${diff} cm 더 필요하다.`]};
 }});
add({id:'coneFill',unit:7,title:'원뿔 모양 그릇에 물을 채우는 시간',sets:[[6,10,24,6],[3,8,6,3],[6,5,12,4],[9,4,18,2],[3,10,6,2]],
 make([r,h,vol,min]){
  const V=r*r*h/3, rate=vol/min, t=V/rate;
  const cx=150, top=70, rx=60, ry=14, H=130;
  const fig=svg(300,230, P(`M ${cx-rx} ${top} L ${cx} ${top+H} L ${cx+rx} ${top}`,{f:SH2}) + E(cx,top,rx,ry,{f:'#fff'})
   + L(cx,top,cx+rx,top,{d:1,w:1}) + T(cx+rx/2,top-5,`${r} cm`,{fs:12}) + L(cx,top,cx,top+H,{d:1,w:1}) + T(cx+rx*0.72+20,top+H/2+10,`${h} cm`,{fs:12})
   + P(`M ${cx-30} 14 L ${cx+6} 14 L ${cx+6} 26 L ${cx+2} 26 L ${cx+2} 34 L ${cx-6} 34 L ${cx-6} 26 L ${cx-30} 26 Z`,{f:'#bbb'})
   + [44,54].map(yy=>E(cx-2,yy,2.5,4,{f:'#888'})).join(''));
  return {q:`다음 그림과 같이 밑면의 반지름의 길이가 ${r} cm, 높이가 ${h} cm인 원뿔 모양의 그릇에 ${min}분에 ${vol}π cm³씩 일정하게 물을 넣을 때, 빈 그릇에 물을 가득 채우려면 몇 분이 걸리는가?`,fig,
   ans:`${t}분`, wrong:[`${t*3}분`,`${t+min}분`,`${t/ (t%2?1:2)}분`,`${t*2}분`,`${Math.max(1,t-min)}분`],
   sol:[`그릇의 부피 = 1/3 × π × ${r}² × ${h} = ${V}π cm³`,`1분에 넣는 물의 양 = ${vol}π ÷ ${min} = ${fr(vol,min)}π cm³`,`걸리는 시간 = ${V}π ÷ ${fr(vol,min)}π = ${t}분`]};
 }});
add({id:'coneMore',unit:7,title:'원뿔 그릇에 물을 더 넣어야 하는 시간',sets:[[12,20,2,4],[6,8,2,3],[9,12,2,6],[15,10,2,2],[12,18,3,1]],
 make([R,H,div,t]){                                 // 높이 H/div 까지 t분 걸림
  const ratio=div**3, more=t*(ratio-1);
  const cx=150, top=60, rx=95, ry=18, Hp=150, wl=top+Hp-Hp/div, wrx=rx/div;
  const fig=svg(335,240, P(`M ${cx-rx} ${top} L ${cx} ${top+Hp} L ${cx+rx} ${top}`) + P(`M ${cx-wrx} ${wl} L ${cx} ${top+Hp} L ${cx+wrx} ${wl} Z`,{f:SH,s:'none'})
   + E(cx,wl,wrx,ry/div,{f:SH}) + E(cx,top,rx,ry,{f:'#fff'}) + L(cx,top,cx+rx,top,{d:1,w:1}) + T(cx+rx/2,top-6,`${R} cm`,{fs:12})
   + L(cx+rx+16,top,cx+rx+16,top+Hp,{w:1}) + L(cx+rx+10,wl,cx+rx+22,wl,{w:1}) + L(cx+rx+10,top+Hp,cx+rx+22,top+Hp,{w:1}) + L(cx+rx+10,top,cx+rx+22,top,{w:1})
   + T(cx+rx+40,(top+wl)/2+5,`${H-H/div} cm`,{fs:12}) + T(cx+rx+40,(wl+top+Hp)/2+5,`${H/div} cm`,{fs:12}));
  return {q:`다음 그림과 같이 밑면의 반지름의 길이가 ${R} cm, 높이가 ${H} cm인 원뿔 모양의 빈 그릇에 높이 ${H/div} cm까지 일정한 속력으로 물을 채우는 데 ${t}분이 걸렸다. 이 그릇에 물을 가득 채우려면 앞으로 몇 분 동안 물을 더 넣어야 하는가? (단, 그릇의 두께는 생각하지 않는다.)`,fig,
   ans:`${more}분`, wrong:[`${t*(div-1)}분`,`${t*(div*div-1)}분`,`${t*ratio}분`,`${more+t*2}분`,`${t*(div*div)}분`],
   sol:[`물이 채워진 부분은 반지름 ${fr(R,div)} cm, 높이 ${H/div} cm인 원뿔: 1/3 × π × ${fr(R,div).includes('/')?'('+fr(R,div)+')':fr(R,div)}² × ${H/div} = ${pi(R*R*H,3*ratio)}`,
        `그릇 전체: 1/3 × π × ${R}² × ${H} = ${pi(R*R*H,3)} (물 부분의 ${ratio}배)`,`남은 부피는 물 부분의 ${ratio-1}배이므로 더 걸리는 시간 = ${t} × ${ratio-1} = ${more}분`]};
 }});
add({id:'cubeTet',unit:7,title:'정육면체 안의 정사면체(삼각뿔) 부피',sets:[[6],[3],[12],[15]],
 make([a]){
  const x=60,y=90,S=120,ox=55,oy=-45;
  const V={A:[x,y],B:[x+S,y],C:[x+S,y+S],D:[x,y+S],E:[x+ox,y+oy],F:[x+S+ox,y+oy],G:[x+S+ox,y+S+oy],H:[x+ox,y+S+oy]};
  const e=(p,q,o)=>L(...V[p],...V[q],o);
  const tet=`M ${V.A.join(' ')} L ${V.C.join(' ')} L ${V.F.join(' ')} Z`;
  const fig=svg(300,240, P(tet,{f:SH,s:'none'})
   + e('A','B')+e('B','C')+e('C','D')+e('D','A')+e('A','E')+e('B','F')+e('C','G')+e('E','F')+e('F','G')
   + e('D','H',{d:1})+e('H','E',{d:1})+e('H','G',{d:1})
   + e('A','C',{w:1.8})+e('A','F',{w:1.8})+e('C','F',{w:1.8})+e('A','H',{d:1,w:1.6})+e('C','H',{d:1,w:1.6})+e('F','H',{d:1,w:1.6})
   + Object.entries({A:[-12,-4],B:[6,-8],C:[10,12],D:[-12,12],E:[-10,-6],F:[10,-4],G:[12,4],H:[-14,4]}).map(([k,[dx,dy]])=>T(V[k][0]+dx,V[k][1]+dy,k,{fs:14})).join('')
   + T(x+S/2,y+S+20,`${a} cm`,{fs:13}));
  const c=a*a*a, corner=[c,6];
  return {q:`다음 그림과 같이 한 모서리의 길이가 ${a} cm인 정육면체에서 네 꼭짓점 A, C, F, H를 꼭짓점으로 하는 삼각뿔 A−CFH의 부피는?`,fig,
   ans:`${c/3} cm³`, wrong:[`${fr(c,6)} cm³`,`${fr(c,2)} cm³`,`${fr(2*c,3)} cm³`,`${c} cm³`,`${fr(c,4)} cm³`],
   sol:[`정육면체에서 네 모퉁이의 삼각뿔(예: B−ACF)을 잘라 내면 삼각뿔 A−CFH가 남는다.`,`정육면체의 부피: ${a}³ = ${c}`,
        `모퉁이 삼각뿔 하나: 1/3 × (½ × ${a} × ${a}) × ${a} = ${fr(c,6)}`,`${c} − ${fr(c,6)} × 4 = ${c/3} cm³`]};
 }});
add({id:'tiltBox',unit:7,title:'직육면체 그릇을 기울였다가 세운 물의 높이',sets:[[6,5,12],[4,3,15],[5,4,18],[8,5,6],[6,4,21]],
 make([a,b,c]){                                    // 밑면 a×b, 높이 c → 물이 삼각뿔 a,b,c → 세우면 높이 c/6
  const x=c/6;
  const bx=(X,Y,w,h,ox,oy)=>{const v=[[X,Y],[X+w,Y],[X+w,Y+h],[X,Y+h]],u=v.map(([p,q])=>[p+ox,q+oy]);
    return {v,u,d:L(...v[0],...v[1])+L(...v[1],...v[2])+L(...v[2],...v[3])+L(...v[3],...v[0])+L(...v[0],...u[0])+L(...v[1],...u[1])+L(...u[0],...u[1])+L(...u[1],...u[2])+L(...v[2],...u[2])+L(...u[3],...u[0],{d:1})+L(...u[3],...u[2],{d:1})+L(...v[3],...u[3],{d:1})};};
  const g1=bx(45,70,70,110,40,-30), D=g1.v[3], V0=g1.v[0], V2=g1.v[2], U3=g1.u[3];
  const g2=bx(215,70,70,110,40,-30), wl=180-110*x/c;
  const fig=svg(368,230, P(`M ${D.join(' ')} L ${V0.join(' ')} L ${V2.join(' ')} Z`,{f:SH,s:'none'}) + P(`M ${V0.join(' ')} L ${V2.join(' ')} L ${U3.join(' ')} Z`,{f:SH2,s:'none'})
   + g1.d + L(...V0,...V2,{w:1.3}) + L(...V0,...U3,{d:1,w:1.4}) + L(...V2,...U3,{d:1,w:1.4})
   + T(80,200,`${a} cm`,{fs:12}) + T(142,186,`${b} cm`,{fs:12}) + T(24,128,`${c} cm`,{fs:12}) + T(95,24,'[그림 1]',{k:1,fs:12})
   + P(`M 215 ${wl} L 285 ${wl} L 325 ${wl-30} L 255 ${wl-30} Z`,{f:SH2,s:'none'}) + P(`M 215 ${wl} L 215 180 L 285 180 L 285 ${wl} Z`,{f:SH,s:'none'}) + P(`M 285 ${wl} L 325 ${wl-30} L 325 150 L 285 180 Z`,{f:SH,s:'none'})
   + L(215,wl,285,wl,{w:1}) + L(285,wl,325,wl-30,{w:1})
   + g2.d + T(250,200,`${a} cm`,{fs:12}) + T(330,172,`${b} cm`,{fs:12}) + T(196,128,`${c} cm`,{fs:12}) + T(342,wl-18,'x cm',{fs:12,it:1}) + T(265,24,'[그림 2]',{k:1,fs:12}));
  const xs=fr(c,6);
  return {q:`밑면이 가로 ${a} cm, 세로 ${b} cm이고 높이가 ${c} cm인 직육면체 모양의 그릇에 물이 담겨 있다. 그릇을 기울여 물을 흘려보냈더니 [그림 1]과 같이 남은 물이 한 꼭짓점에 모인 삼각뿔 모양이 되었다. 이 그릇을 다시 바로 세웠을 때 [그림 2]의 물의 높이를 x cm라 하면 x의 값은? (단, 그릇의 두께는 생각하지 않는다.)`,fig,
   ans:`${xs}`, wrong:[fr(c,3),fr(c,2),fr(c,6)==='1'?'2':fr(c*2,3),fr(c,4),fr(c,12)].filter(v=>v!==xs),
   sol:[`남은 물(삼각뿔)의 부피 = 1/3 × (½ × ${a} × ${b}) × ${c} = ${fr(a*b*c,6)} cm³`,`바로 세우면 ${a} × ${b} × x = ${fr(a*b*c,6)}`,`x = ${xs}`]};
 }});
add({id:'sph34',unit:7,title:'구의 1/4을 잘라 낸 입체도형의 겉넓이',sets:[[4],[5],[6],[10],[3]],
 make([r]){
  const cx=150,cy=112,R=88, dx=-0.62, dy=0.42;     // 앞쪽 방향(사선)
  const half=(sx,sy)=>{let d='';for(let t=-90;t<=90;t+=6){const c=Math.cos(rad(t)),sn=Math.sin(rad(t));d+=(d?' L ':'M ')+(cx+R*c*sx).toFixed(1)+' '+(cy-R*sn+R*c*sy).toFixed(1);}return d;};
  const faceB=half(dx,dy)+' Z';
  const fig=svg(300,230, P(`M ${cx} ${cy-R} A ${R} ${R} 0 0 0 ${cx} ${cy+R} Z`,{f:SH2})
   + P(faceB,{f:'#b9b9b9'}) + P(`M ${cx} ${cy-R} A ${R} ${R} 0 0 1 ${cx} ${cy+R} Z`,{f:SH})
   + L(cx,cy-R,cx,cy+R,{w:1.2}) + L(cx,cy,cx+R,cy,{w:1}) + L(cx,cy,cx+R*dx,cy+R*dy,{w:1}) + C(cx,cy,2.5,{f:'#000'})
   + P(`M ${cx+10} ${cy} L ${cx+10+dx*10} ${cy+dy*10} L ${cx+dx*10} ${cy+dy*10}`,{w:1}) + T(cx+R/2,cy-7,`${r} cm`,{fs:13}));
  const n=4*r*r;
  return {q:`다음 그림과 같이 반지름의 길이가 ${r} cm인 구의 1/4을 잘라 내고 남은 입체도형의 겉넓이는?`,fig,
   ans:`${pi(n)} cm²`, wrong:[`${pi(3*r*r)} cm²`,`${pi(3*r*r+r*r/2*1)} cm²`,`${pi(5*r*r)} cm²`,`${pi(2*r*r)} cm²`,`${pi(4*r*r+2*r*r)} cm²`],
   sol:[`곡면: 4π × ${r}² × 3/4 = ${pi(3*r*r)}`,`잘린 면: 반원 2개 = π × ${r}² = ${pi(r*r)}`,`겉넓이 = ${pi(n)} cm²`]};
 }});
add({id:'sph78',unit:7,title:'구의 1/8을 잘라 낸 입체도형의 겉넓이',sets:[[4],[8],[2],[10],[12]],
 make([r]){
  const cx=150,cy=120,R=85;
  const fig=svg(300,230, C(cx,cy,R,{f:SH2}) + E(cx,cy,R,24,{d:1,w:1})
   + P(`M ${cx} ${cy} L ${cx} ${cy-R} Q ${cx+32} ${cy-50} ${cx+30} ${cy+20} Z`,{f:SH}) + P(`M ${cx} ${cy} L ${cx+30} ${cy+20} Q ${cx+70} ${cy+12} ${cx+R} ${cy} Z`,{f:SH})
   + P(`M ${cx} ${cy} L ${cx+R} ${cy} Q ${cx+60} ${cy-60} ${cx} ${cy-R} Z`,{f:'#bdbdbd'})
   + T(cx+16,cy-R/2,`${r} cm`,{fs:13}) + `<rect x="${cx-4}" y="${cy-8}" width="8" height="8" fill="none" stroke="#000" stroke-width="1"/>`);
  const n=[17*r*r,4];
  return {q:`다음 그림은 반지름의 길이가 ${r} cm인 구의 1/8을 잘라 낸 입체도형이다. 이 입체도형의 겉넓이는?`,fig,
   ans:`${pi(...n)} cm²`, wrong:[`${pi(7*r*r,2)} cm²`,`${pi(4*r*r)} cm²`,`${pi(15*r*r,4)} cm²`,`${pi(19*r*r,4)} cm²`,`${pi(9*r*r,2)} cm²`],
   sol:[`곡면: 4π × ${r}² × 7/8 = ${pi(7*r*r,2)}`,`잘린 면: 사분원 3개 = π × ${r}² × 1/4 × 3 = ${pi(3*r*r,4)}`,`겉넓이 = ${pi(...n)} cm²`]};
 }});
add({id:'capsule',unit:7,title:'원기둥 양 끝에 반구를 붙인 입체의 겉넓이',sets:[[2,5],[4,6],[5,8],[3,10],[2,9]],
 make([r,h]){
  const R=45, Lw=Math.min(150,h/r*R), x0=75, y=110;
  const fig=svg(360,220, P(`M ${x0} ${y-R} L ${x0+Lw} ${y-R} A ${R} ${R} 0 0 1 ${x0+Lw} ${y+R} L ${x0} ${y+R} A ${R} ${R} 0 0 1 ${x0} ${y-R}`,{f:SH2,w:1.6})
   + E(x0,y,R*0.3,R,{d:1,w:1}) + E(x0+Lw,y,R*0.3,R,{d:1,w:1}) + L(x0,y,x0+Lw,y,{d:1,w:1}) + L(x0+Lw,y,x0+Lw,y-R,{w:1})
   + T(x0+Lw/2,y-6,`${h} cm`,{fs:13}) + T(x0+Lw+R+22,y-R/2+4,`${r} cm`,{fs:13}) + L(x0+Lw+4,y-R/2,x0+Lw+R+6,y-R/2,{w:0.8}));
  const n=4*r*r+2*r*h;
  return {q:`다음 그림과 같이 밑면의 반지름의 길이가 ${r} cm, 높이가 ${h} cm인 원기둥의 양 끝에 반구를 붙인 입체도형의 겉넓이는?`,fig,
   ans:`${pi(n)} cm²`, wrong:[`${pi(n+2*r*r)} cm²`,`${pi(2*r*r+2*r*h)} cm²`,`${pi(4*r*r+r*h)} cm²`,`${pi(8*r*r+2*r*h)} cm²`,`${pi(4*r*r+4*r*h)} cm²`],
   sol:[`양 끝 반구 2개 = 구 1개의 겉넓이: 4π × ${r}² = ${pi(4*r*r)}`,`원기둥의 옆넓이: 2π × ${r} × ${h} = ${pi(2*r*h)}`,`(맞붙은 밑면은 겉넓이에 넣지 않는다.) 겉넓이 = ${pi(n)} cm²`]};
 }});
add({id:'sphWater',unit:7,title:'물이 든 원기둥에 구를 넣었을 때 올라간 물의 높이',sets:[[4,2,3,10],[8,4,3,12],[10,5,3,20],[6,3,2,12],[12,6,1,15]],
 make([Rb,s,n,w0]){
  const rise=4*n*s*s*s/(3*Rb*Rb);
  const cx=125, top=50, rx=60, ry=16, H=140, wl=top+H*0.35;
  const sr=Math.min(24,rx*s/Rb), X0=205; let sp=''; for(let i=0;i<n;i++) sp+=C(X0+sr+(i%2)*(2*sr+4), 195-sr-Math.floor(i/2)*(2*sr+4), sr,{f:SH}); const ly=195-sr-Math.floor((n-1)/2)*(2*sr+4); sp+=L(X0+sr,ly,X0+2*sr,ly,{w:1})+C(X0+sr,ly,1.8,{f:'#000'})+T(X0+sr+4,ly-sr-6,`${s} cm`,{fs:12});
  const fig=svg(330,240, P(`M ${cx-rx} ${wl} L ${cx-rx} ${top+H} A ${rx} ${ry} 0 0 0 ${cx+rx} ${top+H} L ${cx+rx} ${wl} Z`,{f:SH,s:'none'}) + E(cx,wl,rx,ry,{f:SH,w:1})
   + cyl(cx,top,rx,ry,H) + L(cx,top+H,cx+rx,top+H,{d:1,w:1}) + C(cx,top+H,2.5,{f:'#000'}) + T(cx+rx/2,top+H+ry+16,`${Rb} cm`,{fs:12})
   + L(cx-rx-12,wl,cx-rx-12,top+H,{w:1}) + T(cx-rx-32,(wl+top+H)/2,`${w0} cm`,{fs:12}) + sp);
  return {q:`밑면인 원의 반지름의 길이가 ${Rb} cm인 원기둥 모양의 그릇에 높이 ${w0} cm만큼 물이 들어 있다. 여기에 반지름의 길이가 ${s} cm인 구 ${n}개를 넣을 때, 물의 높이는 몇 cm 더 올라가는가? (단, 구는 모두 물에 잠기고 그릇의 높이는 충분히 높다.)`,fig,
   ans:`${fr(4*n*s*s*s,3*Rb*Rb)} cm`, wrong:[`${fr(4*s*s*s,3*Rb*Rb)} cm`,`${fr(n*s*s*s,Rb*Rb)} cm`,`${fr(4*n*s*s*s,3*Rb*Rb)*1+1} cm`,`${fr(4*n*s*s*s,3*Rb)} cm`,`${fr(4*n*s*s*s+3*Rb*Rb,3*Rb*Rb)} cm`,`${fr(4*n*s*s*s,Rb*Rb)} cm`,`${fr(8*n*s*s*s,3*Rb*Rb)} cm`],
   sol:[`구 ${n}개의 부피: 4/3 × π × ${s}³${n>1?` × ${n}`:''} = ${pi(4*n*s*s*s,3)}`,`올라간 높이를 h라 하면 π × ${Rb}² × h = ${pi(4*n*s*s*s,3)}`,`h = ${fr(4*n*s*s*s,3*Rb*Rb)} cm (처음 물의 높이 ${w0} cm는 필요 없다)`]};
 }});
add({id:'twoCyl',unit:7,title:'두 원기둥을 쌓은 입체도형의 겉넓이',sets:[[5,2,3,4],[6,3,2,5],[4,4,1,3],[6,2,3,3],[5,3,2,2]],
 make([R,H,r,h]){
  const cx=150, k=95/R, RX=R*k, RY=RX*0.28, HX=H*k*0.9, rx=r*k, ry=rx*0.28, hx=h*k*0.9, tb=200-HX, tt=tb-hx;
  const fig=svg(320,260, cyl(cx,tb,RX,RY,HX,{f:SH2,ft:'#e6e6e6'}) + cyl(cx,tt,rx,ry,hx,{f:'#f4f4f4',ft:'#e6e6e6'})
   + L(cx,tt,cx+rx,tt,{w:1}) + C(cx,tt,2,{f:'#000'}) + T(cx+rx/2,tt-ry-6,`${r} cm`,{fs:12}) + T(cx+rx+26,tt+hx/2+8,`${h} cm`,{fs:12})
   + L(cx,tb+HX,cx+RX,tb+HX,{d:1,w:1}) + T(cx+RX/2,tb+HX+RY+16,`${R} cm`,{fs:12}) + T(cx+RX+26,tb+HX/2+8,`${H} cm`,{fs:12}));
  const n=2*R*R+2*R*H+2*r*h;
  return {q:`다음 그림과 같이 밑면의 반지름의 길이가 ${R} cm, 높이가 ${H} cm인 원기둥 위에 밑면의 반지름의 길이가 ${r} cm, 높이가 ${h} cm인 원기둥을 중심이 일치하도록 쌓았다. 이 입체도형의 겉넓이는?`,fig,
   ans:`${pi(n)} cm²`, wrong:[`${pi(n+2*r*r)} cm²`,`${pi(n-2*r*r)} cm²`,`${pi(R*R+2*R*H+2*r*h)} cm²`,`${pi(2*R*R+R*H+r*h)} cm²`,`${pi(n+r*r)} cm²`],
   sol:[`위에서 내려다본 넓이(위쪽 면들의 합) = 큰 원 π × ${R}² , 바닥도 π × ${R}² → ${pi(2*R*R)}`,`큰 원기둥 옆넓이: 2π × ${R} × ${H} = ${pi(2*R*H)}`,
        `작은 원기둥 옆넓이: 2π × ${r} × ${h} = ${pi(2*r*h)}`,`겉넓이 = ${pi(n)} cm²`]};
 }});

/* ═════════ Ⅷ 자료의 정리와 해석 ═════════ */
add({id:'tornHist',unit:8,title:'찢어진 히스토그램에서 보이지 않는 도수',sets:[[0,5,[3,5,0,7,9],40,40],[10,10,[2,8,0,6,4],40,25],[5,10,[4,6,0,11,9],50,40],[0,10,[1,5,0,7,5],30,40],[20,5,[3,7,0,8,8],40,40]],
 make([st,w,f,N,pct]){                            // f에서 0인 자리가 찢어진 계급(3번째), pct = 위쪽 두 계급 비율
  const up=N*pct/100, miss=N-up-f[0]-f[1], data=f.slice(); data[2]=miss;
  if(up!==f[3]+f[4]) throw Error('bad set');
  const maxv=Math.max(...data)+2, x0=40, y0=190, bw=40, k=150/maxv;
  let b=L(x0,y0,x0+bw*5+20,y0)+L(x0,y0,x0,y0-160);
  for(let v=0;v<=maxv;v+=2){ b+=T(x0-10,y0-v*k+4,v,{fs:11}); b+=L(x0,y0-v*k,x0+bw*5,y0-v*k,{w:0.5,d:1}); }
  data.forEach((v,i)=>{ b+=`<rect x="${x0+bw*i}" y="${y0-v*k}" width="${bw}" height="${v*k}" fill="${SH}" stroke="#000" stroke-width="1.2"/>`; });
  for(let i=0;i<=5;i++) b+=T(x0+bw*i,y0+15,st+w*i,{fs:11});
  const tear=y0-(Math.max(f[0],f[1],f[3],f[4])+0.5)*k;
  let zig=`M ${x0-2} ${tear}`; for(let xx=x0;xx<=x0+bw*5+4;xx+=10) zig+=` L ${xx} ${tear-((xx/10)%2?7:0)}`;
  b+=P(zig+` L ${x0+bw*5+6} 10 L 0 10 L 0 ${tear} Z`,{f:'#fff',s:'none'}) + P(zig,{w:1});
  b+=T(x0-6,22,'(명)',{k:1,fs:11})+T(x0+bw*5+22,y0+15,'(회)',{k:1,fs:11});
  const fig=svg(290,215,b);
  return {q:`다음은 어느 반 학생들의 윗몸일으키기 기록을 나타낸 히스토그램인데 일부가 찢어져 보이지 않는다. 기록이 ${st+w*3}회 이상인 학생이 전체의 ${pct}%일 때, ${st+w*2}회 이상 ${st+w*3}회 미만인 학생 수는?`,fig,
   ans:`${miss}명`, wrong:[`${miss+1}명`,`${miss-1}명`,`${up}명`,`${N-up}명`,`${miss+2}명`,`${miss-2}명`],
   sol:[`${st+w*3}회 이상인 학생은 그래프에서 ${f[3]} + ${f[4]} = ${up}명`,`이 ${up}명이 전체의 ${pct}%이므로 전체 학생 수 = ${up} ÷ ${pct/100} = ${N}명`,`${st+w*2}회 이상 ${st+w*3}회 미만: ${N} − (${f[0]} + ${f[1]}) − ${up} = ${miss}명`]};
 }});
add({id:'ratioTable',unit:8,title:'도수의 비가 주어진 도수분포표',sets:[[40,[5,0,12,7,0],[3,1]],[30,[4,0,9,5,0],[2,1]],[50,[6,0,15,4,0],[4,1]],[40,[3,0,10,7,0],[3,2]]],
 make([N,f,[p,q]]){
  const rest=N-f.reduce((a,b)=>a+b,0), unit=rest/(p+q), A=p*unit, B=q*unit;
  if(rest%(p+q)) throw Error('bad');
  const cls=['50 이상 ~ 60 미만','60 ~ 70','70 ~ 80','80 ~ 90','90 ~ 100'];
  const tbl=[['수학 성적(점)','학생 수(명)']].concat(cls.map((c,i)=>[c, i===1?'A':i===4?'B':String(f[i])]),[['합계',String(N)]]);
  return {q:`다음은 어느 반 학생 ${N}명의 수학 성적을 조사하여 나타낸 도수분포표이다. A : B = ${p} : ${q}일 때, A − B의 값은?`,tbl,
   ans:`${A-B}`, wrong:[`${A}`,`${B}`,`${A+B}`,`${A-B+1}`,`${A-B+2}`],
   sol:[`A + B = ${N} − (${f[0]} + ${f[2]} + ${f[3]}) = ${rest}`,`A : B = ${p} : ${q} → A = ${rest} × ${p}/${p+q} = ${A}, B = ${B}`,`A − B = ${A-B}`]};
 }});

/* ── 공통: 5지선다로 만들기 ── */
function rng(seed){ let s=(Math.imul((seed>>>0)^0x9E3779B9,2654435761)>>>0)||1; const f=()=>{ s^=s<<13; s>>>=0; s^=s>>17; s^=s<<5; s>>>=0; return s/4294967296; }; for(let i=0;i<12;i++) f(); return f; }
function build(type, p, rand){
  const r=type.make(p);
  const pool=[]; const seen=new Set([r.ans]);
  for(const w of r.wrong){ const s=String(w).trim(); if(!seen.has(s)&&s!==''&&!/NaN|undefined|Infinity/.test(s)){seen.add(s);pool.push(s);} }
  if(pool.length<4) throw Error(type.id+': 선택지 부족 '+JSON.stringify(p));
  const num=s=>{s=String(s);let m=s.match(/(\d+)\/(\d+)/);if(m&&s.indexOf(m[0])<3)return m[1]/m[2];m=s.match(/-?\d+(\.\d+)?/);return m?parseFloat(m[0]):NaN};
  const sortable=!pool.concat(r.ans).some(s=>/방법|같다|°/.test(s)) && pool.concat(r.ans).every(s=>!isNaN(num(s))) && new Set(pool.concat(r.ans).map(num)).size===pool.length+1;
  let o;
  if(sortable){
    const av=num(r.ans);
    // 정답과 같은 꼴로 첫 수만 바꾼 후보를 더해 위·아래 오답을 넉넉히 만든다
    const m=r.ans.includes('/')?null:r.ans.match(/\d+/); if(m){ const n0=+m[0], d=Math.max(1,Math.round(n0*0.12)), at=r.ans.indexOf(m[0]);
      for(const k of [-3,-2,-1,1,2,3]){ const nv=n0+k*d; if(nv<=0) continue; const c=r.ans.slice(0,at)+nv+r.ans.slice(at+m[0].length);
        if(!seen.has(c)&&!isNaN(num(c))&&!pool.some(x=>num(x)===num(c))&&num(c)!==av){seen.add(c);pool.push(c);} } }
    const lo=pool.filter(s=>num(s)<av), hi=pool.filter(s=>num(s)>av);
    const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a};
    // 정답 위치를 ①~⑤ 중에서 고르게: 가능한 위치 중 무작위
    const ks=[0,1,2,3,4].filter(k=>lo.length>=k&&hi.length>=4-k);
    const k=ks[Math.floor(rand()*ks.length)];
    // 원래 오답(실수 유형)을 먼저 쓰고 모자라면 바꾼 수로 채움
    const orig=new Set(pool.slice(0,r.wrong.length)); const pri=a=>a.sort((x,y)=>(orig.has(y)?1:0)-(orig.has(x)?1:0));
    o=pri(sh(lo)).slice(0,k).concat(pri(sh(hi)).slice(0,4-k), [r.ans]).sort((a,b)=>num(a)-num(b));
  } else {
    o=[r.ans].concat(pool.slice(0,4)); for(let i=o.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[o[i],o[j]]=[o[j],o[i]];}
  }
  return {type:type.id, unit:type.unit, title:type.title, params:p, q:r.q, fig:r.fig||null, tbl:r.tbl||null, o, a:o.indexOf(r.ans), ans:r.ans, sol:r.sol};
}
/* 유형 하나에서 서로 다른 수치로 n문제 */
function variants(type, n, seed){
  const rand=rng(seed), idx=type.sets.map((_,i)=>i);
  for(let i=idx.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
  return idx.slice(0,n).map(i=>build(type,type.sets[i],rand));
}
root.MEX={TYPES,build,variants,rng};
})(typeof window!=='undefined'?window:globalThis);
