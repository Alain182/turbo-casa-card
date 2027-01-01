class TurboTermicaCardV4 extends HTMLElement{
 setConfig(c){this.config=c||{}}
 set hass(h){this._h=h;this.render()}
 render(){if(!this._h)return;
 const areas=[
  ['CUCINA','climate.samsung_airconditioner_artik051_prac_20k',42,12,12,38],
  ['CAMERA ALAIN/GIULIA','climate.samsung_airconditioner_artik051_prac_20k_4',56,10,13,28],
  ['BAGNO','climate.samsung_airconditioner_artik051_prac_20k_2',59,52,7,14],
  ['CAMERA EDEN','climate.samsung_airconditioner_artik051_prac_20k_3',56,66,11,28],
  ['CAMERA EST','climate.samsung_airconditioner_tp1x_da_ac_rac_01001_0000',42,55,12,38],
  ['BAGNO EST','climate.samsung_airconditioner_tp1x_da_ac_rac_01001_0000_2',46,55,8,13]];
 const col=t=>t<18?'rgba(0,120,255,.55)':t<20?'rgba(0,200,255,.5)':t<22?'rgba(0,255,170,.45)':t<24?'rgba(255,200,0,.5)':'rgba(255,80,0,.6)';
 let html='<ha-card style="overflow:hidden;border-radius:18px;border:2px solid #00e5ff;background:#000"><div style="position:relative;width:100%">';
 html+='<img src="/api/image/serve/e2e16520673c3261d6ddd92bd8f52377/512x512" style="width:100%;display:block">';
 areas.forEach(a=>{const s=this._h.states[a[1]];const t=s?s.attributes.current_temperature:null;const on=s&&s.state!=='off';
  html+=`<div title="${a[0]}" style="position:absolute;left:${a[2]}%;top:${a[3]}%;width:${a[4]}%;height:${a[5]}%;background:${t==null?'rgba(128,128,128,.4)':col(t)};border:2px solid ${on?'#ff6600':'#00e5ff'};border-radius:12px;box-shadow:inset 0 0 30px rgba(255,255,255,.25),0 0 18px rgba(0,229,255,.35);color:#fff;font:700 10px sans-serif;text-shadow:0 1px 3px #000;backdrop-filter:blur(1px);text-align:center;display:flex;align-items:center;justify-content:center;cursor:pointer" onclick="this.getRootNode().host.more('${a[1]}')" style="display:flex;align-items:center;justify-content:center"><span style="font-size:clamp(14px,3vw,24px)">${t==null?'?':t+'°'}</span></div>`});
 html+='<div style="position:absolute;left:2%;top:8%;width:24%;background:rgba(0,0,0,.75);border:1px solid #00e5ff;border-radius:12px;color:#fff;padding:8px;font:clamp(10px,2.2vw,15px)/1.5 sans-serif">'+areas.map(a=>{const st=this._h.states[a[1]];return a[0]+': <b>'+(st?st.attributes.current_temperature+'°':'?')+'</b> '+(st?st.state:'')}).join('<br>')+'</div>';html+='</div></ha-card>';this.innerHTML=html}
 more(e){this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:e},bubbles:true,composed:true}))}
 getCardSize(){return 6}}
customElements.define('turbo-termica-card-v4',TurboTermicaCardV4);
