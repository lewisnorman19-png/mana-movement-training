"use strict";
(function(root){
function periodMetrics(period,now,fuel,daily,targets,logs,trainingDays){
 const today=new Date(now);today.setHours(0,0,0,0);
 const start=new Date(today);let days=1;
 if(period==="weekly"){start.setDate(start.getDate()-((start.getDay()+6)%7));days=7;}
 if(period==="monthly"){start.setDate(start.getDate()-27);days=28;}
 if(period==="ytd"){start.setMonth(0,1);days=0;for(let d=new Date(start);d<=today;d.setDate(d.getDate()+1))days++;}
 const key=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
 const n=v=>Number.isFinite(Number(v))?Math.max(0,Number(v)):0;
 const totals={calories:0,protein:0,water:0,recovery:0};
 for(let d=new Date(start);d<=today;d.setDate(d.getDate()+1)){
  const k=key(d),f=fuel?.[k]||{},rec=daily?.[k]||{};
  for(const items of Object.values(f.meals||{}))if(Array.isArray(items))for(const item of items){totals.calories+=n(item?.calories);totals.protein+=n(item?.protein);}
  totals.water+=n(f.water)/1000;
  const v=rec.recoveryScore,level=String(rec.recoveryLevel||rec.recovery||"").toLowerCase();
  totals.recovery+=v!==null&&v!==undefined&&v!==""&&Number.isFinite(Number(v))?Math.min(10,n(v)):({good:8,true:8,moderate:5,low:3,"needs-attention":3}[level]||0);
 }
 const end=new Date(today);end.setDate(end.getDate()+1);
 const selected=(logs||[]).filter(l=>{const date=new Date(l.completed_at||l.date||l.completedAt||l.finishedAtISO||l.finishedAt||"");return date>=start&&date<end;});
 const freq=Math.min(7,Math.max(1,n(trainingDays)||3));
 const planned=period==="daily"?1:period==="weekly"?freq:period==="monthly"?freq*4:Math.round(freq*days/7);
 const metric=(actual,target)=>({actual,target,percent:target>0?Math.round(actual/target*100):null});
 return {days,workouts:metric(selected.length,planned),calories:metric(totals.calories,n(targets?.calories)*days),protein:metric(totals.protein,n(targets?.protein)*days),water:metric(totals.water,n(targets?.water)/1000*days),recovery:metric(totals.recovery,10*days),cardio:{minutes:selected.reduce((sum,l)=>sum+(l.finishers?.cardio?.completed?n(l.finishers.cardio.actualMinutes??l.finishers.cardio.durationMinutes):0),0),sessions:selected.filter(l=>l.finishers?.cardio?.completed).length},core:{sessions:selected.filter(l=>l.finishers?.core?.completed).length}};
}
root.ManaPeriodMetrics = periodMetrics;
if(typeof module!=="undefined") module.exports=periodMetrics;
})(typeof window!=="undefined"?window:globalThis);
