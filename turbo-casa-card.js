class TurboCasaCard extends HTMLElement{
 setConfig(c){this.config=c||{};this.slide=0;this.attachShadow({mode:'open'});this.shadowRoot.innerHTML=`<style>:host{display:block}ha-card{border-radius:40px;overflow:hidden;background:radial-gradient(circle,rgba(60,60,60,.4),rgba(15,15,15,.88));border:1px solid rgba(0,255,255,.55);box-shadow:0 0 18px rgba(0,255,255,.25);color:white;aspect-ratio:1;position:relative;font-family:inherit;cursor:pointer}.c{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;box-sizing:border-box}.big{font-size:52px;font-weight:900}.sub{opacity:.75;text-transform:uppercase;letter-spacing:1px;font-size:11px;font-weight:800}.bar{position:absolute;left:12px;right:12px;bottom:12px;display:flex;justify-content:space-between;gap:6px;font-size:11px;font-weight:800;flex-wrap:wrap}.pill{background:rgba(0,0,0,.45);padding:6px 10px;border-radius:12px}.dots{position:absolute;top:16px;left:0;right:0;text-align:center;letter-spacing:6px}</style><ha-card><div class="dots"></div><div class="c"></div><div class="bar"></div></ha-card>`;
  this.shadowRoot.querySelector('ha-card').onclick=()=>{this.slide=(this.slide+1)%4;this.render()};setInterval(()=>{this.slide=(this.slide+1)%4;this.render()},4000);}
 set hass(h){this._hass=h;this.render()}
 val(id){const s=this._hass?.states[id];return s&&!['unavailable','unknown'].includes(s.state)?s.state:null}
 num(id){const v=parseFloat(this.val(id));return isNaN(v)?null:v}
 render(){if(!this._hass||!this.shadowRoot)return;const now=new Date();
  const temp=this.num('sensor.temperatura_media_casa_principale'),hum=this.num('sensor.media_umidita_casa'),pw=this.num('sensor.centrale_casa_potenza_di_fase_a'),sol=this.num('sensor.solax_srup56dfjr_inv_ac_power'),daily=this.num('sensor.solax_srup56dfjr_on_grid_daily_yield'),batt=this.num('sensor.solax_srup56dfjr_batterie');
  const heating=this.val('binary_sensor.tendenza_ambiente_temperatura')==='on';
  const cruise=Math.max(0,Math.ceil((new Date('2027-09-12T18:00:00')-now)/864e5));
  const birth=new Date('2026-10-02T05:55:00'),days=Math.max(0,Math.floor((now-birth)/864e5));
  let months=(now.getFullYear()-birth.getFullYear())*12+now.getMonth()-birth.getMonth()-(now.getDate()<birth.getDate()?1:0);months=Math.max(0,months);
  const patt={0:'🍎 Organico',3:'🍎 Organico',2:'♻️ Plastica',4:'🗑️ Secco'}[now.getDay()];
  const showPatt=now.getHours()>=20&&now.getHours()<23&&patt;
  const slides=[
   showPatt?`<div class="big">${patt}</div><div class="sub">Pattumiera stasera</div>`:`<div style="font-size:90px;color:#00ff7f;text-shadow:0 0 25px #00ff7f">⌂♥</div><div class="sub">Casa di Alain, Giulia e Eden</div>`,
   `<div style="font-size:80px">${heating?'🔥':'❄️'}</div><div class="big">${temp===null?'--':temp.toFixed(1)+'°'}</div><div class="sub">${heating?'Temperatura in salita':'Temperatura in discesa'}</div>`,
   `<svg viewBox="0 0 160 50" style="width:150px;fill:#FFD700;filter:drop-shadow(0 0 8px rgba(255,215,0,.8))"><path d="M10,38 L135,38 C148,38 154,34 158,26 L146,26 L142,20 L115,20 L111,14 L80,14 L76,9 L35,9 L32,14 L15,14 L12,20 L10,26 Z"/><path d="M88,4 L96,4 L93,9 L85,9 Z M102,5 L108,5 L106,9 L100,9 Z"/><rect x="22" y="16" width="115" height="1.5" fill="#141414"/><rect x="18" y="22" width="124" height="2" fill="#141414"/><rect x="14" y="29" width="130" height="2" fill="#141414"/><path d="M0,39 Q40,36 80,39 T160,39 L160,44 L0,44 Z" fill="rgba(255,215,0,.3)"/></svg><div class="big">${cruise}</div><div class="sub">Giorni al varo</div>`,
   `<svg viewBox="0 0 100 100" style="width:76px;height:76px;filter:drop-shadow(0 0 10px rgba(255,105,180,.7))"><path d="M30,20 C35,28 65,28 70,20 L85,32 L75,42 L70,36 L70,75 L55,75 L55,62 L45,62 L45,75 L30,75 L30,36 L25,42 L15,32 Z" fill="none" stroke="#FF69B4" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M50,48 C50,48 40,40 40,46 C40,51 50,57 50,57 C50,57 60,51 60,46 C60,40 50,48 50,48 Z" fill="#FF1493"/></svg><div class="big">${months} ${months===1?'mese':'mesi'}</div><div class="sub">${days} giorni di Eden ❤️</div>`];
  this.shadowRoot.querySelector('.c').innerHTML=slides[this.slide];
  const w=this.val('weather.forecast_home');const wi={sunny:'☀️',partlycloudy:'⛅',cloudy:'☁️',rainy:'🌧️',snowy:'❄️',clear_night:'🌙'}[w]||'';this.shadowRoot.querySelector('.dots').innerHTML=`<span style='float:right;font-size:34px;filter:drop-shadow(0 0 8px white)'>${wi}</span>`;
  const energy=[sol===null?'':`☀️ ${(sol/1000).toFixed(1)}kW`,daily===null?'':`📈 ${daily.toFixed(1)}kWh`,batt===null?'':`🔋 ${batt.toFixed(0)}%`].filter(Boolean).join(' ');
  const splits=['climate.samsung_airconditioner_artik051_prac_20k','climate.samsung_airconditioner_artik051_prac_20k_4','climate.samsung_airconditioner_artik051_prac_20k_2','climate.samsung_airconditioner_artik051_prac_20k_3','climate.samsung_airconditioner_tp1x_da_ac_rac_01001_0000','climate.samsung_airconditioner_tp1x_da_ac_rac_01001_0000_2'];const bolts=splits.filter(e=>!['off','unavailable','unknown',null].includes(this.val(e))).map(()=>'⚡').join('');this.shadowRoot.querySelector('.bar').innerHTML=`<span class="pill">💧 ${hum===null?'--':hum.toFixed(0)+'%'}</span><span class="pill">⚡ ${pw===null?'--':(pw/1000).toFixed(1)+'kW'} ${bolts} ${energy}</span><span class="pill">🛡️</span>`;
 }
 getCardSize(){return 3}
}
customElements.define('turbo-casa-card',TurboCasaCard);
window.customCards=window.customCards||[];window.customCards.push({type:'turbo-casa-card',name:'Turbo Casa Card',description:'Card viva casa Alain, aggiornata da Turbo'});
