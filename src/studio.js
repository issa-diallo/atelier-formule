function jarStudio(){return {
 name:'',brand:'',size:100,fill:100,cream:'#e9d8a8',accent:'#234e3d',scent:'Sans parfum ajouté',open:false,mixing:false,timer:null,signature:'',
 palettes:[{name:'vert forêt',value:'#234e3d'},{name:'terre rouge',value:'#a84732'},{name:'or solaire',value:'#91651e'},{name:'bleu de France',value:'#304b75'}],
 init(){this.refresh(clone(state),true);},
 refresh(s,first=false){this.name=s.name;this.size=validNumber(s.size,.01)?s.size:100;this.brand=s.design?.brand||'';this.accent=s.design?.accent||'#234e3d';this.fill=Math.max(0,Math.min(100,s.rows.reduce((n,r)=>n+(Number.isFinite(r.pct)?r.pct:0),0)));const perfume=s.rows[6];this.scent=perfume.pct>0?perfume.offer.quality:'Sans parfum ajouté';
 const colors=[[239,221,176],[210,202,133],[249,242,217],[208,218,156],[236,217,167],[233,196,107],[242,220,186]];const sum=s.rows.reduce((n,r)=>n+(validNumber(r.pct)?r.pct:0),0)||1;this.cream='rgb('+[0,1,2].map(j=>Math.round(s.rows.reduce((n,r,i)=>n+colors[i][j]*(validNumber(r.pct)?r.pct:0),0)/sum)).join(',')+')';
 const next=JSON.stringify(s.rows.map(r=>[r.pct,r.offer.id]));if(!first&&next!==this.signature){this.mixing=true;clearTimeout(this.timer);this.timer=setTimeout(()=>{this.mixing=false;},1000);}this.signature=next;},
 persist(){state.design={brand:this.brand,accent:this.accent};window.dispatchEvent(new CustomEvent('recipe-change',{detail:clone(state)}));save();}
};}
