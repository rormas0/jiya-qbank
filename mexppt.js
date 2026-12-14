/* 수학 기출 유형 → 시험지 PPT(A4 세로, 2단) + 정답·해설.  PptxGenJS(pptxgen.bundle.js)와 mex.js가 먼저 로드되어야 한다. */
(function(){
'use strict';
const KF='맑은 고딕', PAGE_W=8.27, PAGE_H=11.69, M=0.45, GAP=0.3, COL_W=(PAGE_W-2*M-GAP)/2, BOTTOM=PAGE_H-0.55;
const CIR=['①','②','③','④','⑤'];

/* SVG → PNG(고해상도) */
function svgToPng(svg, scale=3){
  return new Promise((res,rej)=>{
    const m=svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), w=+m[1], h=+m[2];
    const img=new Image();
    img.onload=()=>{ const c=document.createElement('canvas'); c.width=w*scale; c.height=h*scale; const g=c.getContext('2d');
      g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); g.drawImage(img,0,0,c.width,c.height);
      res({data:c.toDataURL('image/png').replace(/^data:/,''), w, h}); };
    img.onerror=rej;
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  });
}
/* 글자 폭 추정(인치) */
function textW(s,pt){ let u=0; for(const ch of s) u += /[ㄱ-힣①-⑤°π²³×÷−]/.test(ch) ? 1 : (/[A-Z]/.test(ch)?0.68:0.55); return u*pt/72; }
function lineCount(s,pt,w){ let n=0; for(const para of String(s).split('\n')) n+=Math.max(1,Math.ceil(textW(para,pt)*1.06/(w-0.12))); return n; }
const LH=pt=>pt*1.42/72;

async function build(items, opt){
  const pptx=new PptxGenJS();
  pptx.defineLayout({name:'A4P', width:PAGE_W, height:PAGE_H}); pptx.layout='A4P';
  pptx.title=opt.title; pptx.author='나의 문제은행';
  // 그림 미리 변환
  for(const it of items) if(it.fig && !it.png) it.png=await svgToPng(it.fig);
  let page=0, slide, col, y;
  const top0=()=> page===1 ? 2.05 : 0.6;
  const newPage=()=>{
    slide=pptx.addSlide(); page++; col=0; y=top0();
    if(page===1) header();
    slide.addShape(pptx.ShapeType.line,{x:M+COL_W+GAP/2,y:top0()-0.05,w:0,h:BOTTOM-top0()+0.05,line:{color:'000000',width:0.75}});
    slide.addText(`${opt.footer} - ${page}쪽`,{x:0,y:PAGE_H-0.42,w:PAGE_W,h:0.25,align:'center',fontFace:KF,fontSize:9,color:'333333',isTextBox:true});
  };
  const header=()=>{
    slide.addShape(pptx.ShapeType.rect,{x:M,y:0.4,w:PAGE_W-2*M,h:1.05,line:{color:'000000',width:1.25}});
    slide.addText([{text:opt.title,options:{bold:true,fontSize:17,breakLine:true}},{text:opt.sub,options:{fontSize:11}}],
      {x:M+0.1,y:0.45,w:4.9,h:0.95,fontFace:KF,valign:'middle',isTextBox:true});
    const cells=[['학년','반','번호','이름'],['1','','','']];
    slide.addTable(cells.map((r,i)=>r.map(c=>({text:c,options:{align:'center',fontFace:KF,fontSize:10,bold:i===0}}))),
      {x:5.15,y:0.52,w:2.6,colW:[0.5,0.5,0.6,1.0],rowH:[0.3,0.5],border:{type:'solid',pt:0.75,color:'000000'}});
    slide.addText(opt.note,{x:M,y:1.55,w:PAGE_W-2*M,h:0.32,align:'center',fontFace:KF,fontSize:10,bold:true,fill:{color:'EFEFEF'},line:{color:'000000',width:0.75},isTextBox:true});
  };
  const colX=()=>M+col*(COL_W+GAP);
  const place=h=>{ if(!slide) newPage(); if(y+h>BOTTOM){ if(col===0){col=1;y=top0();} else newPage(); } };

  /* ── 문제 ── */
  let num=0;
  for(const it of items){
    num++; it.no=num;
    const qtxt=`${num}. ${it.q.replace(/(\d) (cm|m|°)/g,'$1\u00A0$2')}${it.pt?` [${it.pt}점]`:''}`;
    const qh=lineCount(qtxt,10.5,COL_W)*LH(10.5)+0.06;
    let fh=0, fw=0;
    if(it.png){ const maxH=it.png.h>it.png.w*0.8?2.3:2.05; fw=Math.min(COL_W*0.9, it.png.w/it.png.h*maxH); fh=fw*it.png.h/it.png.w; }
    const tcol=it.tbl? (it.tbl[0].length===2?[1.75,1.05]:it.tbl[0].map((_,i)=>i===0?0.75:Math.min(0.5,(COL_W*0.95-0.75)/(it.tbl[0].length-1)))) : null;
    const th=it.tbl? it.tbl.length*0.285+0.1 : 0;
    const maxO=Math.max(...it.o.map(o=>textW('① '+o,10.5)));
    const per= maxO<=COL_W/3-0.08 ? 3 : maxO<=COL_W/2-0.08 ? 2 : 1;
    const oh=Math.ceil(5/per)*0.25;
    const total=qh+(fh?fh+0.1:0)+(th?th+0.05:0)+oh+0.1;
    const gl=it.groupTitle?lineCount(it.groupTitle,10,COL_W):0, gh=gl?gl*LH(10)+0.1:0; place(total+gh);
    if(gh){ slide.addText(it.groupTitle,{x:colX(),y,w:COL_W,h:gh-0.06,fontFace:KF,fontSize:10,bold:true,color:'000000',fill:{color:'E8E8E8'},isTextBox:true}); y+=gh; }
    const x=colX();
    slide.addText(qtxt,{x,y,w:COL_W,h:qh,fontFace:KF,fontSize:10.5,valign:'top',margin:[2,4,2,2],isTextBox:true,paraSpaceAfter:0});
    y+=qh;
    if(it.png){ slide.addImage({data:it.png.data,x:x+(COL_W-fw)/2,y:y+0.05,w:fw,h:fh,altText:'문제 그림'}); y+=fh+0.1; }
    if(it.tbl){ const tw=tcol.reduce((a,b)=>a+b,0);
      slide.addTable(it.tbl.map((r,i)=>r.map(c=>({text:String(c),options:{align:'center',valign:'middle',fontFace:KF,fontSize:9.5,bold:i===0,fill:i===0?{color:'EFEFEF'}:undefined}}))),
        {x:x+(COL_W-tw)/2,y:y+0.02,w:tw,colW:tcol,rowH:0.25,margin:0.02,border:{type:'solid',pt:0.5,color:'000000'}}); y+=th+0.05; }
    const cw=COL_W/per;
    it.o.forEach((o,k)=>{ const r=Math.floor(k/per), c=k%per;
      slide.addText(`${CIR[k]} ${o}`,{x:x+c*cw,y:y+r*0.25,w:cw,h:0.25,fontFace:KF,fontSize:10.5,margin:[0,4,0,4],valign:'middle',isTextBox:true}); });
    y+=oh+0.32;
  }
  /* ── 정답표 ── */
  if(opt.key){
    newPageKey();
    function newPageKey(){ slide=pptx.addSlide(); page++; col=0; y=0.5;
      slide.addText('정답 및 해설',{x:M,y:0.35,w:PAGE_W-2*M,h:0.45,fontFace:KF,fontSize:18,bold:true,align:'center',isTextBox:true});
      slide.addText(`${opt.footer} - ${page}쪽`,{x:0,y:PAGE_H-0.42,w:PAGE_W,h:0.25,align:'center',fontFace:KF,fontSize:9,color:'333333',isTextBox:true}); y=0.95; }
    const perRow=10, rows=[];
    for(let i=0;i<items.length;i+=perRow){ const sl=items.slice(i,i+perRow);
      rows.push(sl.map(it=>({text:String(it.no),options:{bold:true,fill:{color:'EFEFEF'}}})).concat(Array(perRow-sl.length).fill({text:''})));
      rows.push(sl.map(it=>({text:CIR[it.a],options:{}})).concat(Array(perRow-sl.length).fill({text:''}))); }
    const tH=rows.length*0.27;
    slide.addTable(rows.map(r=>r.map(c=>({text:c.text,options:Object.assign({align:'center',fontFace:KF,fontSize:10.5},c.options||{})}))),{x:M,y,w:PAGE_W-2*M,rowH:0.27,border:{type:'solid',pt:0.5,color:'000000'}});
    y+=tH+0.3;
    const t0=y; slide.addShape(pptx.ShapeType.line,{x:M+COL_W+GAP/2,y:t0-0.05,w:0,h:BOTTOM-t0+0.05,line:{color:'999999',width:0.5}});
    let firstTop=t0;
    const placeK=h=>{ if(y+h>BOTTOM){ if(col===0){col=1;y=firstTop;} else { newPageKey(); firstTop=y; slide.addShape(pptx.ShapeType.line,{x:M+COL_W+GAP/2,y:y-0.05,w:0,h:BOTTOM-y+0.05,line:{color:'999999',width:0.5}}); col=0; } } };
    for(const it of items){
      const head=`${it.no}번  정답 ${CIR[it.a]} ${it.ans}`;
      const lines=it.sol.map(s=>'· '+s);
      const hh=LH(10)+0.05, bh=lines.reduce((a,s)=>a+lineCount(s,9.5,COL_W)*LH(9.5),0)+0.05;
      placeK(hh+bh+0.2);
      const x=M+col*(COL_W+GAP);
      slide.addText(head,{x,y,w:COL_W,h:hh,fontFace:KF,fontSize:10,bold:true,margin:[0,4,0,2],isTextBox:true}); y+=hh;
      slide.addText(lines.map((s,i)=>({text:s,options:{breakLine:i<lines.length-1}})),{x,y,w:COL_W,h:bh,fontFace:KF,fontSize:9.5,valign:'top',margin:[0,4,0,6],isTextBox:true,color:'222222'});
      y+=bh+0.2;
    }
  }
  return pptx;
}

/* 문제 고르기 */
function pick(mode, typeIds, seed){
  const M_=window.MEX, rand=M_.rng(seed), types=M_.TYPES.filter(t=>typeIds.includes(t.id));
  const order=t=>[t.unit, M_.TYPES.indexOf(t)];
  types.sort((a,b)=>order(a)[0]-order(b)[0]||order(a)[1]-order(b)[1]);
  let items=[];
  if(mode==='drill'){
    types.forEach(t=>{ const v=M_.variants(t,Math.min(3,t.sets.length),Math.floor(rand()*1e9)); v[0].groupTitle=`[유형] ${t.title}`; items=items.concat(v); });
  } else {
    const want=25;
    // 두 번째 바퀴는 무작위로 고르기
    const base=types.map(t=>({t,n:1})); let extra=want-types.length;
    while(extra>0){ const c=base[Math.floor(rand()*base.length)]; if(c.n<c.t.sets.length){c.n++; extra--;} if(base.every(b=>b.n>=b.t.sets.length)) break; }
    base.forEach(({t,n})=>{ items=items.concat(M_.variants(t,n,Math.floor(rand()*1e9))); });
    if(types.length>want) items=items.slice(0,want);
    // 배점: 합 100이 되도록
    const n=items.length, basePt=Math.floor(100/n); let rem=100-basePt*n;
    items.forEach((it,i)=>{ it.pt=basePt+(i>=n-rem?1:0); });
  }
  return items;
}
/* 폴더 항목 없는 .pptx로 저장 (클라우드에서 열기 오류 방지) */
async function save(pptx, fileName){
  const ab=await pptx.write({outputType:'arraybuffer'}), z=await JSZip.loadAsync(ab), out=new JSZip();
  for(const name of Object.keys(z.files)){ const f=z.files[name]; if(!f.dir) out.file(name, await f.async('uint8array'), {createFolders:false}); }
  const blob=await out.generateAsync({type:'blob',compression:'DEFLATE',mimeType:'application/vnd.openxmlformats-officedocument.presentationml.presentation'});
  const url=URL.createObjectURL(blob), a=document.createElement('a'); a.href=url; a.download=fileName; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),15000);
  return blob;
}
window.MEXPPT={build,pick,svgToPng,save};
})();
