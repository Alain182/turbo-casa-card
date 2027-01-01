class TurboMappaCard extends HTMLElement{
 setConfig(c){this.config=c||{};this.attachShadow({mode:'open'});
  this.points=[
   ['binary_sensor.sensore_di_movimento_scale_interne_motion','mdi:stairs',48,33,'#ff00ff','Scale Interne'],
   ['binary_sensor.portone_verde_auto_porta','mdi:gate',78,42,'#00f2ff','Ingresso Auto'],
   ['binary_sensor.10005b32f0_30ca01b804d8f2915e','mdi:bathtub',54,62,'#00f2ff','Sensore Bagno'],
   ['binary_sensor.sensore_scale_terrazzo_movimento','mdi:walk',44,32,'#ff00ff','Scale Terrazzo'],
   ['binary_sensor.hd_ipc_cell_motion_detection','mdi:webcam',52,45,'#00f2ff','Cam Cucina','camera.hd_ipc_profile_000'],
   ['binary_sensor.b_cell_motion_detection','mdi:webcam',60,35,'#00f2ff','Cam Terrazzo','camera.b_profile_000'],
   ['switch.p30_tablet_schermo','mdi:webcam',38,50,'#00f2ff','Cam P30','camera.p30_tablet'],
   ['binary_sensor.10005b32f0_30e801ae04ece9e84e','mdi:motion-sensor',51,57,'#ffff00','Corridoio/Bagno'],
   ['binary_sensor.door_sensor_porta','mdi:door-sliding',47,37,'#00f2ff','Porta Bianca']];
  this.shadowRoot.innerHTML=`<style>ha-card{border:2px solid #00f2ff;box-shadow:0 0 15px #00f2ff,inset 0 0 10px rgba(0,242,255,.2);border-radius:12px;background:rgba(10,10,18,.9);overflow:hidden}.wrap{position:relative}.wrap img{width:100%;display:block}.pt{position:absolute;transform:translate(-50%,-50%);cursor:pointer;background:none;border:0;padding:0}.pt ha-icon{width:26px;height:26px;color:#888}.pt.on ha-icon{color:var(--c);filter:drop-shadow(0 0 8px var(--c))}.halo{position:absolute;width:48px;height:48px;border-radius:50%;border:3px solid #00f2ff;transform:translate(-50%,-50%);pointer-events:none;animation:p 1.4s infinite}@keyframes p{50%{transform:translate(-50%,-50%) scale(1.25);box-shadow:0 0 25px #00f2ff}}</style><ha-card><div class="wrap"><img src="/api/image/serve/e2e16520673c3261d6ddd92bd8f52377/512x512"><div class="pts"></div></div></ha-card>`;}
 set hass(h){this._hass=h;this.render()}
 render(){if(!this._hass)return;const box=this.shadowRoot.querySelector('.pts');box.innerHTML='';
  this.points.forEach(([e,icon,top,left,c,title,target])=>{const on=this._hass.states[e]&&this._hass.states[e].state==='on';
   if(on){const halo=document.createElement('div');halo.className='halo';halo.style.top=top+'%';halo.style.left=left+'%';box.appendChild(halo);}
   const b=document.createElement('button');b.className='pt'+(on?' on':'');b.title=title;b.style.top=top+'%';b.style.left=left+'%';b.style.setProperty('--c',c);
   b.innerHTML=`<ha-icon icon="${icon}"></ha-icon>`;b.onclick=()=>{const ev=new Event('hass-more-info',{bubbles:true,composed:true});ev.detail={entityId:target||e};this.dispatchEvent(ev);};box.appendChild(b);});}
 getCardSize(){return 3}
}
customElements.define('turbo-mappa-card',TurboMappaCard);
