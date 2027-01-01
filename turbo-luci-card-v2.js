class TurboLuciCardV2 extends HTMLElement{
 setConfig(c){this.config=c||{};this.attachShadow({mode:'open'});
  this.points=[
['light.esmax_7',62,37,'#fff','Esmax 1'],['light.esmax_6',72,37,'#fff','Esmax 2'],['light.esmax_5_3',42,28,'#fff','Esmax 3'],['light.esmax_4_2',57,28,'#fff','Esmax 4'],['light.esmax_3_3',27,28,'#fff','Esmax 5'],['light.esmax_2_2',34,37,'#fff','Esmax 6'],['light.esmax_1',28,37,'#fff','Esmax 7'],
['light.luce_scale1_3',52,36,'#ff007f','Scala Bassa','mdi:light-strip-vertical'],['light.luce_scale2_luce_scale_2',44,36,'#ff007f','Scala Alta','mdi:light-strip-vertical'],
['switch.sonoff_100247bfac_1',18,33,'#ff9900','BBQ'],['switch.10006142d5',14,37,'#ff9900','Treppiedi','mdi:lamp'],
['light.controller_rgb_ir_960a43',21,45,'#ff007f','Controller RGB'],['light.lucernario1_3',44,49,'#fff','Lucernario 1'],['light.lucernario_2_3',44,45,'#fff','Lucernario 2'],['light.witchking_led_2',29,53,'#e040fb','Witchking'],['light.luci_tv_2',8,48,'#fff','Luci TV'],
['climate.samsung_airconditioner_artik051_prac_20k',36,54,'#00ffaa','Clima Cucina','mdi:air-conditioner','info'],['climate.samsung_airconditioner_artik051_prac_20k_2',58,61,'#00ffaa','Clima Bagno','mdi:air-conditioner','info'],['climate.samsung_airconditioner_artik051_prac_20k_3',68,51,'#00ffaa','Clima Eden','mdi:air-conditioner','info'],
['climate.samsung_airconditioner_artik051_prac_20k_4',26,57,'#00ffaa','Clima Camera principale','mdi:air-conditioner','info'],['climate.samsung_airconditioner_tp1x_da_ac_rac_01001_0000',67,60,'#00ffaa','Clima Camera Est','mdi:air-conditioner','info'],['climate.samsung_airconditioner_tp1x_da_ac_rac_01001_0000_2',60,45,'#00ffaa','Clima Bagno Est','mdi:air-conditioner','info'],['select.eas_700_opmode',78,60,'#ff6600','Caldaia','mdi:water-boiler','info'],['switch.10006116e5',27,50,'#fff','Soggiorno'],['switch.sonoff_100047c70c_1',36,47,'#ff9900','Soggiorno'],['switch.10003219a9',52,47,'#ff9900','Cucina'],['switch.sonoff_1002092de6_1',35,42,'#ff9900','Soggiorno'],['switch.sonoff_10024c7c75',12,42,'#ff9900','Soggiorno'],['switch.sonoff_100228c996_2',59,49,'#ff9900','Est CH2'],['switch.sonoff_100228c996_1',78,49,'#ff9900','Est CH1'],['switch.sonoff_10003066c2',38,65,'#ff9900','3066'],['switch.sonoff_100033890a_1',28,63,'#ff9900','3389'],['switch.sonoff_10006eefce_2',49,61,'#ff9900','6eef'],['switch.bracere_sonoff_abe800deb7',30,55,'#ff9900','Bracere / Lampada sale','mdi:lamp'],['media_player.spotify_alain_corti',11,46,'#1DB954','Spotify','mdi:spotify','info']];
  this.shadowRoot.innerHTML=`<style>ha-card{border:2px solid #00f3ff;border-radius:16px;background:radial-gradient(circle,rgba(18,16,38,.95),rgba(5,5,12,.98));box-shadow:0 0 20px rgba(0,243,255,.4);overflow:hidden}.wrap{position:relative}.wrap img{width:100%;display:block;opacity:.9}.pt{position:absolute;transform:translate(-50%,-50%) scale(.9);cursor:pointer;background:none;border:0;padding:0}.pt ha-icon{width:24px;height:24px;color:#2a7f8f}.pt.on ha-icon{color:var(--c);filter:drop-shadow(0 0 10px var(--c));animation:p 1.8s infinite}@keyframes p{50%{filter:drop-shadow(0 0 16px var(--c))}}</style><ha-card><div class="wrap"><img src="/api/image/serve/e2e16520673c3261d6ddd92bd8f52377/512x512"><div class="pts"></div></div></ha-card>`;}
 set hass(h){this._hass=h;this.render()}
 render(){if(!this._hass)return;const box=this.shadowRoot.querySelector('.pts');box.innerHTML='';
  this.points.forEach(([e,top,left,c,title,icon,mode])=>{const st=this._hass.states[e];if(!st||['unavailable','unknown'].includes(st.state))return;
   if(e.includes('spotify')&&st.state!=='playing')return;
   const on=e==='select.eas_700_opmode'? !['off','unknown'].includes(st.state.toLowerCase()) : !['off','idle','paused'].includes(st.state);
   const b=document.createElement('button');b.className='pt'+(on?' on':'');b.title=title;b.style.top=top+'%';b.style.left=left+'%';let col=c;if(e.startsWith('climate.'))col={heat:'#ff6600',cool:'#00bfff',dry:'#ffd700',fan_only:'#00ffaa',auto:'#e040fb'}[st.state]||c;b.style.setProperty('--c',col);
   b.innerHTML=`<ha-icon icon="${icon||'mdi:lightbulb'}"></ha-icon>`;
   b.onclick=()=>{if(mode==='info'){const ev=new Event('hass-more-info',{bubbles:true,composed:true});ev.detail={entityId:e};this.dispatchEvent(ev);}else this._hass.callService(e.split('.')[0],'toggle',{entity_id:e});};
   b.oncontextmenu=ev=>{ev.preventDefault();const e2=new Event('hass-more-info',{bubbles:true,composed:true});e2.detail={entityId:e};this.dispatchEvent(e2);};
   box.appendChild(b);});}
 getCardSize(){return 3}
}
customElements.define('turbo-luci-card-v2',TurboLuciCardV2);
