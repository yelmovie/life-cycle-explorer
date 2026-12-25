import {mountMapEncounters,normalizeMapHits} from './map-encounters.js';
import {speakVillain} from './voice-lines.js';
// Villain lines lower the music like every other spoken line; the strike sounds keep playing over them.

// This copy ships with its own map so offline play needs no cross-project request.
const STAGES = [
  ["butterfly", "flip", "알부터 나비까지 순서를 맞혔어? 첫 장을 뒤로 빼 놨는데!", "다음엔 번데기를 내 금고라고 우겨야겠군!", "앗, 섞어 둔 그림이 돌아갔어!", "번데기 다음 장까지 펼쳐져!", "흥, 나비의 한살이 책은 돌려줄게!"],
  ["seed", "label", "한쪽만 싹이 튼 까닭을 찾았어? 물뿌리개를 숨겨 놨는데!", "시계를 빨리 돌리면 싹도 빨리 나올 줄 알았지!", "앗, 숨긴 물뿌리개가 쏟아져!", "콩에서 싹이 쏙 올라왔잖아!", "쳇, 물뿌리개는 돌려줄게. 난 젖으면 녹슨다고!"],
  ["care", "dial", "시든 까닭을 재서 알아냈어? 재는 도구를 숨겨 놨는데!", "난 태엽만 감으면 쌩쌩한데, 식물은 까다롭네!", "앗, 숨긴 도구가 툭 떨어졌어!", "축 처진 잎이 다시 섰잖아!", "흥, 온실은 돌려줄게. 난 태엽이나 감을래!"],
  ["season", "arrow", "계절이 바뀌는 순서를 읽었어? 가을을 몰래 한 칸 밀어 뒀는데!", "내 달력에는 내가 좋아하는 계절만 넣을 거야!", "앗, 돌려놓은 계절판이 멈췄어!", "계절 기록이 줄을 맞췄잖아!", "쳇, 계절판을 제자리로 돌려둘게!"],
  ["clock", "gear", "다섯 기록을 시계에 맞췄어? 톱니 하나 빼면 못 찾을 줄 알았지!", "이번엔 시계탑을 내 알람시계로 쓸 거야!", "앗, 빠진 톱니가 굴러가!", "태엽이 다시 돌아가잖아!", "흥, 탑은 가져. 나는 늦잠이나 잘래!"],
];
const palette = '#ffc35d';
const art = {
  left: new URL('../assets/field/map-villain-left-v2.webp', import.meta.url).href,
  right: new URL('../assets/field/map-villain-right-v2.webp', import.meta.url).href,
  frames: 6,
};
const reactions = [
  new URL('../assets/field/map-hero-reaction-v2.webp', import.meta.url).href,
  new URL('../assets/field/map-ally-reaction-v2.webp', import.meta.url).href,
];
const sizes = [81, 63];

export function normalizeVillageEncounters(value,legacy) {
  // Old releases stored numeric slots; retain valid previous strikes/defeats.
  const previous=Object.fromEntries(STAGES.map(([id],i)=>[id,
    Number.isInteger(legacy?.[i])&&legacy[i]>=1&&legacy[i]<=3?legacy[i]:0]));
  return {...normalizeMapHits(previous,STAGES.map(([id])=>id)),...normalizeMapHits(value,STAGES.map(([id])=>id))};
}

export function mountVillageEncounters({host,stages,progress,onSave,blocked,reduced,tone,actors,clearIndex,holdFinale}) {
  const points=stages.flatMap((stage,i)=>{
    if(!stage||!STAGES[i])return [];
    const [id,prop,first,again,hitOne,hitTwo,finish]=STAGES[i];
    return [{id,prop,lines:[first,again],hit:[hitOne,hitTwo],finish,speaker:"태엽 도깨비",...stage}];
  });
  if(!points.some(({id})=>(progress?.[id]||0)<3))return null;
  const runtime=mountMapEncounters({requiredFoes:0,host,stages:points,progress,onSave,blocked,reduced,tone,holdFinale,art,palette,clearStage:()=>STAGES[clearIndex]?.[0],voice:text=>speakVillain(text),
    reach:88,contact:25});
  const layer=host.querySelector('.map-encounter-layer');
  const poses=reactions.map((src,i)=>{
    const el=document.createElement('span');
    el.className='map-encounter-reaction';el.hidden=true;el.setAttribute('aria-hidden','true');
    el.dataset.actor=i?'ally':'hero';
    const sheet=new Image();sheet.src=src;
    Object.assign(el.style,{position:'absolute',left:'0',top:'0',pointerEvents:'none',backgroundImage:`url("${src}")`,
      backgroundRepeat:'no-repeat',backgroundSize:`${i?400:800}% 100%`,
      filter:'drop-shadow(0 1px 1px #15232870)',zIndex:'1'});
    layer.append(el);return {el,sheet};
  });
  const setOriginal=actors.map(actor=>{
    let previous=true;
    return visible=>{
      if(!actor||visible===previous)return;previous=visible;
      if(typeof actor==='function')actor(visible);else actor.style.opacity=visible?'':'0';
    };
  });
  return {
    update(input){
      const events=runtime.update(input);
      for(const [i,key] of ['hero','ally'].entries()){
        const {el,sheet}=poses[i],state=events[key],point=state&&input[key]&&input.project(input[key]);
        const visible=Boolean(point&&state&&sheet.naturalWidth&&!blocked?.());
        setOriginal[i]?.(!visible);el.hidden=!visible;
        if(!visible){delete el.dataset.pose;continue;}
        el.dataset.pose=state.kind;
        const scale=input.scale??1,size=Math.max(29,Math.min(140,sizes[i]*scale));
        const frame=state.frame+(i===0&&state.kind==='hurt'?4:0);
        Object.assign(el.style,{width:`${size}px`,height:`${size}px`,backgroundPosition:`${frame/(i?3:7)*100}% 50%`,
          transform:`translate(${point.x+state.dx*scale-size/2}px,${point.y-size}px) scaleX(${state.direction===1?-1:1})`});
      }
    },
    destroy(){setOriginal.forEach(show=>show(true));runtime.destroy();},
  };
}
