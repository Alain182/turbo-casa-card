class TurboLoader extends HTMLElement{
 setConfig(c){this.config=c;this.load()}
 async load(){const name=this.config.card;const v=Date.now();
  await import(`https://cdn.jsdelivr.net/gh/Alain182/turbo-casa-card@main/${name}.js?v=${v}`);
  const el=document.createElement(name);el.setConfig(this.config.config||{});this.innerHTML='';this.appendChild(el);this.el=el;if(this._h)el.hass=this._h}
 set hass(h){this._h=h;if(this.el)this.el.hass=h}
 getCardSize(){return 6}}
customElements.define('turbo-loader',TurboLoader);
