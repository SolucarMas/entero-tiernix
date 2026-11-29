window.makeTurntable=function(img,model){
  const frames=Array.from({length:24},(_,i)=>{const im=new Image();im.src=`assets/turntables/${model}/${String(i).padStart(2,'0')}.webp`;return im;});
  let angle=0,zoom=1,auto=false,drag=null,active=true,raf=0,last=0,shown=-1;
  const ctl=new AbortController(),signal=ctl.signal;
  const show=()=>{const i=((Math.round(angle)%24)+24)%24;if(i!==shown&&frames[i].complete&&frames[i].naturalWidth){img.src=frames[i].src;shown=i;}img.style.transform=`scale(${zoom})`;};
  const tick=t=>{if(!active)return;if(auto&&drag===null&&last)angle+=Math.min(t-last,100)*.006;last=t;show();raf=requestAnimationFrame(tick);};
  const on=(e,fn,opts={})=>img.addEventListener(e,fn,{...opts,signal});
  const pause=()=>{auto=false;document.getElementById('rotateToggle').textContent='Girar';};
  on('pointerdown',e=>{drag=e.clientX;pause();img.setPointerCapture(e.pointerId);img.classList.add('dragging');});
  on('pointermove',e=>{if(drag===null)return;angle+=(e.clientX-drag)/13.5;drag=e.clientX;show();});
  for(const e of ['pointerup','pointercancel','lostpointercapture'])on(e,()=>{drag=null;img.classList.remove('dragging');});
  on('wheel',e=>{e.preventDefault();zoom=Math.max(.65,Math.min(2.2,zoom-e.deltaY*.001));show();},{passive:false});
  on('keydown',e=>{if(!['ArrowLeft','ArrowRight','+','-','=',' '].includes(e.key))return;e.preventDefault();pause();if(e.key==='ArrowLeft')angle--;if(e.key==='ArrowRight')angle++;if(['+','='].includes(e.key))zoom=Math.min(2.2,zoom+.15);if(e.key==='-')zoom=Math.max(.65,zoom-.15);if(e.key===' '){auto=true;document.getElementById('rotateToggle').textContent='Pausar';}show();});
  img.src=frames[0].src;img.hidden=false;img.tabIndex=0;img.alt='Vista 360° de la joya. Arrastra a los lados para girar.';raf=requestAnimationFrame(tick);
  return {zoom(d){zoom=Math.max(.65,Math.min(2.2,zoom+d));show();},reset(){angle=0;zoom=1;show();},toggle(){auto=!auto;return auto;},destroy(){active=false;cancelAnimationFrame(raf);ctl.abort();img.style.transform='';img.removeAttribute('tabindex');img.classList.remove('dragging');}};
};
