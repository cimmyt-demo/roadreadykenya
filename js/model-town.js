/* Model Town Board: original, deterministic, step-based teaching scenarios. */
const MTB_W=820,MTB_H=540;
const mtbPoint=(x,y,a)=>({x,y,a});
const mtbChoice=(id,label,detail,feedback,target=null)=>({id,label,detail,feedback,target});
const mtbStep=(prompt,choices,correct,feedback,move=[],effect=null)=>({prompt,choices,correct,feedback,move,effect});
const mtbPolar=(angle,r=104)=>({x:410+Math.cos(angle*Math.PI/180)*r,y:260+Math.sin(angle*Math.PI/180)*r,a:angle+180});
function mtbRoundPath(exit){
 const end={west:166,north:256,east:346}[exit], path=[];
 for(let a=116;a<end;a+=6)path.push(mtbPolar(a));path.push(mtbPolar(end));
 if(exit==='west')path.push(mtbPoint(272,286,270),mtbPoint(165,288,270),mtbPoint(70,288,270));
 if(exit==='north')path.push(mtbPoint(382,130,0),mtbPoint(382,70,0),mtbPoint(382,30,0));
 if(exit==='east')path.push(mtbPoint(540,232,90),mtbPoint(680,232,90),mtbPoint(755,232,90));
 return path;
}
const MTB_EXIT_CHOICES=[
 mtbChoice('west','First exit · West','Turn left off the roundabout.','This is the first exit. Continue clockwise if your destination is farther around.',{x:117,y:288,tag:'1'}),
 mtbChoice('north','Second exit · North','Continue to the road ahead.','This is the second exit. Use the exit indicated by your destination.',{x:382,y:64,tag:'2'}),
 mtbChoice('east','Third exit · East','Continue around to the right.','This is the third exit. Follow the destination and stay in the designated lane.',{x:703,y:232,tag:'3'})
];
function mtbRoundChallenge(id,title,ex,desc){
 const names={west:'West · first exit',north:'North · second exit',east:'East · third exit'};
 return {id,title,category:'Roundabouts',board:'roundabout',difficulty:ex==='west'?'Beginner':'Intermediate',description:desc,destination:names[ex],exit:ex,start:mtbPoint(382,492,0),steps:[
 mtbStep('Approach the roundabout. Which side of this two-way road should you use?',[
  mtbChoice('left','Keep left','Use the northbound approach lane.','Correct approach.',{x:382,y:443,tag:'L'}),
  mtbChoice('right','Use the right side','Move into the opposing lane.','The right side carries traffic coming toward you. Keep on the left-hand side of your direction of travel.',{x:438,y:443,tag:'R'})
 ],'left','Correct. On a two-way road, keep left and approach the give-way line carefully.',[mtbPoint(382,430,0),mtbPoint(382,410,0)]),
 mtbStep('An orange vehicle is already circulating. What do you do before entering?',[
  mtbChoice('enter','Enter now','Proceed ahead of the circulating vehicle.','Do not enter when it would conflict with circulating traffic. Wait until the way is clear.',{x:380,y:367,tag:'GO'}),
  mtbChoice('wait','Give way and wait','Remain before the line until the vehicle passes.','Correct.',{x:382,y:411,tag:'WAIT'})
 ],'wait','Good observation. Give priority to traffic already on the roundabout; stop if needed until a safe gap is available.',[],'trafficClear'),
 mtbStep('The circulating vehicle has cleared your path. How should you enter?',[
  mtbChoice('clockwise','Enter clockwise','Join the marked circulatory lane.','Correct.',{x:326,y:360,tag:'CW'}),
  mtbChoice('opposite','Enter anticlockwise','Take the shorter path in the wrong direction.','Roundabout traffic on this board moves clockwise. Never reverse the direction of circulation.',{x:478,y:363,tag:'CCW'})
 ],'clockwise','Correct. Join clockwise when the gap is safe. Follow the lane and markings.',[mtbPoint(382,380,0),mtbPoint(374,366,315),mtbPolar(116)]),
 mtbStep('Follow the marked lane to your destination: '+names[ex]+'. Select the correct exit on the board.',MTB_EXIT_CHOICES,ex,'Well done. You reached the requested exit using the correct approach, priority and clockwise route.',mtbRoundPath(ex))
 ]};
}
const MTB_CHALLENGES=[
 mtbRoundChallenge('round-left','First exit at a roundabout','west','Approach, give way, and take the first exit.'),
 mtbRoundChallenge('round-straight','Straight through a roundabout','north','Continue clockwise to the second exit.'),
 mtbRoundChallenge('round-right','Third exit at a roundabout','east','Navigate a longer clockwise route to the third exit.'),
 {id:'stop-junction',title:'STOP-controlled junction',category:'Junctions',board:'junction',difficulty:'Beginner',description:'Stop at the line, observe traffic and turn left safely.',destination:'West road',sign:'stop',start:mtbPoint(382,480,0),steps:[
  mtbStep('A STOP sign controls your approach. Select your first action.',[
   mtbChoice('roll','Slow down and roll through','Cross the line without stopping.','A STOP sign requires a complete stop, even if the road appears clear.',{x:382,y:280,tag:'ROLL'}),
   mtbChoice('stop','Stop before the line','Come to a complete stop.','Correct.',{x:382,y:345,tag:'STOP'})
  ],'stop','Correct. Stop before the stop line and assess surrounding traffic.',[mtbPoint(382,370,0),mtbPoint(382,345,0)]),
  mtbStep('An orange vehicle is approaching on the main road. Should you turn?',[
   mtbChoice('turn','Turn immediately','Assume the approaching driver will slow down.','Do not force another road user to brake or change direction. Wait for a safe gap.',{x:285,y:285,tag:'GO'}),
   mtbChoice('wait','Observe and wait','Look in both directions and wait for a clear gap.','Correct.',{x:382,y:345,tag:'WAIT'})
  ],'wait','Good. A stop is not permission to proceed; wait until the turn is safe.',[],'trafficClear'),
  mtbStep('Both directions are clear. Turn toward the West road using its correct lane.',[
   mtbChoice('west','Turn left into the near lane','Join the left-hand lane for westbound traffic.','Correct.',{x:110,y:288,tag:'W'}),
   mtbChoice('wrong','Turn into the oncoming lane','Use the far side of the centre line.','Westbound traffic keeps to the left in its direction of travel. Do not enter the opposing lane.',{x:110,y:232,tag:'X'})
  ],'west','Correct. The turn is completed in the appropriate lane without cutting across approaching traffic.',[mtbPoint(382,322,0),mtbPoint(360,296,315),mtbPoint(300,288,270),mtbPoint(185,288,270),mtbPoint(90,288,270)])
 ]},
 {id:'give-way-junction',title:'Give-way junction',category:'Junctions',board:'junction',difficulty:'Intermediate',description:'Yield at a minor road, then turn right when clear.',destination:'East road',sign:'yield',start:mtbPoint(382,480,0),steps:[
  mtbStep('You are approaching a GIVE WAY sign. Cross traffic is present. What should you do?',[
   mtbChoice('rush','Join the main road now','Force your way into the traffic stream.','You must give priority where the give-way sign applies. Enter only when it is safe.',{x:410,y:260,tag:'GO'}),
   mtbChoice('yield','Slow and wait behind the line','Stop if necessary and let the traffic pass.','Correct.',{x:382,y:345,tag:'YIELD'})
  ],'yield','Correct. Yield to affected traffic; do not enter until you can do so safely.',[mtbPoint(382,345,0)],'trafficClear'),
  mtbStep('The road is clear. What should you do before your right turn?',[
   mtbChoice('check','Check both directions and signal','Observe traffic and communicate your intention.','Correct.'),
   mtbChoice('assume','Assume the road remains clear','Turn without rechecking.','Conditions may change. Observation and an appropriate indicator help you make a safe decision.')
  ],'check','Good. Confirm the gap remains safe and signal your intention.',[]),
  mtbStep('Select the correct lane on the East road.',[
   mtbChoice('east','Eastbound left-hand lane','Join the lane on the north side of the main road.','Correct.',{x:695,y:232,tag:'E'}),
   mtbChoice('wrong','Opposing lane','Turn into the lane carrying westbound traffic.','That is the opposing lane. Complete the turn into your correct travel lane.',{x:695,y:288,tag:'X'})
  ],'east','Correct. You yielded, checked the road, and completed the turn into the correct lane.',[mtbPoint(382,310,0),mtbPoint(396,257,45),mtbPoint(450,232,90),mtbPoint(580,232,90),mtbPoint(745,232,90)])
 ]},
 {id:'signal-junction',title:'Traffic-light junction',category:'Junctions',board:'junction',difficulty:'Intermediate',description:'Respond to a red signal and a blocked exit on green.',destination:'North road',sign:'light',start:mtbPoint(382,480,0),steps:[
  mtbStep('The traffic light is red. Select your response.',[
   mtbChoice('go','Cross the junction','Drive through the red light.','Red requires stopping. Do not enter the junction.',{x:382,y:260,tag:'GO'}),
   mtbChoice('stop','Stop at the line','Wait behind the stop line.','Correct.',{x:382,y:345,tag:'STOP'})
  ],'stop','Correct. Remain stopped. The signal now changes to green, but a queue blocks the exit.',[mtbPoint(382,345,0)],'greenBlocked'),
  mtbStep('The light is green, but the exit is blocked by a vehicle. What is safe?',[
   mtbChoice('enter','Enter anyway','Wait inside the junction.','Green does not make a blocked junction safe. Wait before entering until you have space beyond it.',{x:382,y:260,tag:'GO'}),
   mtbChoice('wait','Wait for the exit to clear','Keep the junction clear.','Correct.',{x:382,y:345,tag:'WAIT'})
  ],'wait','Exactly. The other vehicle moves away, providing space beyond the junction.',[],'trafficClear'),
  mtbStep('Green is showing and the road ahead is clear. Continue in your lane.',[
   mtbChoice('straight','Proceed straight in your lane','Cross only once you verify the way is clear.','Correct.',{x:382,y:65,tag:'N'}),
   mtbChoice('wrong','Move into the opposing lane','Pass the junction on the wrong side.','Stay in the marked lane for your direction of travel.',{x:438,y:65,tag:'X'})
  ],'straight','Correct. A green signal allows progress only when the way is clear and safe.',[mtbPoint(382,290,0),mtbPoint(382,215,0),mtbPoint(382,110,0),mtbPoint(382,50,0)])
 ]},
 {id:'angle-park',title:'Controlled angle parking',category:'Parking',board:'angle',difficulty:'Beginner',description:'Select the far bay, enter forward and reverse out.',destination:'Far-end angle bay',start:mtbPoint(95,314,90),steps:[
  mtbStep('Apply the supplied Model Town Board angle-parking exercise. Which empty bay should you choose?',[
   mtbChoice('near','Nearest bay','Choose the first empty bay.','For this board exercise, the handbook directs learners to fill the far end first.',{x:205,y:170,tag:'A'}),
   mtbChoice('middle','Middle bay','Choose the second empty bay.','The board exercise starts at the far end of the parking area.',{x:395,y:170,tag:'B'}),
   mtbChoice('far','Far-end bay','Drive to the farthest available space.','Correct.',{x:585,y:170,tag:'C'})
  ],'far','Correct for this board exercise. Approach the far-end bay along the aisle.',[mtbPoint(255,314,90),mtbPoint(465,314,90),mtbPoint(516,306,60)]),
  mtbStep('The angle bay is clear. How do you enter this controlled parking space?',[
   mtbChoice('reverse','Reverse into the angle bay','Use the reverse-parking pattern.','For this particular board exercise, the angle-parking pattern is to drive forward into the marked bay.'),
   mtbChoice('forward','Move forward into the bay','Align within the angled lines, slowly.','Correct.',{x:585,y:170,tag:'P'})
  ],'forward','Correct. In this simplified angle-parking exercise, drive forward into the bay and stop within the markings.',[mtbPoint(542,267,38),mtbPoint(566,222,38),mtbPoint(585,170,38)]),
  mtbStep('You are parked. The aisle is clear after checking all around. How do you leave?',[
   mtbChoice('forward','Drive forward through the kerb','Continue past the front of the bay.','The bay ends at a kerb. In the board exercise you reverse out, after observing the aisle.'),
   mtbChoice('back','Reverse carefully into the aisle','Observe for pedestrians and vehicles; reverse slowly.','Correct.',{x:516,y:306,tag:'R'})
  ],'back','Correct. After checks, reverse into the clear aisle, then drive forward when safe.',[mtbPoint(566,222,38),mtbPoint(542,267,38),mtbPoint(516,306,60)]),
  mtbStep('The car is back in the aisle. Choose the marked forward exit.',[
   mtbChoice('exit','Drive forward to the exit','Continue in the indicated direction.','Correct.',{x:746,y:314,tag:'E'}),
   mtbChoice('wrong','Drive against the aisle direction','Return against the arrows.','Observe the one-way arrows. Do not drive against the indicated flow.',{x:90,y:314,tag:'X'})
  ],'exit','Well done. You selected, entered, and left the angle bay using the board’s intended sequence.',[mtbPoint(590,314,90),mtbPoint(746,314,90)])
 ]},
 {id:'flush-park',title:'Uncontrolled flush parking',category:'Parking',board:'flush',difficulty:'Intermediate',description:'Choose the far space, reverse into it, and leave forward.',destination:'Far-end flush bay',start:mtbPoint(95,314,90),steps:[
  mtbStep('Choose a free space using the handbook’s far-end-first board exercise.',[
   mtbChoice('near','Near bay','Stop at the first empty space.','In this exercise, select the farthest suitable available bay.',{x:205,y:170,tag:'A'}),
   mtbChoice('middle','Middle bay','Select a space in the middle.','The farthest bay remains available. The exercise asks you to start there.',{x:395,y:170,tag:'B'}),
   mtbChoice('far','Far-end bay','Position ahead of the far bay.','Correct.',{x:585,y:170,tag:'C'})
  ],'far','Correct for the board exercise. Move far enough ahead of the bay to reverse in.',[mtbPoint(320,314,90),mtbPoint(590,314,90),mtbPoint(676,314,90)]),
  mtbStep('Before moving backwards, what is the safe preparation?',[
   mtbChoice('reverse-now','Reverse immediately','Rely only on the board markings.','Check your surroundings, mirrors and blind spots before reversing. Stop if anyone enters the path.'),
   mtbChoice('check','Observe all around','Check the space is clear and signal when appropriate.','Correct.')
  ],'check','Correct. Reverse only after checking the surrounding area, and continue observing.'),
  mtbStep('The space is clear. Select the reverse manoeuvre into the bay.',[
   mtbChoice('forward','Drive forward past the bay','Keep moving without positioning in the space.','This board exercise requires reversing into the flush bay.'),
   mtbChoice('reverse','Reverse slowly into the bay','Move back and align inside the lines.','Correct.',{x:585,y:170,tag:'P'})
  ],'reverse','Correct. Reverse into the marked space without crossing its boundaries.',[mtbPoint(656,282,124),mtbPoint(626,227,124),mtbPoint(585,170,90)]),
  mtbStep('Check that the traffic aisle is clear. Choose how to leave the bay.',[
   mtbChoice('back','Reverse through the back boundary','Leave in the opposite direction.','The exercise uses forward exit from the flush bay. Observe the aisle before moving.'),
   mtbChoice('forward','Leave forward when safe','Move into the aisle and follow the indicated direction.','Correct.',{x:746,y:314,tag:'E'})
  ],'forward','Well done. You followed the board’s reverse-in, forward-out parking pattern.',[mtbPoint(625,207,124),mtbPoint(662,265,124),mtbPoint(700,314,90),mtbPoint(750,314,90)])
 ]},
 {id:'lane-change',title:'Lane selection and markings',category:'Lanes & hazards',board:'lanes',difficulty:'Intermediate',description:'Respect a solid line, choose the marked lane, and merge into a safe gap.',destination:'Straight-ahead lane 2',start:mtbPoint(105,205,90),steps:[
  mtbStep('You need lane 2 ahead, but a continuous white line separates the lanes here. What do you do?',[
   mtbChoice('cross','Change lanes immediately','Cross the continuous marking.','A continuous separating line restricts crossing. Continue to the permitted section.',{x:200,y:277,tag:'2'}),
   mtbChoice('stay','Stay in lane 1 for now','Continue along the marked lane until the broken line.','Correct.',{x:340,y:205,tag:'1'})
  ],'stay','Correct. Do not cross the continuous separating line; look ahead to the broken marking.',[mtbPoint(245,205,90),mtbPoint(384,205,90)]),
  mtbStep('You are at the broken line, but an orange vehicle occupies lane 2. What is your next move?',[
   mtbChoice('move','Change lane immediately','Enter beside the other vehicle.','A broken line does not guarantee a safe gap. Check mirrors and blind spots; wait if occupied.',{x:480,y:277,tag:'2'}),
   mtbChoice('wait','Check mirrors and wait','Let the vehicle clear the intended space.','Correct.',{x:420,y:205,tag:'WAIT'})
  ],'wait','Good. The other vehicle clears the space. Recheck your mirrors and blind spot before changing lane.',[],'trafficClear'),
  mtbStep('The lane is now clear. Which lane follows the straight-ahead marking?',[
   mtbChoice('stay','Remain in lane 1','Follow the lane designated for a left turn.','The arrows here mark lane 1 for a left turn. Select the lane indicated for your destination.',{x:645,y:205,tag:'1'}),
   mtbChoice('lane2','Signal and move to lane 2','Change smoothly across the broken line, only when safe.','Correct.',{x:645,y:277,tag:'2'}),
   mtbChoice('lane3','Cross two lanes at once','Move to the right-turn lane.','Lane 3 is for a right turn here. Avoid unnecessary lane changes.',{x:645,y:349,tag:'3'})
  ],'lane2','Correct. Follow the directional markings, observe surrounding traffic, and use the safe gap.',[mtbPoint(427,205,90),mtbPoint(465,230,125),mtbPoint(507,277,90),mtbPoint(645,277,90),mtbPoint(755,277,90)])
 ]},
 {id:'pedestrian-crossing',title:'Zebra crossing',category:'Lanes & hazards',board:'crossing',difficulty:'Beginner',description:'Approach slowly, stop for the pedestrian, and move when clear.',destination:'Continue on East road',start:mtbPoint(100,232,90),steps:[
  mtbStep('A pedestrian is using the marked crossing. What is the safe response?',[
   mtbChoice('go','Continue through the crossing','Expect the pedestrian to move out of your way.','Do not proceed into the crossing while it is occupied. Give the pedestrian space and stop safely.',{x:450,y:232,tag:'GO'}),
   mtbChoice('stop','Slow down and stop before the crossing','Yield and keep the crossing clear.','Correct.',{x:320,y:232,tag:'STOP'})
  ],'stop','Correct. Stop before the crossing and allow the pedestrian to finish crossing.',[mtbPoint(235,232,90),mtbPoint(320,232,90)]),
  mtbStep('The pedestrian is still walking. What should you do?',[
   mtbChoice('wait','Remain stopped','Allow the pedestrian to finish crossing.','Correct.',{x:320,y:232,tag:'WAIT'}),
   mtbChoice('horn','Use the horn to hurry them','Expect them to leave the crossing.','Do not pressure the pedestrian. Keep the crossing clear until it is safe.')
  ],'wait','Good. The pedestrian has reached the other side. Check for any other people approaching.',[],'trafficClear'),
  mtbStep('The crossing is clear and the road ahead is safe. Continue correctly.',[
   mtbChoice('straight','Proceed in your lane','Continue smoothly after checking.','Correct.',{x:730,y:232,tag:'GO'}),
   mtbChoice('pass','Cross into the opposing lane','Pass on the wrong side of the road.','Stay within your direction of travel and do not make an unnecessary manoeuvre.',{x:730,y:288,tag:'X'})
  ],'straight','Correct. You slowed, protected the crossing, and continued only after it was clear.',[mtbPoint(430,232,90),mtbPoint(560,232,90),mtbPoint(750,232,90)])
 ]},
 {id:'route-plan',title:'Plan a legal town route',category:'Route planning',board:'route',difficulty:'Intermediate',description:'Navigate to the clinic without using parking as a shortcut.',destination:'Clinic · north-east corner',start:mtbPoint(82,356,90),steps:[
  mtbStep('Your destination is the clinic. From this approach, which route is the correct first segment?',[
   mtbChoice('main','Follow the main road','Use the marked eastbound lane toward Junction A.','Correct.',{x:255,y:356,tag:'A'}),
   mtbChoice('verge','Cut over the road reserve','Leave the marked road through the open grass.','The reserve is not a driving lane. Keep to the marked road.',{x:190,y:240,tag:'X'})
  ],'main','Correct. Road reserves are not shortcuts; use the designated carriageway.',[mtbPoint(170,356,90),mtbPoint(255,356,90)]),
  mtbStep('There is an entrance to the parking area at Junction A. The main-road route is open. Which way should you go?',[
   mtbChoice('parking','Use parking as a shortcut','Turn through the parking area.','The supplied Model Town Board exercise says to avoid using parking as a through route when a correct alternative is available.',{x:270,y:175,tag:'P'}),
   mtbChoice('main','Continue to Junction B','Stay on the marked main road.','Correct.',{x:552,y:356,tag:'B'})
  ],'main','Correct for this board exercise. Continue along the legal main-road route instead of cutting through parking.',[mtbPoint(350,356,90),mtbPoint(475,356,90),mtbPoint(552,356,90)]),
  mtbStep('At Junction B, the clinic is north. The junction is clear; select the correct marked turn.',[
   mtbChoice('clinic','Turn left onto the northbound road','Follow the lane toward the clinic.','Correct.',{x:576,y:105,tag:'C'}),
   mtbChoice('wrong','Take the no-entry side road','Enter a road marked No Entry.','A No Entry sign prohibits entry from this direction. Follow the permitted route.',{x:735,y:356,tag:'X'})
  ],'clinic','Correct. You reached the clinic using the legal road route without taking a parking shortcut.',[mtbPoint(574,340,45),mtbPoint(576,277,0),mtbPoint(576,180,0),mtbPoint(576,105,0)])
 ]}
];
const MTB_CATEGORY_ORDER=['All','Roundabouts','Junctions','Parking','Lanes & hazards','Route planning'];
let mtbSession=null,mtbCategory='All',mtbFrame=0;
function mtbResults(){return state.simulator?.results||{}}
function mtbNewSession(challenge){return {challenge,step:0,pose:{...challenge.start},history:[],wrong:0,hint:false,feedback:null,pending:null,world:{trafficClear:false,greenBlocked:false},route:[{...challenge.start}],started:Date.now(),finished:false}}
function mtbGetSession(){if(!mtbSession){const results=mtbResults();mtbSession=mtbNewSession(MTB_CHALLENGES.find(c=>!results[c.id]?.completed)||MTB_CHALLENGES[0])}return mtbSession}
function mtbScore(session){const count=session.history.filter(x=>x.correct).length;return Math.round(count/(count+session.wrong||1)*100)}
function mtbRecord(session){
 if(session.finished)return;
 session.finished=true;
 const correct=session.history.filter(x=>x.correct).length,score=mtbScore(session),old=mtbResults()[session.challenge.id]||{};
 const first=!old.completed,perfectImproved=score===100&&(old.bestScore||0)<100&&!first;
 const xp=first?30:perfectImproved?10:0;
 const summary={attempts:(old.attempts||0)+1,completed:true,bestScore:Math.max(old.bestScore||0,score),lastScore:score,lastMistakes:session.wrong,lastCompleted:new Date().toISOString()};
 state.simulator=state.simulator||{results:{},history:[]};state.simulator.results=state.simulator.results||{};state.simulator.history=state.simulator.history||[];
 state.simulator.results[session.challenge.id]=summary;state.simulator.history.push({id:session.challenge.id,score,mistakes:session.wrong,decisions:correct+session.wrong,at:summary.lastCompleted});state.simulator.history=state.simulator.history.slice(-100);
 session.reward=xp;activity(xp);
}
function mtbChoose(session,id,stamp=performance.now()){
 if(session.pending||session.finished)return {ignored:true};
 const step=session.challenge.steps[session.step],choice=step?.choices.find(x=>x.id===id);if(!choice)return {ignored:true};
 const correct=id===step.correct;
 session.history.push({step:session.step,prompt:step.prompt,label:choice.label,correct,feedback:correct?step.feedback:choice.feedback});
 if(!correct){session.wrong++;session.feedback={correct:false,text:choice.feedback,label:choice.label};session.hint=false;return {correct:false}}
 session.hint=false;session.feedback={correct:true,text:step.feedback,label:choice.label};
 const path=[{...session.pose},...step.move];const distance=path.slice(1).reduce((s,p,i)=>s+Math.hypot(p.x-path[i].x,p.y-path[i].y),0);
 session.pending={path,at:stamp,duration:Math.min(1700,Math.max(550,distance*4)),effect:step.effect};
 if(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)session.pending.duration=0;
 return {correct:true};
}
function mtbCompleteStep(session){
 if(!session.pending)return false;
 const pending=session.pending;
 session.pose={...pending.path[pending.path.length-1]};session.route.push(...pending.path.slice(1));
 if(pending.effect)session.world[pending.effect]=true;
 session.pending=null;session.step++;
 return session.step===session.challenge.steps.length;
}
function mtbPracticeAction(type,id){
 const s=mtbGetSession();
 if(type==='mtb-scenario'){const c=MTB_CHALLENGES.find(x=>x.id===id);if(!c)return;cancelAnimationFrame(mtbFrame);mtbSession=mtbNewSession(c);render();$('#mtb-stage')?.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(type==='mtb-filter'){mtbCategory=id;render();return}
 if(type==='mtb-reset'){cancelAnimationFrame(mtbFrame);mtbSession=mtbNewSession(s.challenge);render();return}
 if(type==='mtb-hint'){s.hint=!s.hint;render();return}
 if(type==='mtb-next'){let i=MTB_CHALLENGES.indexOf(s.challenge);const uncompleted=MTB_CHALLENGES.find((c,j)=>j>i&&!mtbResults()[c.id]?.completed)||MTB_CHALLENGES.find(c=>!mtbResults()[c.id]?.completed)||MTB_CHALLENGES[(i+1)%MTB_CHALLENGES.length];mtbPracticeAction('mtb-scenario',uncompleted.id);return}
 if(type==='mtb-choice'){const result=mtbChoose(s,id);if(!result.ignored){render();if(!result.correct)$('#mtb-stage .mtb-feedback')?.focus?.({preventScroll:true})}}
}
function mtbSummary(){const results=mtbResults(),done=MTB_CHALLENGES.filter(c=>results[c.id]?.completed).length,perfect=MTB_CHALLENGES.filter(c=>results[c.id]?.bestScore===100).length;return {done,perfect,total:MTB_CHALLENGES.length}}
function mtbDashboardTile(){
 const m=mtbSummary();return '<button class="quick-card mtb-quick" data-action="nav:simulator"><div class="quick-icon">'+icon('car')+'</div><strong>Model Town Board</strong><small>Practise driving on a visual board. '+m.done+' of '+m.total+' challenges complete.</small></button>'
}
function mtbProgressCard(){const m=mtbSummary();return '<section class="card mtb-progress-card"><div class="section-top"><div><h2>Model Town Board</h2><p>'+m.done+' of '+m.total+' challenges complete · '+m.perfect+' perfect scores</p></div>'+btn('Practise board','nav:simulator','secondary','car')+'</div><div class="progress"><span style="width:'+Math.round(m.done/m.total*100)+'%"></span></div></section>'}
function mtbPage(){
 const s=mtbGetSession(),c=s.challenge,m=mtbSummary(),step=c.steps[Math.min(s.step,c.steps.length-1)],complete=s.finished;
 const status=s.pending?'Moving vehicle…':complete?'Challenge complete':'Choose your next action';
 const markerText=step.choices.some(x=>x.target)?'Select a labelled marker on the board or a choice below.':'Choose a control below to continue.';
 const sorted=MTB_CHALLENGES.filter(c=>mtbCategory==='All'||c.category===mtbCategory);
 const activeCount=complete?c.steps.length:s.step;
 const options=step.choices.map((ch,i)=>'<button class="mtb-option '+(s.feedback&&!s.feedback.correct&&s.feedback.label===ch.label?'incorrect':'')+'" data-action="mtb-choice:'+e(ch.id)+'" '+(s.pending?'disabled':'')+'><span class="mtb-option-key">'+e(ch.target?.tag||String.fromCharCode(65+i))+'</span><span><strong>'+e(ch.label)+'</strong><small>'+e(ch.detail)+'</small></span><span class="mtb-option-edge">'+icon('play')+'</span></button>').join('');
 return heading('Model Town Board','Practise road decisions on an interactive, left-hand-traffic training board.',btn('Learning path','nav:learn','secondary','book'))+
 '<div class="mtb-intro"><div class="mtb-intro-icon">'+icon('car')+'</div><div><h3>Drive one decision at a time</h3><p>Pick a challenge, read the instruction, then select a manoeuvre. The blue car moves after a correct action. Incorrect choices keep you in a safe position so you can try again.</p></div><div class="mtb-mini-progress"><strong>'+m.done+' / '+m.total+'</strong><small>Challenges completed</small><div class="progress"><span style="width:'+Math.round(m.done/m.total*100)+'%"></span></div></div></div>'+
 '<section class="mtb-stage" id="mtb-stage"><div class="mtb-board-card"><header class="mtb-board-top"><div><div class="kicker">'+e(c.category)+'</div><h2>'+e(c.title)+'</h2></div><span class="mtb-difficulty">'+e(c.difficulty)+'</span></header><div class="mtb-board-wrap"><canvas id="mtb-canvas" width="820" height="540" role="img" aria-label="'+e('Training board showing '+c.title+'. Your blue car and marked road options. The action buttons provide equivalent controls.')+'"></canvas><div class="mtb-board-label"><span class="mtb-indicator"></span>'+e(status)+'</div></div><div class="mtb-legend"><span><i class="mtb-dot blue"></i>Your vehicle</span><span><i class="mtb-dot orange"></i>Other traffic</span><span><i class="mtb-dot lime"></i>Destination</span><span><i class="mtb-dot white"></i>Selectable marker</span></div><div class="mtb-board-footer"><span>'+icon('target')+' <strong>Destination:</strong> '+e(c.destination)+'</span>'+btn('Restart','mtb-reset','secondary','refresh')+'</div></div>'+
 '<aside class="mtb-control card"><div class="mtb-control-top"><div><div class="kicker">Guided challenge</div><h2>'+(complete?'Challenge complete':'Step '+(s.step+1)+' of '+c.steps.length)+'</h2></div><span class="mtb-step-count">'+activeCount+'/'+c.steps.length+'</span></div><div class="mtb-step-track">'+c.steps.map((_,i)=>'<span class="'+(i<activeCount?'done':i===activeCount&&!complete?'current':'')+'"></span>').join('')+'</div>'+
 (complete?'<div class="mtb-success"><div class="mtb-success-icon">'+icon('trophy')+'</div><h2>'+mtbScore(s)+'% decision accuracy</h2><p>'+s.wrong+' mistake'+(s.wrong===1?'':'s')+' · '+c.steps.length+' safe steps completed</p><strong>'+(s.reward?'+'+s.reward+' XP earned':'Progress saved')+'</strong><p class="muted">Review feedback below, or try the next exercise.</p></div>'+btn('Next challenge','mtb-next','primary','play')+btn('Practise again','mtb-reset','secondary','refresh'):
 '<h3 class="mtb-prompt" tabindex="-1">'+e(step.prompt)+'</h3><p class="mtb-instruction">'+e(markerText)+'</p><div class="mtb-options">'+options+'</div><div class="mtb-tools"><button class="btn btn-ghost" data-action="mtb-hint" '+(s.pending?'disabled':'')+'>'+icon('book')+(s.hint?'Hide hint':'Show hint')+'</button></div>'+(s.hint?'<div class="mtb-hint"><strong>Think about this</strong><p>'+e(step.choices.find(ch=>ch.id===step.correct)?.detail)+'</p></div>':''))+
 (s.feedback?'<div role="status" aria-live="polite" tabindex="-1" class="mtb-feedback '+(s.feedback.correct?'good':'bad')+'"><span>'+icon(s.feedback.correct?'check':'sign')+'</span><div><strong>'+(s.feedback.correct?'Correct decision':'Not quite — try again')+'</strong><p>'+e(s.feedback.text)+'</p></div></div>':'<div class="mtb-tip">'+icon('shield')+'<p>Observe the signs, markings and surrounding traffic before choosing.</p></div>')+
 '<div class="mtb-mistakes"><span>'+icon('target')+' Accuracy <strong>'+(s.history.length?mtbScore(s)+'%':'—')+'</strong></span><span>'+icon('sign')+' Mistakes <strong>'+s.wrong+'</strong></span></div></aside></section>'+
 (s.history.length?'<details class="card mtb-review" '+(complete?'open':'')+'><summary><strong>Decision feedback</strong><span>'+s.history.length+' decisions</span></summary><div>'+s.history.slice().reverse().map((r)=>'<div class="mtb-review-row"><span class="'+(r.correct?'good':'bad')+'">'+icon(r.correct?'check':'close')+'</span><div><strong>'+e(r.label)+'</strong><p>'+e(r.feedback)+'</p></div></div>').join('')+'</div></details>':'')+
 '<section class="mtb-library"><div class="section-top"><div><h2>Choose a challenge</h2><p>Repeat exercises to improve your accuracy. Each first completion earns 30 XP.</p></div><span class="tag">'+m.perfect+' perfect</span></div><div class="filters mtb-filters">'+MTB_CATEGORY_ORDER.map(cat=>'<button class="chip '+(mtbCategory===cat?'active':'')+'" data-action="mtb-filter:'+e(cat)+'">'+e(cat)+'</button>').join('')+'</div><div class="mtbchallenge-grid">'+sorted.map(ch=>{const old=mtbResults()[ch.id];return '<button class="mtb-challenge-card '+(ch.id===c.id?'selected':'')+'" data-action="mtb-scenario:'+e(ch.id)+'"><div class="mtb-challenge-top"><span class="mtb-challenge-icon">'+icon(ch.category==='Roundabouts'?'refresh':ch.category==='Parking'?'car':ch.category==='Junctions'?'sign':ch.category==='Route planning'?'target':'shield')+'</span><span class="mtb-card-status '+(old?.completed?'complete':'')+'">'+(old?.completed?icon('check')+' '+old.bestScore+'% best':e(ch.difficulty))+'</span></div><h3>'+e(ch.title)+'</h3><p>'+e(ch.description)+'</p><div class="mtb-card-bottom"><span>'+ch.steps.length+' decisions</span><strong>'+(ch.id===c.id?'Selected':old?.completed?'Retry':'Start exercise')+'</strong></div></button>'}).join('')+'</div></section>'+
 '<p class="mtb-source">Training diagrams are simplified and not to scale. They teach decision-making, not vehicle handling. Follow actual signs, markings, traffic officers and professional instruction on the road. Sources: supplied Driving Theory Manual, Unit 4 (pp. 7–10), Units 9–11; <a href="https://kenyalaw.org/akn/ke/act/gn/1953/1902/eng@2022-12-31" target="_blank" rel="noopener noreferrer">Kenya Traffic Rules, including Rule 78A</a>.</p>';
}

const MTB_COL={grass:'#b7cda4',grass2:'#c8d8bb',asphalt:'#37474c',edge:'#f0f0df',line:'#f9f9ef',yellow:'#f4cb63',tree:'#4c8061',learner:'#2c84de',traffic:'#efaa43',destination:'#b9e578'};
function mtbRect(g,x,y,w,h,r,fill,stroke=null,sw=1){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=sw;g.stroke()}}
function mtbLine(g,points,col,width=2,dash=[]){g.save();g.beginPath();g.moveTo(points[0][0],points[0][1]);for(const p of points.slice(1))g.lineTo(p[0],p[1]);g.strokeStyle=col;g.lineWidth=width;g.lineJoin='round';g.lineCap='round';g.setLineDash(dash);g.stroke();g.restore()}
function mtbCircle(g,x,y,r,fill,stroke=null,w=1){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}}
function mtbText(g,text,x,y,size=14,color='#fff',align='center',weight=750){g.save();g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';g.font=weight+' '+size+'px system-ui, sans-serif';g.fillText(text,x,y);g.restore()}
function mtbPill(g,x,y,text,fill='#e8f3df',color='#264d3a',size=13){g.save();g.font='800 '+size+'px system-ui';const w=g.measureText(text).width+20;mtbRect(g,x-w/2,y-13,w,26,8,fill);mtbText(g,text,x,y,size,color);g.restore()}
function mtbArrow(g,x,y,a,color=MTB_COL.line,size=1){g.save();g.translate(x,y);g.rotate(a*Math.PI/180);g.scale(size,size);mtbLine(g,[[0,15],[0,-15]],color,4);mtbLine(g,[[-8,-5],[0,-15],[8,-5]],color,4);g.restore()}
function mtbArrowTurn(g,x,y,dir,color=MTB_COL.line){g.save();g.translate(x,y);g.rotate(Math.PI/2);g.scale(dir,1);mtbLine(g,[[0,15],[0,-3],[-12,-3]],color,4);mtbLine(g,[[-6,-10],[-12,-3],[-6,4]],color,4);g.restore()}
function mtbTree(g,x,y,r=13){mtbCircle(g,x+3,y+4,r,'#76977755');mtbCircle(g,x,y,r,'#548666');mtbCircle(g,x-4,y-4,r*.58,'#71a17b')}
function mtbBuilding(g,x,y,w,h,roof='#c4b6a1',label=''){mtbRect(g,x+5,y+6,w,h,6,'#64846733');mtbRect(g,x,y,w,h,5,roof,'#9e9d8d',1.8);mtbRect(g,x+7,y+7,w-14,h-14,3,'#e2d8c7');mtbLine(g,[[x+5,y+h/2],[x+w-5,y+h/2]],'#a69f8d',2);if(label)mtbPill(g,x+w/2,y+h+16,label,'#f7f9ee','#445e48',12)}
function mtbBase(g){g.fillStyle=MTB_COL.grass;g.fillRect(0,0,MTB_W,MTB_H);g.save();g.strokeStyle='#d0debf55';g.lineWidth=1;for(let x=0;x<MTB_W;x+=30){g.beginPath();g.moveTo(x,0);g.lineTo(x,MTB_H);g.stroke()}for(let y=0;y<MTB_H;y+=30){g.beginPath();g.moveTo(0,y);g.lineTo(MTB_W,y);g.stroke()}g.restore()}
function mtbRoad(g,x,y,w,h){const horizontal=w>h;g.fillStyle='#dfe2d0';g.fillRect(x-5,y-5,w+10,h+10);g.fillStyle=MTB_COL.asphalt;g.fillRect(x,y,w,h);if(horizontal){mtbLine(g,[[x,y+3],[x+w,y+3]],MTB_COL.edge,2);mtbLine(g,[[x,y+h-3],[x+w,y+h-3]],MTB_COL.edge,2)}else{mtbLine(g,[[x+3,y],[x+3,y+h]],MTB_COL.edge,2);mtbLine(g,[[x+w-3,y],[x+w-3,y+h]],MTB_COL.edge,2)}}
function mtbCar(g,p,kind='learner',scale=1){g.save();g.translate(p.x,p.y);g.rotate((p.a||0)*Math.PI/180);g.scale(scale,scale);const color=kind==='learner'?MTB_COL.learner:MTB_COL.traffic;g.shadowColor='#15231a99';g.shadowOffsetY=3;g.shadowBlur=4;mtbRect(g,-16,-28,32,56,9,color,'#f5fbfb',1.8);g.shadowBlur=0;g.shadowOffsetY=0;
 for(const x of [-17,12])for(const y of [-15,10])mtbRect(g,x,y,6,12,2,'#172627');
 mtbRect(g,-11,-17,22,13,3,'#173845');mtbRect(g,-10,-3,20,17,3,kind==='learner'?'#69b3ff':'#ffc978');mtbRect(g,-11,16,22,7,2,'#23404a');mtbRect(g,-12,-25,7,4,2,'#fff3b4');mtbRect(g,5,-25,7,4,2,'#fff3b4');mtbRect(g,-12,24,7,3,1,'#e65a55');mtbRect(g,5,24,7,3,1,'#e65a55');g.restore();
 if(kind==='learner'){g.save();g.strokeStyle='#c8f0ff99';g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,36*scale,0,Math.PI*2);g.stroke();g.restore()}
}
function mtbSign(g,x,y,type){
 mtbLine(g,[[x,y+14],[x,y+29]],'#65776d',4);
 if(type==='stop'){g.beginPath();for(let i=0;i<8;i++){let a=(22.5+i*45)*Math.PI/180;let p=[x+Math.cos(a)*19,y+Math.sin(a)*19];i?g.lineTo(...p):g.moveTo(...p)}g.closePath();g.fillStyle='#ce3131';g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();mtbText(g,'STOP',x,y,10)}
 else if(type==='yield'){g.beginPath();g.moveTo(x-21,y-13);g.lineTo(x+21,y-13);g.lineTo(x,y+22);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle='#ce3131';g.lineWidth=6;g.stroke()}
 else if(type==='no-entry'){mtbCircle(g,x,y,19,'#cd3634','#fff',2);mtbRect(g,x-12,y-4,24,8,2,'#fff')}
 else if(type==='pedestrian'){mtbCircle(g,x,y,17,'#2b70b5','#fff',2);mtbText(g,'P',x,y,14)}
}
function mtbTrafficLight(g,x,y,green){mtbRect(g,x-13,y-31,26,62,7,'#263238','#fafaf5',1.6);mtbCircle(g,x,y-19,7,green?'#674747':'#f4514d');mtbCircle(g,x,y,7,'#765d40');mtbCircle(g,x,y+19,7,green?'#66e286':'#345a43');mtbLine(g,[[x,y+31],[x,y+47]],'#62746a',4)}
function mtbDestination(g,x,y,text,align='center'){mtbCircle(g,x,y,11,MTB_COL.destination,'#52794c',2);mtbCircle(g,x,y,4,'#365e40');mtbPill(g,Math.max(66,Math.min(754,x)),y+(align==='above'?-26:26),text,'#d7efae','#335b36',13)}
function mtbLineStop(g,x1,y1,x2,y2,dashed=false){mtbLine(g,[[x1,y1],[x2,y2]],'#f9fff6',5,dashed?[10,9]:[])}
function mtbRoundBoard(g,s){
 const c=s.challenge;
 mtbRoad(g,360,0,100,540);mtbRoad(g,0,210,820,100);
 // Continuous circle, curb and island. Each arm has one lane in either direction.
 mtbCircle(g,410,260,145,'#e2e4d2');mtbCircle(g,410,260,139,MTB_COL.asphalt);
 for(const [x,y,w,h] of [[360,0,100,135],[360,385,100,155],[0,210,281,100],[539,210,281,100]]){g.fillStyle=MTB_COL.asphalt;g.fillRect(x,y,w,h)}
 mtbCircle(g,410,260,65,'#e3e5d3');mtbCircle(g,410,260,59,'#7da680');mtbCircle(g,410,260,52,'#99bd91');mtbTree(g,394,245,14);mtbTree(g,429,269,13);mtbText(g,'ISLAND',410,294,10,'#345a42');
 for(let a of [8,98,188,278]){let p=mtbPolar(a,106);mtbArrow(g,p.x,p.y,p.a,'#e8ece0',.8)}
 // road centre lines end at the ring
 mtbLine(g,[[410,0],[410,111]],MTB_COL.yellow,2.5,[16,12]);mtbLine(g,[[410,411],[410,540]],MTB_COL.yellow,2.5,[16,12]);
 mtbLine(g,[[0,260],[260,260]],MTB_COL.yellow,2.5,[16,12]);mtbLine(g,[[560,260],[820,260]],MTB_COL.yellow,2.5,[16,12]);
 mtbLineStop(g,362,408,407,408,true);mtbLineStop(g,413,111,458,111,true);mtbLineStop(g,260,213,260,257,true);mtbLineStop(g,560,263,560,307,true);
 mtbArrow(g,382,480,0);mtbArrow(g,438,475,180);mtbArrow(g,382,80,0);mtbArrow(g,438,74,180);mtbArrow(g,190,232,90);mtbArrow(g,190,288,270);mtbArrow(g,629,232,90);mtbArrow(g,629,288,270);
 mtbSign(g,335,409,'yield');mtbPill(g,284,438,'GIVE WAY','#f7f9ee','#52695a',11);
 mtbBuilding(g,32,32,112,95,'#bcaa90','Market');mtbBuilding(g,682,34,105,91,'#b8b3a1','School');mtbBuilding(g,45,397,100,87,'#b4baa4','Shops');
 for(const [x,y] of [[181,62],[220,110],[113,177],[327,87],[601,100],[732,175],[560,460],[600,486],[746,390],[168,465],[278,480]])mtbTree(g,x,y,12);
 mtbPill(g,410,18,'NORTH ROAD','#eef4e6','#355944',11);mtbPill(g,72,193,'WEST ROAD','#eef4e6','#355944',11);mtbPill(g,748,193,'EAST ROAD','#eef4e6','#355944',11);mtbPill(g,410,521,'SOUTH APPROACH','#eef4e6','#355944',11);
 if(c.exit==='west')mtbDestination(g,53,288,'EXIT 1','above');
 if(c.exit==='north')mtbDestination(g,382,34,'EXIT 2');
 if(c.exit==='east')mtbDestination(g,765,232,'EXIT 3','above');
 if(!s.world.trafficClear){let t=s.pending?.effect==='trafficClear'?mtbAnimationProgress(s):0;mtbCar(g,mtbPolar(42+t*136,105),'traffic',.9)}
}
function mtbJunctionBoard(g,s){
 const c=s.challenge;mtbRoad(g,360,0,100,540);mtbRoad(g,0,210,820,100);g.fillStyle=MTB_COL.asphalt;g.fillRect(355,205,110,110);
 for(const l of [[[410,0],[410,210]],[[410,310],[410,540]],[[0,260],[360,260]],[[460,260],[820,260]]])mtbLine(g,l,MTB_COL.yellow,2.6,[15,12]);
 mtbLineStop(g,362,323,408,323,c.sign==='yield');mtbLineStop(g,412,197,458,197,c.sign==='yield');
 mtbArrow(g,382,445,0);mtbArrow(g,438,445,180);mtbArrow(g,382,105,0);mtbArrow(g,438,105,180);mtbArrow(g,145,232,90);mtbArrow(g,145,288,270);mtbArrow(g,660,232,90);mtbArrow(g,660,288,270);
 mtbPill(g,108,193,'MAIN ROAD','#edf4e6','#365942',12);mtbPill(g,410,521,'YOUR APPROACH','#edf4e6','#365942',12);
 if(c.sign==='light'){mtbTrafficLight(g,331,327,s.world.greenBlocked);mtbPill(g,291,383,s.world.greenBlocked?'GREEN':'RED',s.world.greenBlocked?'#d9f3c2':'#f9d9d7',s.world.greenBlocked?'#29614a':'#9d3330')}
 else{mtbSign(g,328,328,c.sign);mtbPill(g,278,372,c.sign==='stop'?'STOP':'GIVE WAY','#f7f9ee','#52695a',12)}
 mtbBuilding(g,45,44,142,97,'#c9b69c','Market');mtbBuilding(g,640,45,135,90,'#b5bda5','School');mtbBuilding(g,42,410,118,87,'#b7ab92','Shop');mtbBuilding(g,660,400,106,81,'#c9b89d','Clinic');
 for(const [x,y] of [[225,65],[290,116],[598,55],[526,164],[196,440],[292,476],[538,439],[620,476]])mtbTree(g,x,y,14);
 if(c.sign==='light')mtbDestination(g,382,38,'NORTH EXIT');
 else if(c.sign==='stop')mtbDestination(g,55,288,'WEST EXIT','above');
 else mtbDestination(g,767,232,'EAST EXIT','above');
 if(!s.world.trafficClear){const t=s.pending?.effect==='trafficClear'?mtbAnimationProgress(s):0;
 if(c.sign==='light'&&s.world.greenBlocked)mtbCar(g,mtbPoint(382,142-t*200,0),'traffic',.95);
 else if(c.sign!=='light')mtbCar(g,mtbPoint(625-t*720,288,270),'traffic',.95);
 }
}
function mtbBay(g,x,y,angle,tag){
 g.save();g.translate(x,y);g.rotate(angle*Math.PI/180);
 mtbRect(g,-29,-74,58,148,1,'#45575a','#f6f6ef',2.5);
 mtbLine(g,[[-29,-74],[29,-74]],'#f5cd77',5);
 g.restore();mtbPill(g,x,y+88,tag,'#f3f5e9','#3b5744',12)
}
function mtbParkingBoard(g,s){
 const angle=s.challenge.board==='angle';
 mtbRect(g,93,62,634,230,9,'#45575a','#e9e7d9',5);mtbRoad(g,0,282,820,78);
 mtbLine(g,[[0,321],[820,321]],'#e7ece2',1.5,[14,20]);
 for(const x of [42,310,450,750])mtbArrow(g,x,314,90,'#edf2e4',.85);
 const bays=[205,395,585];
 bays.forEach((x,i)=>{
 if(angle)mtbBay(g,x,170,38,['A','B','C'][i]);
 else{mtbRect(g,x-74,133,148,74,0,'#45575a','#f8f8eb',2.6);mtbLine(g,[[x-74,133],[x+74,133]],'#f4cb63',5);mtbPill(g,x,244,['A','B','C'][i],'#eef4e6','#365942',12)}
 });
 mtbRect(g,81,50,658,13,3,'#e3e5d6');mtbPill(g,410,34,angle?'ANGLE PARKING · BOARD EXERCISE':'FLUSH PARKING · BOARD EXERCISE','#eef4e6','#365942',13);
 mtbPill(g,100,266,'ENTRANCE','#e9f1df','#425e49',12);mtbPill(g,748,266,'EXIT','#d7efae','#365942',12);mtbPill(g,410,387,'ONE-WAY PARKING AISLE','#eef4e6','#365942',12);
 mtbBuilding(g,55,423,160,78,'#b8b8a2','Training centre');mtbBuilding(g,625,422,147,82,'#c4b29c','Office');
 for(const [x,y] of [[40,85],[40,155],[39,220],[780,81],[780,151],[777,219],[290,445],[350,490],[505,460],[566,493]])mtbTree(g,x,y,13);
 mtbDestination(g,585,106,'FAR-END BAY','above');
}
function mtbLanesBoard(g,s){
 mtbRoad(g,0,169,820,216);mtbLine(g,[[0,241],[353,241]],MTB_COL.line,3);mtbLine(g,[[353,241],[820,241]],MTB_COL.line,3,[17,12]);mtbLine(g,[[0,313],[820,313]],MTB_COL.line,3,[17,12]);
 mtbPill(g,220,153,'CONTINUOUS LINE','#f8f4db','#745d33',12);mtbPill(g,510,153,'BROKEN LINE','#eef4e6','#365942',12);
 mtbLine(g,[[352,169],[352,385]],'#bce0cc66',2,[7,9]);
 for(const [i,y] of [205,277,349].entries()){mtbPill(g,35,y,String(i+1),'#dce8de','#355442',14);mtbArrow(g,280,y,90,'#f1f3e6',.85)}
 mtbArrowTurn(g,730,205,1);mtbArrow(g,730,277,90);mtbArrowTurn(g,730,349,-1);
 mtbPill(g,744,185,'LEFT','#e8f1e4','#3f6149',10);mtbPill(g,744,258,'STRAIGHT','#d7efae','#365942',10);mtbPill(g,744,330,'RIGHT','#e8f1e4','#3f6149',10);
 mtbBuilding(g,48,35,155,76,'#c9b69c','Garage');mtbBuilding(g,644,34,129,77,'#bdbaa4','Directions');
 mtbBuilding(g,46,434,144,79,'#b5bda5','Shops');mtbBuilding(g,651,431,126,77,'#baab92','Town hall');
 for(const [x,y] of [[265,56],[318,96],[440,50],[540,111],[270,468],[420,459],[493,492],[582,438]])mtbTree(g,x,y,13);
 mtbDestination(g,770,277,'LANE 2','above');
 if(!s.world.trafficClear){const t=s.pending?.effect==='trafficClear'?mtbAnimationProgress(s):0;mtbCar(g,mtbPoint(487+t*430,277,90),'traffic',.95)}
}
function mtbCrossBoard(g,s){
 mtbRoad(g,0,210,820,100);mtbLine(g,[[0,260],[365,260]],MTB_COL.yellow,2.5,[17,12]);mtbLine(g,[[455,260],[820,260]],MTB_COL.yellow,2.5,[17,12]);
 mtbRect(g,366,165,88,45,3,'#e3e2d1');mtbRect(g,366,310,88,45,3,'#e3e2d1');
 for(let y=215;y<310;y+=14)mtbRect(g,372,y,77,8,1,'#f8faf0');
 mtbLineStop(g,348,213,348,257,false);mtbArrow(g,190,232,90);mtbArrow(g,190,288,270);mtbArrow(g,635,232,90);mtbArrow(g,635,288,270);
 mtbPill(g,410,151,'ZEBRA CROSSING','#eef4e6','#355944',13);
 mtbBuilding(g,50,42,140,105,'#bcb29a','School');mtbBuilding(g,650,43,128,102,'#b5c0a7','Library');mtbBuilding(g,51,394,142,99,'#b3ae97','Shops');mtbBuilding(g,650,394,126,95,'#c3b299','Clinic');
 for(const [x,y] of [[235,76],[293,140],[511,80],[576,136],[237,450],[312,485],[511,425],[586,484]])mtbTree(g,x,y,14);
 mtbDestination(g,765,232,'EAST ROAD','above');
 if(!s.world.trafficClear){const t=s.pending?.effect==='trafficClear'?mtbAnimationProgress(s):0;const y=224+t*150;mtbCircle(g,410,y,22,'#f3bd6455');mtbCircle(g,410,y-10,6,'#fce0ae','#5c4734',1);mtbLine(g,[[410,y-4],[410,y+9]],'#f5a93c',7);mtbLine(g,[[410,y],[401,y+7]],'#614c32',3);mtbLine(g,[[410,y],[419,y+6]],'#614c32',3);mtbLine(g,[[410,y+8],[402,y+17]],'#5a4531',3);mtbLine(g,[[410,y+8],[418,y+17]],'#5a4531',3)}
}
function mtbRouteBoard(g,s){
 mtbRoad(g,0,336,820,80);mtbRoad(g,550,68,80,308);mtbRoad(g,245,170,70,205);
 g.fillStyle=MTB_COL.asphalt;g.fillRect(240,331,80,90);g.fillRect(545,331,90,90);mtbLine(g,[[0,376],[243,376]],MTB_COL.yellow,2,[16,12]);mtbLine(g,[[318,376],[545,376]],MTB_COL.yellow,2,[16,12]);mtbLine(g,[[630,376],[820,376]],MTB_COL.yellow,2,[16,12]);mtbLine(g,[[590,75],[590,332]],MTB_COL.yellow,2,[14,11]);
 mtbArrow(g,145,356,90,'#f1f3e6',.8);mtbArrow(g,402,356,90,'#f1f3e6',.8);mtbArrow(g,470,396,270,'#f1f3e6',.8);mtbArrow(g,576,243,0,'#f1f3e6',.8);mtbArrow(g,610,243,180,'#f1f3e6',.8);mtbArrow(g,280,272,0,'#f1f3e6',.8);
 mtbRect(g,158,76,244,119,8,'#536367','#edf0df',4);for(let i=0;i<5;i++){mtbRect(g,175+i*42,91,32,58,1,'#617173','#edf0df',1.6)}mtbPill(g,280,57,'PARKING AREA','#e8f1e0','#355944',13);mtbPill(g,280,214,'PARKING ENTRANCE','#f5f1d7','#785b39',11);
 mtbBuilding(g,650,51,123,117,'#c9b8a4','Clinic');mtbRect(g,700,87,24,45,2,'#f9faf3');mtbRect(g,689,98,46,23,2,'#f9faf3');mtbRect(g,709,88,7,42,1,'#699578');mtbRect(g,692,106,41,7,1,'#699578');
 mtbDestination(g,576,100,'CLINIC','above');mtbSign(g,657,345,'no-entry');mtbPill(g,720,320,'NO ENTRY','#f8d9d6','#9d3932',12);
 mtbPill(g,278,430,'JUNCTION A','#eef4e6','#365942',12);mtbPill(g,590,430,'JUNCTION B','#eef4e6','#365942',12);
 mtbPill(g,85,318,'START','#eef4e6','#365942',12);mtbPill(g,395,300,'ROAD RESERVE','#eef4e6','#365942',12);
 mtbBuilding(g,45,82,85,115,'#c4b29c','Shops');mtbBuilding(g,42,443,144,71,'#c7b498','School');mtbBuilding(g,407,74,90,96,'#b7bca7','Office');
 for(const [x,y] of [[65,236],[135,267],[190,272],[380,242],[430,264],[480,213],[510,286],[345,484],[432,489],[513,465],[678,471],[750,487]])mtbTree(g,x,y,12)
}
function mtbAnimationProgress(s){if(!s.pending)return 0;return s.pending.duration?Math.max(0,Math.min(1,(performance.now()-s.pending.at)/s.pending.duration)):1}
function mtbInterpolate(path,t){
 const d=path.slice(1).map((p,i)=>Math.hypot(p.x-path[i].x,p.y-path[i].y)),total=d.reduce((a,b)=>a+b,0);if(!total)return path[path.length-1];
 let travelled=t*total,i=0;while(i<d.length-1&&travelled>d[i]){travelled-=d[i];i++}const p=path[i],q=path[i+1],f=d[i]?travelled/d[i]:1,delta=((q.a-p.a+540)%360)-180;return mtbPoint(p.x+(q.x-p.x)*f,p.y+(q.y-p.y)*f,p.a+delta*f)
}
function mtbMarker(g,target,wrong=false){g.save();g.shadowColor='#172d2488';g.shadowBlur=7;g.shadowOffsetY=2;const label=target.tag||'·',r=label.length>3?20:17;mtbCircle(g,target.x,target.y,r,wrong?'#f5d5d3':'#fff',wrong?'#b44b44':'#26594a',2.2);g.shadowBlur=0;g.shadowOffsetY=0;mtbText(g,label,target.x,target.y,Math.min(13,22-label.length*2.1),wrong?'#a3342c':'#284e41');g.restore()}
function mtbDraw(canvas,s){
 const g=canvas.getContext('2d');g.clearRect(0,0,MTB_W,MTB_H);mtbBase(g);
 const board=s.challenge.board;
 if(board==='roundabout')mtbRoundBoard(g,s);else if(board==='junction')mtbJunctionBoard(g,s);else if(board==='angle'||board==='flush')mtbParkingBoard(g,s);else if(board==='lanes')mtbLanesBoard(g,s);else if(board==='crossing')mtbCrossBoard(g,s);else mtbRouteBoard(g,s);
 if(s.route.length>1)mtbLine(g,s.route.map(p=>[p.x,p.y]),'#86d8ffbb',4,[9,8]);
 const t=mtbAnimationProgress(s),pos=s.pending?mtbInterpolate(s.pending.path,t):s.pose;
 mtbCar(g,pos,'learner',.96);
 if(!s.pending&&!s.finished){const step=s.challenge.steps[s.step];for(const choice of step.choices)if(choice.target)mtbMarker(g,choice.target,s.feedback?.correct===false&&s.feedback.label===choice.label)}
 // Small compass, deliberately outside the road on large open boards
 mtbCircle(g,MTB_W-26,MTB_H-28,19,'#f3f7e9','#6e9674',1.5);mtbArrow(g,MTB_W-26,MTB_H-27,0,'#325c45',.62);mtbText(g,'N',MTB_W-26,MTB_H-50,10,'#325c45')
}
function mtbAfterRender(){
 if(mtbFrame)cancelAnimationFrame(mtbFrame);const canvas=$('#mtb-canvas');if(!canvas||view!=='simulator')return;const session=mtbGetSession();
 canvas.style.cursor=session.pending||session.finished?'default':'crosshair';
 canvas.addEventListener('pointerup',ev=>{if(session.pending||session.finished)return;const box=canvas.getBoundingClientRect(),x=(ev.clientX-box.left)*MTB_W/box.width,y=(ev.clientY-box.top)*MTB_H/box.height;let choices=session.challenge.steps[session.step].choices.filter(ch=>ch.target).map(ch=>({ch,d:Math.hypot(x-ch.target.x,y-ch.target.y)})).sort((a,b)=>a.d-b.d);if(choices[0]?.d<31)mtbPracticeAction('mtb-choice',choices[0].ch.id)});
 function frame(){
  if(view!=='simulator'||!canvas.isConnected||session!==mtbSession)return;
  mtbDraw(canvas,session);
  if(session.pending){
   if(mtbAnimationProgress(session)>=1){if(mtbCompleteStep(session))mtbRecord(session);render();$('#mtb-stage .mtb-prompt')?.focus?.({preventScroll:true})}
   else mtbFrame=requestAnimationFrame(frame);
  }
 }
 frame()
}
