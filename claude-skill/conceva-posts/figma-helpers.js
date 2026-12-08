// Paste at the top of a use_figma call, after setting the page.
await figma.loadFontAsync({family:"DM Sans",style:"Regular"}); await figma.loadFontAsync({family:"Lexend Tera",style:"Regular"});
const styles=await figma.getLocalTextStylesAsync(); const S=n=>styles.find(s=>s.name===n).id;
const V=id=>figma.variables.getVariableByIdAsync(id);
const paint=async(id,op)=>{const p=figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',await V(id)); if(op!==undefined)p.opacity=op; return p;};
const fillV=async(n,id,op)=>{n.fills=[await paint(id,op)];};
const NIGHT="VariableID:7:9",CARD="VariableID:7:10",RAISED="VariableID:7:11",LIGHT="VariableID:7:12",SILVER="VariableID:7:13",STEEL="VariableID:7:14",SAGE="VariableID:7:15",INK="VariableID:7:20",HAIR="VariableID:7:26";
const T=async(parent,chars,style,cv,w,x,y)=>{const t=figma.createText();parent.appendChild(t);await t.setTextStyleIdAsync(S(style));t.characters=chars;await fillV(t,cv);if(w){t.resize(w,t.height);t.textAutoResize='HEIGHT';} if(x!==undefined){t.x=x;t.y=y;} return t;};
const AL=(dir,props)=>{const f=figma.createAutoLayout(dir,props);f.fills=[];return f;};
const comp=async id=>figma.getNodeByIdAsync(id);
const variant=async(setId,name)=>(await comp(setId)).children.find(c=>c.name===name).createInstance();
const setText=(inst,prefix,val)=>{const k=Object.keys(inst.componentProperties).find(k=>k.startsWith(prefix)); inst.setProperties({[k]:val});};
// image by component id, resized and cropped to w x h
const img=async(p,id,x,y,w,h,r=4)=>{const i=(await comp(id)).createInstance(); p.appendChild(i); i.resize(w,h); i.x=x; i.y=y; i.cornerRadius=r; i.clipsContent=true; return i;};
const chip=async(p,text,x,y,sc=1.3)=>{const i=(await comp("11:39")).createInstance(); p.appendChild(i); setText(i,"Text",text); i.rescale(sc); i.x=x; i.y=y; return i;};
const cursor=async(p,type,x,y,sc=2)=>{const i=await variant("19:110",`Type=${type}`); p.appendChild(i); i.rescale(sc); i.x=x; i.y=y; return i;};
const signoff=async p=>{const i=(await comp("14:17")).createInstance(); p.appendChild(i); i.x=72; i.y=p.height-112; return i;};
const post=async(parent,name,h=1350)=>{const f=figma.createFrame(); parent.appendChild(f); f.name=name; f.resize(1080,h); await fillV(f,NIGHT); f.clipsContent=true; return f;};
const head=async(p,label,line,body,x=72,y=72,w=936)=>{const g=AL('VERTICAL',{name:"Words",itemSpacing:28}); p.appendChild(g); g.x=x; g.y=y; if(label) await T(g,label,"Post/Label",STEEL); await T(g,line,"Post/Headline",LIGHT,w); if(body) await T(g,body,"Post/Body",SILVER,Math.min(w,760)); return g;};
const partBox=async(p,part,type,x,y,w,h)=>{const pb=(await comp("19:115")).createInstance(); p.appendChild(pb); pb.resize(w,h); pb.x=x; pb.y=y; setText(pb,"Part",part); setText(pb,"Type",type); return pb;};
// before/after with the split at 0..1 (model on the left)
const compare=async(p,modelId,renderId,x,y,w,h,split,ml="MODEL",rl="RENDER")=>{const g=figma.createFrame(); p.appendChild(g); g.name="Compare"; g.resize(w,h); g.x=x; g.y=y; g.cornerRadius=4; g.clipsContent=true; g.fills=[];
 await img(g,renderId,0,0,w,h,0); const m=figma.createFrame(); g.appendChild(m); m.name="Model side"; m.resize(Math.max(1,w*split),h); m.clipsContent=true; m.fills=[]; await img(m,modelId,0,0,w,h,0);
 const L=figma.createRectangle(); g.appendChild(L); L.name="Line"; L.resize(3,h); L.x=w*split-1.5; await fillV(L,LIGHT);
 const hd=figma.createAutoLayout('HORIZONTAL',{name:"Handle"}); g.appendChild(hd); hd.resize(64,64); hd.primaryAxisSizingMode='FIXED'; hd.counterAxisSizingMode='FIXED'; hd.primaryAxisAlignItems='CENTER'; hd.counterAxisAlignItems='CENTER'; hd.cornerRadius=32; await fillV(hd,LIGHT); await T(hd,"‹ ›","Post/Small",INK); hd.x=w*split-32; hd.y=h/2-32;
 await chip(g,ml,24,24); const c2=await chip(g,rl,0,24); c2.x=w-24-c2.width; return g;};
