/* Short original Web Audio phrases, enabled only by a user gesture. */
const Sound=(()=>{
  let audio=null, timer,bar=0,enabled=false;
  function note(key,at,length,volume){
    if(!enabled||document.hidden||!audio)return;
    const osc=audio.createOscillator(), gain=audio.createGain(),t=audio.currentTime+at;
    osc.frequency.value=440*2**((key-69)/12);
    gain.gain.setValueAtTime(.0001,t);
    gain.gain.exponentialRampToValueAtTime(volume,t+.025);
    gain.gain.exponentialRampToValueAtTime(.0001,t+length);
    osc.connect(gain);gain.connect(audio.destination);
    osc.start(t);osc.stop(t+length+.05);
  }
  function phrase(){
    if(!enabled||document.hidden)return;
    const chord=[[50,57,62,66,69],[47,54,62,66,74],[43,50,59,62,69],[45,52,61,64,71]][bar++%4];
    [0,1,3,2,4,2,3,1].forEach((k,i)=>note(chord[k],.44*i,1.4,i===0?.05:.026));
    timer=setTimeout(phrase,3520);
  }
  function fx(type){
    const keys=({build:[62,66,69,74],send:[74,81],win:[62,69,74,78,81],tap:[71]})[type]||[71];
    keys.forEach((k,i)=>note(k,.087*i,.42,.055));
  }
  async function toggle(button){
    if(!window.AudioContext){button.textContent='音声非対応';button.disabled=true;return;}
    audio??=new AudioContext();
    enabled=!enabled;
    clearTimeout(timer);
    if(enabled){await audio.resume();phrase();}else await audio.suspend();
    button.setAttribute('aria-pressed',String(enabled));
    button.title=enabled?'音楽と効果音をオフ':'音楽と効果音をオン';
  }
  document.addEventListener('visibilitychange',()=>{
    clearTimeout(timer);
    if(enabled){if(document.hidden)audio.suspend();else{audio.resume();phrase();}}
  });
  return {fx,toggle};
})();
