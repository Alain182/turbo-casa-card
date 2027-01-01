class TurboCasaCard extends HTMLElement{
 setConfig(c){this.config=c||{};this.slide=0;this.attachShadow({mode:'open'});
  this.shadowRoot.innerHTML=`<style>
  :host{display:block}ha-card{border-radius:40px;overflow:hidden;position:relative;min-height:340px;color:#fff;cursor:pointer;background:radial-gradient(circle at 50% 30%,rgba(0,191,255,.18),transparent 55%),radial-gradient(circle at 85% 15%,rgba(255,215,0,.14),transparent 40%),linear-gradient(160deg,rgba(45,55,65,.92),rgba(8,12,16,.97));border:1px solid rgba(0,255,255,.5);box-shadow:0 0 22px rgba(0,255,255,.22),inset 0 0 35px rgba(0,255,255,.06);font-family:inherit}
  .scene{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:54px 22px 96px;box-sizing:border-box;animation:fade .7s ease}
  @keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  @keyframes pulse{50%{transform:scale(1.06);filter:drop-shadow(0 0 18px currentColor)}}
  @keyframes onde{25%{transform:translateY(-4px) rotate(-1.5deg)}75%{transform:translateY(-2px) rotate(1.5deg)}}
  @keyframes glow{50%{filter:drop-shadow(0 0 18px rgba(255,215,0,.95))}}
  .big{font-size:54px;font-weight:900;line-height:1;text-shadow:0 0 18px rgba(255,255,255,.25)}
  .sub{margin-top:8px;opacity:.78;text-transform:uppercase;letter-spacing:1.4px;font-size:11px;font-weight:800}
  .top{position:absolute;top:16px;left:16px;right:16px;display:flex;justify-content:space-between;align-items:flex-start;z-index:2}
  .pill{background:rgba(0,0,0,.48);border:1px solid rgba(0,191,255,.35);padding:6px 11px;border-radius:14px;font-size:13px;font-weight:900;backdrop-filter:blur(8px)}
  .weather{position:absolute;right:18%;top:18px}.weather ha-icon{width:48px;height:48px;color:#fff;filter:drop-shadow(0 0 8px #fff)}
  .bar{position:absolute;left:12px;right:12px;bottom:12px;display:flex;gap:6px;flex-wrap:wrap;justify-content:center;z-index:2}
  .bar .pill{font-size:10px;padding:5px 7px;border-color:rgba(0,255,127,.35)}
  .house{font-size:118px;line-height:1;color:#00ff7f;text-shadow:0 0 28px #00ff7f;animation:pulse 3s infinite}
  </style><ha-card><div class="top"></div><div class="scene"></div><div class="bar"></div></ha-card>`;
  this.shadowRoot.querySelector('ha-card').onclick=()=>{this.slide=(this.slide+1)%6;this.render()};
  clearInterval(this.timer);this.timer=setInterval(()=>{this.slide=(this.slide+1)%6;this.render()},4000);}
 set hass(h){this._hass=h;this.render()}
 val(id){const s=this._hass&&this._hass.states[id];return s&&!['unavailable','unknown'].includes(s.state)?s.state:null}
 num(id){const v=parseFloat(this.val(id));return isNaN(v)?null:v}
 render(){if(!this._hass||!this.shadowRoot)return;const now=new Date();
  const temp=this.num('sensor.temperatura_media_casa_principale'),hum=this.num('sensor.media_umidita_casa'),pw=this.num('sensor.centrale_casa_potenza_di_fase_a');
  const sol=this.num('sensor.solax_srup56dfjr_inv_ac_power'),daily=this.num('sensor.solax_srup56dfjr_on_grid_daily_yield'),batt=this.num('sensor.solax_srup56dfjr_batterie');
  const heating=this.val('binary_sensor.tendenza_ambiente_temperatura')==='on';
  const cruise=Math.max(0,Math.ceil((new Date('2027-09-12T18:00:00')-now)/864e5));
  const birth=new Date('2026-10-02T05:55:00'),days=Math.max(0,Math.floor((now-birth)/864e5));
  let months=(now.getFullYear()-birth.getFullYear())*12+now.getMonth()-birth.getMonth()-(now.getDate()<birth.getDate()?1:0);months=Math.max(0,months);
  const mesiversario=now.getDate()===birth.getDate()&&days>0&&months<=12;
  const pattMap={0:['🍎','Organico','#c47b42'],3:['🍎','Organico','#c47b42'],2:['♻️','Plastica','#FFD700'],4:['🗑️','Secco','#aaa']};
  const patt=pattMap[now.getDay()],showPatt=now.getHours()>=20&&now.getHours()<23&&patt;
  const splits=[['Cucina','climate.samsung_airconditioner_artik051_prac_20k'],['Camera principale','climate.samsung_airconditioner_artik051_prac_20k_4'],['Bagno','climate.samsung_airconditioner_artik051_prac_20k_2'],['Camera Eden','climate.samsung_airconditioner_artik051_prac_20k_3'],['Camera Est','climate.samsung_airconditioner_tp1x_da_ac_rac_01001_0000'],['Bagno Est','climate.samsung_airconditioner_tp1x_da_ac_rac_01001_0000_2']];
  const on=splits.filter(([,e])=>!['off',null].includes(this.val(e)));
  const w=this.val('weather.forecast_home'),wi={sunny:'☀️',clear_night:'🌙',partlycloudy:'⛅',cloudy:'☁️',rainy:'🌧️',pouring:'🌧️',snowy:'❄️',lightning:'⛈️',fog:'🌫️'}[w]||'';
  const msg=this.val('input_text.turbo_messaggio');const slides=[
   showPatt?`<div style="font-size:92px;color:${patt[2]};animation:pulse 1s infinite">${patt[0]}</div><div class="big">${patt[1]}</div><div class="sub">Pattumiera stasera</div>`:`<ha-icon icon="mdi:home-heart" style="width:55%;height:55%;color:#00ff7f;filter:drop-shadow(0 0 15px #00ff7f)"></ha-icon><div class="sub">Casa di Alain, Giulia e Eden</div>`,
   `<div style="font-size:84px;color:${heating?'#ff4500':'#00bfff'};text-shadow:0 0 25px ${heating?'#ff4500':'#00bfff'}">${heating?'🔥':'❄️'}</div><div class="big">${temp===null?'--':temp.toFixed(1)+'°'}</div><div class="sub">${heating?'Casa in riscaldamento ▲':'Casa in raffreddamento ▼'}</div>`,
   `<div style="font-size:72px">☀️</div><div class="big">${sol===null?'--':(sol/1000).toFixed(1)+' kW'}</div><div class="sub">Solare ora${daily===null?'':' · oggi '+daily.toFixed(1)+' kWh'}${batt===null?'':' · batteria '+batt.toFixed(0)+'%'}</div><div class="sub">Consumo ${pw===null?'--':(pw/1000).toFixed(1)+' kW'} · Clima accesi ${on.length}/6${on.length?'<br>'+on.map(([n])=>n).join(' · '):''}</div>`,
   `<div style="animation:onde 4s infinite"><svg viewBox="0 0 160 50" style="width:150px;fill:#FFD700;animation:glow 3s infinite"><path d="M10,38 L135,38 C148,38 154,34 158,26 L146,26 L142,20 L115,20 L111,14 L80,14 L76,9 L35,9 L32,14 L15,14 L12,20 L10,26 Z"/><path d="M88,4 L96,4 L93,9 L85,9 Z M102,5 L108,5 L106,9 L100,9 Z"/><rect x="22" y="16" width="115" height="1.5" fill="#141414"/><rect x="18" y="22" width="124" height="2" fill="#141414"/><rect x="14" y="29" width="130" height="2" fill="#141414"/><path d="M0,39 Q40,36 80,39 T160,39 L160,44 L0,44 Z" fill="rgba(255,215,0,.3)"/></svg></div><div class="big">${cruise}</div><div class="sub">Giorni al varo</div>`,
   `<svg viewBox="0 0 100 100" style="width:82px;height:82px;filter:drop-shadow(0 0 12px rgba(255,105,180,.8))"><path d="M30,20 C35,28 65,28 70,20 L85,32 L75,42 L70,36 L70,75 L55,75 L55,62 L45,62 L45,75 L30,75 L30,36 L25,42 L15,32 Z" fill="none" stroke="#FF69B4" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M43,26 C40,22 47,20 50,25 C53,20 60,22 57,26 C54,28 50,26 50,26 C50,26 46,28 43,26 Z" fill="#FF1493"/><path d="M50,48 C50,48 40,40 40,46 C40,51 50,57 50,57 C50,57 60,51 60,46 C60,40 50,48 50,48 Z" fill="#FF1493"/></svg>${mesiversario?'<div style="color:#FFD700;font-weight:900">✨ MESIVERSARIO ✨</div>':''}<div class="big">${months} ${months===1?'mese':'mesi'}</div><div class="sub">${days} giorni di Eden ❤️</div>`];
  if(msg)slides.push(`<div style='font-size:72px'>💬</div><div style='font-size:28px;font-weight:900;line-height:1.25'>${msg}</div><div class='sub'>Turbo / Lyra</div>`);this.slide%=slides.length;this.shadowRoot.querySelector('.scene').innerHTML=slides[this.slide];
  this.shadowRoot.querySelector('.top').innerHTML=`<span class="pill">💧 ${hum===null?'--':hum.toFixed(2)+'%'}</span><span class="weather">${wi?`<ha-icon icon="${wi}"></ha-icon>`:``}</span>`;
  const energy=[sol===null||sol<=0?'':`☀️ ${(sol/1000).toFixed(1)}kW`,daily===null?'':`📈 ${daily.toFixed(1)}kWh`,batt===null?'':`🔋 ${batt.toFixed(0)}%`].filter(Boolean).join(' ');
  this.shadowRoot.querySelector('.bar').innerHTML=`<span class="pill">⚡ ${pw===null?'--':(pw/1000).toFixed(1)+'kW'} ${'⚡'.repeat(on.length)}</span>${energy?`<span class="pill">${energy}</span>`:''}<span class="pill">🐈‍⬛ Sushi</span>`;
 }
 getCardSize(){return 3}
}
customElements.define('turbo-casa-card',TurboCasaCard);
window.customCards=window.customCards||[];window.customCards.push({type:'turbo-casa-card',name:'Turbo Casa Card',description:'Card personale Alain, aggiornata da Turbo'});
