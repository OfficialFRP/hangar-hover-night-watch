// Structures use [x, y, width, height, artwork]. Cameras use [x, y, heading].
const courses = [
  {name:'Workshop', seconds:32, start:[94,250], pad:[855,250],
   gates:[[255,145],[480,115],[720,245]], walls:[[325,205,270,108,'hangar'],[655,340,140,70,'cargo'],[115,350,140,70,'cargo']], cameras:[[211,74,1.15,'green']], intro:'Hold in each numbered reticle to record intel, then hover over the pad. Green feeds record faster.'},
  {name:'Loading Bay', seconds:30, start:[94,405], pad:[860,100],
   gates:[[255,410],[480,80],[700,409]], walls:[[310,155,110,345,'cargo'],[545,0,100,336,'cargo'],[750,202,210,65,'hangar'],[75,55,120,145,'cargo']], cameras:[[239,199,1.52,'green'],[483,162,-1.25,'red']], intro:'Survey the loading lanes. Red cameras drain your battery while their beams track you.'},
  {name:'Crosswind', seconds:27, start:[90,110], pad:[865,410],
   gates:[[240,100],[470,378],[696,104]], walls:[[315,0,90,295,'hangar'],[530,195,109,305,'hangar'],[770,175,190,98,'tower'],[112,278,110,125,'cargo']], cameras:[[198,193,-1.4,'green'],[691,331,1.2,'red']], wind:true, intro:'Gusts push the drone sideways on this exposed service road.'},
  {name:'Rail Yard', seconds:34, start:[86,250], pad:[867,242],
   gates:[[235,125],[478,355],[716,133],[811,247]], walls:[[286,0,110,300,'train'],[560,206,108,294,'train'],[768,320,126,82,'cargo'],[95,333,130,80,'cargo']], cameras:[[440,90,1.3,'red'],[780,300,-1.25,'green']], intro:'Scan the rail sidings. Move through camera beams quickly or wait outside their sweep.'},
  {name:'Floodworks', seconds:34, start:[92,104], pad:[866,400],
   gates:[[235,123],[448,362],[684,113],[737,366]], walls:[[278,0,104,291,'water'],[503,192,120,308,'water'],[770,0,112,260,'tank'],[80,260,129,119,'tank']], cameras:[[441,210,1.6,'green'],[665,222,-1.4,'red']], intro:'Survey the reservoir and pump house. The basins and tanks are out of bounds.'},
  {name:'Relay Station', seconds:36, start:[92,392], pad:[873,98],
   gates:[[238,383],[459,119],[695,387],[724,113]], walls:[[284,187,116,313,'tower'],[523,0,119,319,'hangar'],[768,196,192,92,'tower'],[92,75,120,122,'tank']], cameras:[[449,242,1.45,'red'],[686,225,-1.3,'green'],[845,145,.65,'red']], wind:true, intro:'Map the relay network and extract through the north gate. Watch for gusts and overlapping patrols.'},
  {name:'Blackout Terminal', seconds:39, start:[85,128], pad:[871,389],
   gates:[[232,121],[446,382],[671,115],[752,371],[851,338]], walls:[[279,0,111,312,'hangar'],[504,182,106,318,'cargo'],[774,0,118,247,'tower'],[95,263,130,121,'train'],[773,438,142,62,'tank']], cameras:[[423,143,1.3,'green'],[689,227,-1.45,'red'],[845,277,1.6,'red']], intro:'Recover the terminal survey. Watch the last camera as you approach the extraction pad.'},
  {name:'Gale Warehouse', seconds:48, start:[78,246], exit:[250,156], wind:260,
   gates:[[192,245],[369,125],[542,249],[712,378],[835,250]],
   walls:[[116,127,43,70,'fan'],[142,324,55,47,'drum'],[232,202,52,56,'drum'],[251,331,72,48,'fan'],
     [289,45,48,38,'drum'],[350,221,62,45,'fan'],[365,361,43,52,'drum'],[441,93,54,43,'fan'],
     [464,303,63,41,'drum'],[528,136,54,53,'fan'],[582,55,66,47,'drum'],[596,275,56,56,'fan'],
     [647,152,56,49,'drum'],[683,447,62,37,'fan'],[742,263,56,57,'fan'],[754,100,68,38,'drum'],
     [845,351,46,53,'drum'],[882,115,52,47,'fan'],[891,326,44,52,'fan']],
   cameras:[[314,287,-1.6,'green'],[671,267,1.3,'red'],[873,72,1.3,'red']],
   intro:'Ride out strong crosswinds, scan five targets, then fly straight through the east loading door.'},
  ...chapters,
  ...northQuayMissions,
  ...orisonMissions
];

const galeWarehouseIndex = 7;
const galeWarehouseBonus = 1000;

const fleet = [
  {name:'Scout S1', color:'#8fffd2', thrust:455, battery:0, brake:9, size:17, exposure:.92, arms:10, rotor:5, windResponse:.92, desc:'Balanced handling'},
  {name:'Swift X2', color:'#ffc27d', thrust:590, battery:-3, brake:9.5, size:15, exposure:1.09, arms:8, rotor:5, windResponse:1.01, desc:'Fastest frame · shorter battery'},
  {name:'Warden L3', color:'#aebeff', thrust:395, battery:7, brake:10.5, size:18, exposure:.72, arms:13, rotor:7, windResponse:.55, desc:'Extended props · steadier in gusts'},
  {name:'Aurel G7', color:'#ffd771', thrust:414, battery:12, brake:15, size:17, exposure:.84, arms:13, rotor:7, windResponse:.21, stability:2.55, desc:'Gold endurance frame · long battery and low drift'},
  {name:'Vector B9', color:'#66caff', thrust:507, battery:5, brake:17, size:16, exposure:.78, arms:12, rotor:7, windResponse:.13, stability:2.8, desc:'Blue ducted frame · tight turns and gust resistance'},
  {name:'Kestrel N12', color:'#79ffdb', thrust:580, battery:13, brake:19, size:15, exposure:.64, arms:12, rotor:7, windResponse:.11, stability:3.1, cost:950, desc:'Stealth interceptor · compact, fast, and stable'},
  {name:'Breaker X14', color:'#ffac72', thrust:645, battery:19, brake:21, size:17, exposure:.55, arms:13, rotor:7, windResponse:.08, stability:3.4, cost:1450, desc:'Heavy rescue frame · exceptional power and endurance'},
  {name:'Onyx M15', color:'#f6f8ff', thrust:475, battery:11, brake:25, size:16, exposure:.7, arms:12, rotor:7, windResponse:.035, stability:5.8, cost:1800, onyx:true, desc:'Gloss black and white · ducted rotors, strongest braking and stability'},
  {name:'Ember E6',color:'#ff906a',thrust:468,battery:5,brake:14,size:16,exposure:.9,arms:12,rotor:7,windResponse:.6,stability:2.5,cost:325,desc:'Responsive everyday frame'},
  {name:'Harbor H8',color:'#7bead6',thrust:430,battery:8,brake:17,size:16,exposure:.86,arms:12,rotor:7,windResponse:.4,stability:2.9,cost:375,desc:'Steady handling and extra battery'},
  {name:'Nova N8',color:'#d49eff',thrust:492,battery:4,brake:15,size:16,exposure:.94,arms:12,rotor:7,windResponse:.55,stability:2.6,cost:425,desc:'Midweight sprint frame'},
  {name:'Cirrus C9',color:'#a4c7ff',thrust:450,battery:7,brake:18,size:16,exposure:.81,arms:12,rotor:7,windResponse:.32,stability:3.2,cost:475,desc:'Crosswind control and strong braking'},
  {name:'Omega XLR',color:'#ffffff',thrust:1000,battery:0,brake:100,size:19,exposure:.55,arms:15,rotor:8,windResponse:.08,stability:3,omega:true,desc:'Achievement reward · protected from obstacles and security hazards'}
];
const omegaFrameIndex = fleet.findIndex(frame => frame.omega);
const axolotlFrameIndex = fleet.push({...fleet[omegaFrameIndex],name:'Axolotl 98',color:'#78ff22',
  trail:'#63ff38',desc:'Fluorescent green signature frame · Omega-class tuning'})-1;
function normalizedSaveName(name) {
  return name.trim().replace(/\s+/g,' ').toUpperCase();
}
const omegaSettings = [
  ['seconds','Battery (seconds)',1,300,300],
  ['thrust','Thrust',1,1000,1000],
  ['brake','Braking',1,100,100],
  ['hull','Hull integrity',1,1120,1120],
  ['pulse','Pulse (% of target hull)',1,100,100],
  ['scatter','Scatter (% of target hull per volley)',1,50,50],
  ['shield','Shield recharge (seconds)',0,5,0]
];
function normalizeOmega(saved) {
  return Object.fromEntries(omegaSettings.map(([key,,min,max,initial]) => {
    const value = saved?.[key];
    return [key,Number.isFinite(value) ? Math.min(max,Math.max(min,Math.round(value))) : initial];
  }));
}
function frameAvailable(index,save = progress) {
  const frame = fleet[index];
  if (index === axolotlFrameIndex) return ['KING JAK','QUEEN MARY'].includes(normalizedSaveName(save.playerName));
  return Boolean(frame && (frame.omega ? save.completionReward === true || save.playerName.includes('XLR') :
    !frame.cost || save.ownedFrames.includes(index)));
}
const upgrades = [
  {name:'Extended battery', description:'+4 seconds per tier', cost:100, max:5},
  {name:'Motor tuning', description:'+7% thrust per tier', cost:125, max:5},
  {name:'Stabilizer', description:'Stronger braking and easier landings', cost:100, max:5}
];
const scoutIndex = 0;
const raceWinCredits = 160;
const raceFinishCredits = 50;
const achievements = [
  ['first-clear','First Extraction','Clear a mission in Story or Practice.',75,() => progress.cleared.length > 0],
  ['silent','Radio Silence','Clear a mission without using Jam.',90,flight => flight?.noJams],
  ['silent-five','Ghost Signal','Clear five different missions without using Jam.',175,() => progress.noJamClears.length >= 5],
  ['power','Power Reserve','Clear a mission with more than 40% battery remaining.',100,flight => flight?.battery > .4],
  ['clean','Clean Getaway','Clear a mission without taking camera or sentinel battery damage.',100,flight => flight?.clean],
  ['upgrade','Bench Test','Buy any drone upgrade.',50,() => progress.levels.some(tiers => tiers.some(Boolean))],
  ['max-module','Master Tuner','Reach tier 5 in any module on one drone.',200,() => progress.levels.some(tiers => tiers.includes(5))],
  ['max-frame','Fully Tuned','Reach tier 5 in all three modules on the same drone.',300,() => progress.levels.some(tiers => tiers.every(tier => tier === 5))],
  ['new-frame','Fleet Expansion','Buy a premium drone in the Hangar.',100,() => progress.ownedFrames.length > 0],
  ['first-race','First Checkered Flag','Finish all three sections of a Race.',75,() => progress.raceFinishes > 0],
  ['race-win','Beat the Rival','Win a Race.',150,() => progress.raceWins > 0],
  ['race-five','Circuit Regular','Win five Races.',250,() => progress.raceWins >= 5],
  ['case-one','Sable Freight Closed','Finish Case 01 in Story.',150,() => progress.campaignNext >= 12],
  ['case-two','North Quay Closed','Finish Case 02 in Story.',200,() => progress.campaignNext >= 24],
  ['case-three','All Accounted For','Finish Case 03 in Story.',300,() => progress.campaignNext >= 36],
  ['ten-missions','Flight Log','Clear ten different Story or Practice missions.',125,() => progress.cleared.length >= 10],
  ['twenty-missions','Veteran Pilot','Clear twenty different Story or Practice missions.',175,() => progress.cleared.length >= 20],
  ['full-map','Every Airspace','Clear all 36 Story or Practice missions.',275,() => progress.cleared.length >= courses.length],
  ['silent-dozen','Dead Air','Clear twelve different missions without Jam.',225,() => progress.noJamClears.length >= 12],
  ['power-sixty','Efficient Operator','Clear a mission with over 60% battery.',160,flight => flight?.battery > .6],
  ['battery-pack','Field Recharge','Pick up a battery pack and clear the mission.',90,flight => flight?.pack],
  ['one-percent','Last Charge','Clear a mission with less than 5% battery.',125,flight => flight?.battery < .05 && flight?.battery > 0],
  ['storm','Gust Rider','Clear a crosswind mission.',100,flight => flight?.wind],
  ['sentinel','Radar Runner','Clear a mission with a sentinel on patrol.',100,flight => flight?.sentinels],
  ['three-frames','Full Hangar','Purchase three additional drones.',150,() => progress.ownedFrames.length >= 3],
  ['all-pilots','Full Roster','Unlock every pilot through Story.',160,() => unlockedPilots().length === Object.keys(pilotUnlocks).length],
  ['clean-race','No Interference','Win a race without jamming.',125,flight => flight?.raceWin && flight.noJams],
  ['free-first','Open Skies','Clear your first Free Flight sector.',75,() => progress.freeBest >= 1],
  ['free-five','Long Haul','Clear five Free Flight sectors in one run.',175,() => progress.freeBest >= 5],
  ['free-ten','Beyond the Horizon','Clear ten Free Flight sectors in one run.',300,() => progress.freeBest >= 10],
  ['free-clean-one','Clean Takeoff','Clear a Free Flight sector without crashing.',100,event => event?.cleanSectors >= 1],
  ['free-clean-three','Steady Hands','Clear three consecutive Free Flight sectors without crashing.',250,event => event?.cleanSectors >= 3],
  ['free-clean-six','Smooth Operator','Clear six consecutive Free Flight sectors without crashing.',500,event => event?.cleanSectors >= 6],
  ['full-case-one','Freight Run','Clear the first 12 legs in one Full Flight run.',250,event => event?.fullLegs >= 12],
  ['full-case-two','Harbor Run','Clear the first 24 legs in one Full Flight run.',500,event => event?.fullLegs >= 24],
  ['full-route','Night Watch Marathon','Clear all 36 legs in one Full Flight run.',1000,event => event?.fullLegs === 36],
  ['royal-round','Opening Salvo','Win a Battle Royal round.',150,event => event?.battleMode === 'elimination' && event.roundWon],
  ['royal-match','Air Superiority','Win a Battle Royal match.',400,event => event?.battleMode === 'elimination' && event.matchWon],
  ['flag-round','Flag Secured','Win a Capture the Flag round.',150,event => event?.battleMode === 'capture' && event.roundWon],
  ['flag-match','Harbor Standard','Win a Capture the Flag match.',400,event => event?.battleMode === 'capture' && event.matchWon]
];
const pilotUnlocks = {rook:1,cipher:3,patch:2,director:1,sable:3,iman:6,reed:6,morrow:18,kade:12,vey:24,leena:24,mateo:24};
const freeFlightIndex = -2;
const fullRoutes = [
  {id:'1',label:'Case 01',start:0,end:12},
  {id:'12',label:'Cases 01 + 02',start:0,end:24},
  {id:'123',label:'Cases 01 + 02 + 03',start:0,end:36},
  {id:'2',label:'Case 02',start:12,end:24},
  {id:'3',label:'Case 03',start:24,end:36}
];
const allObstacles = [...new Set(courses.flatMap(mission => mission.walls.map(wall => wall[4])))];
const freeFlightBattery = 37;
const saveKey = 'hangar-hover-night-watch-v1';
const slotKeys = [saveKey,saveKey+'-slot-2',saveKey+'-slot-3'];
const optionsKey = saveKey+'-options';
const sessionStorageFallback = new Map();
let storageAvailable = true;
function readData(key) {
  if (sessionStorageFallback.has(key)) return sessionStorageFallback.get(key);
  try { return JSON.parse(localStorage.getItem(key)); }
  catch (error) {
    if (!(error instanceof SyntaxError)) storageAvailable = false;
    return null;
  }
}
function writeData(key,value) {
  try {
    localStorage.setItem(key,JSON.stringify(value));
    sessionStorageFallback.delete(key);
  } catch {
    storageAvailable = false;
    sessionStorageFallback.set(key,JSON.parse(JSON.stringify(value)));
  }
}
function freshProgress() {
  const modules = () => fleet.map(() => [0,0,0]);
  return {orisonExpanded:true,credits:100,cleared:[],selected:0,ownedFrames:[],activeLevels:modules(),levels:modules(),bests:{},achievements:[],noJamClears:[],raceFinishes:0,raceWins:0,fullTimes:[],fullBests:{},raceOpponent:'random',pilotFrames:{},raceTuning:{},freeBest:0,playerName:'',battleLevels:modules(),omega:normalizeOmega(),completionReward:false};
}
function loadProgress(key) {
  const saved = readData(key);
  if (!saved || !Array.isArray(saved.cleared)) return null;
  const defaults = freshProgress();
  const missionIds = list => Array.isArray(list) ? [...new Set(list.filter(index =>
    Number.isInteger(index) && index >= 0 && index < courses.length &&
    (saved.orisonExpanded || index !== 24)))] : [];
  const validCount = (value,fallback = 0) => Number.isSafeInteger(value) && value >= 0 ? value : fallback;
  // The original one-mission Orison finale occupied slot 25.
  const lastCheckpoint = saved.orisonExpanded ? courses.length : 24;
  const next = Math.min(lastCheckpoint,validCount(saved.campaignNext));
  const levels = fleet.map((_,frame) => upgrades.map(({max},index) =>
    Math.max(0,Math.min(max,Math.trunc(saved.levels?.[frame]?.[index]) || 0))));
  const activeLevels = levels.map((modules,frame) => modules.map((owned,index) => {
    const active = saved.activeLevels?.[frame]?.[index];
    return Number.isInteger(active) ? Math.max(0,Math.min(owned,active)) : owned;
  }));
  const priorRaceWin = saved.raceMatch?.defeated === true ? 1 : 0;
  const ownedFrames = Array.isArray(saved.ownedFrames) ? [...new Set(saved.ownedFrames.filter(index =>
    Number.isInteger(index) && fleet[index]?.cost))] : [];
  const playerName = cleanSaveName(saved.playerName);
  const selected = Number.isInteger(saved.selected) && fleet[saved.selected] &&
    frameAvailable(saved.selected,{ownedFrames,playerName,completionReward:saved.completionReward}) ? saved.selected : 0;
  const bests = {};
  for (const mode of ['normal','easy']) {
    bests[mode] = Object.fromEntries(Object.entries(saved.bests?.[mode] || {})
      .filter(([name,time]) => /^(?:orison-)?\d+$/.test(name) && Number.isFinite(time) && time > 0));
  }
  return {...defaults,...saved,orisonExpanded:true,levels,activeLevels,selected,ownedFrames,bests,
    playerName,fullTimes:rankFullTimes(saved.fullTimes),
    fullBests:normalizeFullBests(saved),omega:normalizeOmega(saved.omega),completionReward:saved.completionReward === true,
    battleLevels:fleet.map((_,frame) => battleModules.map((_,index) =>
      Math.min(battleTierLimit,validCount(saved.battleLevels?.[frame]?.[index])))),
    credits:validCount(saved.credits,defaults.credits),freeBest:validCount(saved.freeBest),
    cleared:missionIds(saved.cleared),noJamClears:missionIds(saved.noJamClears),
    achievements:Array.isArray(saved.achievements) ? [...new Set(saved.achievements.filter(key =>
      achievements.some(([id]) => id === key)))] : [],
    raceWins:validCount(saved.raceWins,priorRaceWin),raceFinishes:validCount(saved.raceFinishes,priorRaceWin),
    campaignNext:next,campaignCursor:Math.min(lastCheckpoint,validCount(saved.campaignCursor,next))};
}
let activeSlot = null;
let progress = freshProgress();
function saveProgress() {
  writeData(activeSlot,progress);
}
function cleanSaveName(name) {
  return typeof name === 'string' ? name.trim().slice(0,28) : '';
}
function hasKingAccess() {
  return ['KING JAK','QUEEN MARY','QUEEN AMBER','KING ZACH'].includes(
    normalizedSaveName(progress.playerName));
}
function applyKingUpgrades() {
  if (!hasKingAccess()) return;
  progress.cleared = courses.map((_,index) => index);
  progress.achievements = achievements.map(([key]) => key);
  progress.ownedFrames = fleet.flatMap((frame,index) => frame.cost ? [index] : []);
  progress.activeLevels = progress.activeLevels.map((tiers,frame) => tiers.map((tier,index) =>
    progress.levels[frame][index] < upgrades[index].max ? upgrades[index].max : tier));
  progress.levels = fleet.map(() => upgrades.map(upgrade => upgrade.max));
  progress.battleLevels = fleet.map(() => battleModules.map(() => battleTierLimit));
}
function unlockedPilots() {
  return Object.keys(pilotUnlocks).filter(key => hasKingAccess() || progress.campaignNext >= pilotUnlocks[key]);
}
function assignPilotFrames() {
  const keys = Object.keys(pilotUnlocks);
  const saved = keys.map(key => progress.pilotFrames?.[key]);
  const valid = new Set(saved).size === keys.length &&
    saved.every(index => Number.isInteger(index) && fleet[index] && !fleet[index].omega);
  if (valid && progress.rafaelLucianFramesSwapped) return false;
  if (!valid) {
    const available = fleet.flatMap((frame,index) => frame.omega ? [] : [index]);
    progress.pilotFrames = Object.fromEntries(keys.map(key =>
      [key,available.splice(Math.floor(Math.random()*available.length),1)[0]]));
  }
  const frames = progress.pilotFrames;
  [frames.patch,frames.morrow] = [frames.morrow,frames.patch];
  progress.rafaelLucianFramesSwapped = true;
  return true;
}
function assignRaceTuning() {
  const saved = progress.raceTuning;
  const tiers = Object.fromEntries(Object.keys(crew).map(key => [key,
    upgrades.map(({max},index) => {
      const value = saved?.[key]?.[index];
      return Number.isInteger(value) && value >= 0 && value <= max ? value : 1+Math.floor(Math.random()*max);
    })]));
  const changed = JSON.stringify(saved) !== JSON.stringify(tiers);
  progress.raceTuning = tiers;
  return changed;
}
function raceTiers(pilot) {
  return progress.raceTuning[pilot] ?? upgrades.map(({max}) => max);
}
const arcadeChoice = {race:'equipped',free:'equipped'};
function renderPilotFaces(container,select,keys,onChoose,decorate) {
  container.replaceChildren(...keys.map(key => {
    const button = document.createElement('button');
    button.type = 'button';
    const name = document.createElement('span');
    if (select.disabledKey === key) {
      button.disabled = true;
      button.title = 'Your current pilot';
    }
    if (key === 'equipped') {
      name.textContent = 'Equipped';
    } else if (key.startsWith('owned-')) {
      const index = Number(key.slice(6));
      const portrait = document.createElement('img');
      portrait.alt = '';
      portrait.src = (customDroneArt.get(index) ?? omegaArt).src;
      button.append(portrait);
      name.textContent = fleet[index].name;
    } else {
      const portrait = document.createElement('img');
      portrait.alt = '';
      portrait.loading = 'lazy';
      racePortrait(portrait,key,true);
      button.append(portrait);
      name.textContent = crew[key][0];
    }
    button.append(name);
    button.setAttribute('aria-pressed',String(select.value === key));
    button.addEventListener('click',() => {
      select.value = key;
      onChoose();
      container.closest('dialog')?.close();
    });
    return decorate ? decorate(button,name,key) : button;
  }));
}
function specialDroneChoices() {
  return [omegaFrameIndex,axolotlFrameIndex].filter(index =>
    progress.selected !== index && frameAvailable(index)).map(index => 'owned-'+index);
}
function battleModuleFrame(index) {
  return index === axolotlFrameIndex ? omegaFrameIndex : index;
}
function refreshRacePilotFaces() {
  const select = get('#racePilot');
  renderPilotFaces(get('#racePilotFaces'),select,['equipped',...specialDroneChoices(),...Object.keys(crew)],
    () => select.dispatchEvent(new Event('change')),
    (button,name,key) => crew[key] ? rivalDroneOption(button,name,key,get('#racePilotDroneCard')) : button);
}
function updatePilotPicker(mode,select) {
  updateHudText('#'+mode+'PilotPicker',select.selectedOptions[0] ? 'Pilot · '+select.selectedOptions[0].textContent : 'Choose pilot');
}
function arcadeOptions(mode) {
  const select = get('#'+mode+'Pilot');
  select.replaceChildren();
  const add = (value,label,disabled = false) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    option.disabled = disabled;
    select.append(option);
  };
  add('equipped','Equipped · '+fleet[progress.selected].name);
  fleet.forEach((frame,index) => {
    if (frameAvailable(index)) add('owned-'+index,frame.name);
  });
  for (const [key,mission] of Object.entries(pilotUnlocks)) {
    const unlocked = mode === 'race' || hasKingAccess() || progress.campaignNext >= mission;
    add(key,crew[key][0]+' · '+(unlocked ? fleet[progress.pilotFrames[key]].name : 'Unlock after Story '+mission),!unlocked);
  }
  select.value = arcadeChoice[mode];
  if (!select.value || select.selectedOptions[0]?.disabled) select.value = 'equipped';
  arcadeChoice[mode] = select.value;
  updatePilotPicker(mode,select);
  if (mode === 'race') refreshRacePilotFaces();
}
function arcadeLoadout(index) {
  const mode = index === -1 ? 'race' : 'free';
  const choice = arcadeChoice[mode];
  if (mode === 'race' ? Object.hasOwn(crew,choice) : unlockedPilots().includes(choice)) return {frame:progress.pilotFrames[choice],pilot:choice};
  const owned = choice.startsWith('owned-') ? Number(choice.slice(6)) : progress.selected;
  return {frame:frameAvailable(owned) ? owned : progress.selected};
}
function awardAchievements(flight) {
  let total = 0;
  const unlocked = [];
  for (const [key,title,,credits,qualifies] of achievements) {
    if (progress.achievements.includes(key) || !qualifies(flight)) continue;
    progress.achievements.push(key);
    total += credits;
    unlocked.push(title);
  }
  if (!progress.completionReward && achievements.every(([key]) => progress.achievements.includes(key))) {
    progress.completionReward = true;
    total += 2500;
    unlocked.push('Omega XLR awarded for completing all achievements');
  }
  progress.credits += total;
  if (unlocked.length) notifyAchievements(unlocked,total);
  return total;
}
let achievementTimer;
function notifyAchievements(titles,credits) {
  const toast = get('#achievementToast');
  clearTimeout(achievementTimer);
  toast.hidden = false;
  toast.textContent = (titles.length === 1 ? 'Achievement unlocked: ' : 'Achievements unlocked: ') +
    titles.join(' · ')+' · +'+credits+' CR';
  achievementTimer = setTimeout(() => {toast.hidden = true;},Math.min(10000,5200+titles.length*550));
}
function achievementMessage(bonus) {
  return bonus ? ' Achievement bonus: +' + bonus + ' CR.' : '';
}
const savedOptions = readData(optionsKey);
const options = {
  difficulty:savedOptions?.difficulty === 'easy' ? 'easy' : 'normal',
  sensitivity:Number.isFinite(savedOptions?.sensitivity) ? Math.max(50,Math.min(150,savedOptions.sensitivity)) : 100,
  sound:savedOptions?.sound === true
};
// Each mission can place one optional battery cell at [x, y].
const chargeCells = [null,[467,252],[454,270],[451,241],[707,293],[447,277],[730,283],[562,391],[440,238],[586,365],[587,346],[575,342]];
const spriteBounds = [[8, 20, 284, 260], [308, 24, 284, 252], [608, 25, 284, 249], [91, 308, 117, 284], [391, 308, 117, 284], [671, 308, 158, 284], [8, 658, 284, 184], [308, 656, 284, 188], [608, 612, 284, 276]];
const quayAtlas = new Image();
quayAtlas.src = 'assets/north-quay-drones.webp';
const omegaArt = new Image();
omegaArt.src = 'assets/omega-xlr.webp';
const onyxArt = new Image();
onyxArt.src = 'assets/onyx-m15.webp?v=3';
const sentinelArt = new Image();
sentinelArt.src = 'assets/sentinel-ring.webp';
const customDroneArt = new Map([
  [4,'vector-b9'],[7,'onyx-ring'],[8,'ember-e6'],[9,'harbor-h8'],[11,'cirrus-c9'],[axolotlFrameIndex,'axolotl-98-feather']
].map(([index,file]) => {
  const image = new Image();
  image.src = 'assets/'+file+'.webp';
  return [index,image];
}));
const clubAtlas = new Image();
clubAtlas.src = 'assets/club-drones.webp';
const storyAtlas = new Image();
storyAtlas.src = 'assets/specialty-drones.webp';
const fleetArt = new Image();
fleetArt.src = 'assets/fleet-night.webp';
const atlas = new Image();
atlas.src = 'assets/sprite-atlas.webp';
function drawSprite(surface,index,x,y,w,h) {
  if (!atlas.complete || !atlas.naturalWidth) return false;
  surface.drawImage(atlas,...spriteBounds[index],x,y,w,h);
  return true;
}

const effects = Object.fromEntries(['launch','scan','jam','drain','charge','crash','complete','throttle','brake','land','race-win'].map(name => {
  const effect = new Audio();
  effect.preload = 'none';
  effect.src = 'assets/' + name + '.wav';
  effect.volume = .64;
  return [name,effect];
}));
let soundEnabled = false;
function sound(name) {
  if (!soundEnabled || document.hidden) return;
  playFlightEffect(effects[name],name === 'scan');
}

const get = selector => document.querySelector(selector);
const canvas = get('#field canvas');
const ctx = canvas.getContext('2d');
const overlay = get('.overlay');
const action = get('#action');
const batteryMeter = get('#power meter');
const phoneLayout = window.matchMedia('(max-width: 650px), (pointer: coarse) and (max-height: 600px)');
batteryMeter.setAttribute('aria-label','Battery remaining');
const keyboard = new Set();
const brakePointers = new Set();
const stick = {pointer:null,x:0,y:0};
const courseButtons = courses.map((mission,index) => {
  const button = document.createElement('button');
  button.textContent = mission.name;
  button.addEventListener('click',() => {
    if (!canPractice(index)) return;
    reset(index);
    showPage('flight');
  });
  get('#mission-list').append(button);
  return button;
});
const frameButtons = fleet.map((frame,index) => {
  const button = document.createElement('button');
  button.className = 'frame-option';
  button.addEventListener('click',() => {
    if (state === 'flying' || state === 'paused') return;
    if (frame.cost && !progress.ownedFrames.includes(index)) {
      if (progress.credits < frame.cost) return;
      confirmPurchase(frame.name,frame.cost,() => equipFrame(index,true));
      return;
    }
    equipFrame(index,false);
  });
  return button;
});
const hangarOrder = fleet.map((frame,index) => ({frame,index})).sort((a,b) =>
  Number(Boolean(a.frame.omega))-Number(Boolean(b.frame.omega)) || (a.frame.cost || 0)-(b.frame.cost || 0));
const hangarCards = hangarOrder.map(({index}) => {
  const row = document.createElement('div');
  row.className = 'hangar-frame-card';
  row.append(frameButtons[index]);
  row.tabIndex = 0;
  row.setAttribute('aria-label',fleet[index].name+' preview');
  bindDroneStats(row,row,null,get('#hangarDroneCard'),index);
  return row;
});
const axolotlCard = hangarCards.at(-1);
get('#fleet').append(...hangarCards.slice(0,-1));
let hangarPreview = null;
function browseHangar(direction) {
  const visible = hangarOrder.filter(({index}) => index !== axolotlFrameIndex || frameAvailable(index));
  const current = visible.findIndex(({index}) => index === (hangarPreview ?? progress.selected));
  hangarPreview = visible[(current+direction+visible.length)%visible.length].index;
  renderLoadout();
}
get('#hangarPrevious').addEventListener('click',() => browseHangar(-1));
get('#hangarNext').addEventListener('click',() => browseHangar(1));
get('#hangarEquipPreview').addEventListener('click',() => frameButtons[hangarPreview ?? progress.selected].click());
function equipFrame(index,purchasing) {
  if (state === 'flying' || state === 'paused') return;
  const frame = fleet[index];
  if (frame.omega && !frameAvailable(index)) return;
  if (purchasing && frame.cost && !progress.ownedFrames.includes(index)) {
    if (progress.credits < frame.cost) return;
    progress.credits -= frame.cost;
    progress.ownedFrames.push(index);
    awardAchievements();
  }
  hangarPreview = null;
  progress.selected = index;
  saveProgress();
  reset(courseIndex,false,storyFlight);
}
const modButtons = upgrades.map((upgrade,index) => {
  const button = document.createElement('button');
  button.addEventListener('click',() => {
    const tier = progress.levels[progress.selected][index]+1;
    confirmPurchase(upgrade.name+' · Tier '+tier,upgrade.cost*tier,() => buyUpgrade(index));
  });
  const card = document.createElement('article');
  card.className = 'upgrade-option';
  const info = document.createElement('div');
  const selector = document.createElement('div');
  selector.className = 'tier-selector';
  selector.setAttribute('role','group');
  selector.setAttribute('aria-label',upgrade.name + ' active tier');
  const tiers = Array.from({length:upgrade.max+1},(_,tier) => {
    const option = document.createElement('button');
    option.textContent = tier;
    option.setAttribute('aria-label',upgrade.name + ' tier ' + tier);
    option.addEventListener('click',() => setUpgradeTier(index,tier));
    selector.append(option);
    return option;
  });
  card.append(info,selector,button);
  get('#mods').append(card);
  return {button,info,tiers};
});
let courseIndex, course, drone, elapsed, gate, landing, state, nextAction, record, airframe, stats, drained, cameraSignal, terrain;
const maxJams = 3;
const redCameraDrain = 5;
let jam, jamsLeft, scan, cellCollected;
let patrols = [];
let radarLocked = false;
let rechargePack, packCollected, rechargeFlash;
const rechargeAmount = 12;
let missionPage = 0;
const missionsPerPage = 4;
const pageButtons = [...document.querySelectorAll('[data-page]')];
let currentPage = 'menu';
let gamePage = 'story';
let easyFlight = false;
let storyLives = 3;
let storyMission = 0;
let flightProtection = 0;
let activeRoom = null;
let storyFlight = false;
let race;
let raceSection = 0;
let freeSector = 0;
let fullRun = null;
let padSecured = false;
let freeBonus = 0;
let freeCleared = 0;
let freeCleanSectors = 0;
let flightLoadout;
let rivalAngle = 0;
let tookSignalDamage = false;
const droneTrail = [];
const trailLifetime = .74;
const trailSampleInterval = 1/30;
let nextRaceCall;
let raceCallouts = 0;
let wasBraking = false;
function raceLine(group) {
  const pool = (racePilots[race.rival] || racePilots.rook)[group];
  const line = pick(pool.filter(quote => quote !== race.lastLine));
  race.lastLine = line;
  return line;
}
function validRaceSections(saved) {
  const pair = value => Array.isArray(value) && value.length === 2 && value.every(Number.isFinite);
  const coordinates = (values,count) => Array.isArray(values) && values.length >= count &&
    values.slice(0,count).every(Number.isFinite);
  return Number.isFinite(saved.finishTime) && saved.finishTime > 0 &&
    Array.isArray(saved.sections) && saved.sections.length === raceSectionCount &&
    saved.sections.every((section,index,sections) => {
      const course = section?.course;
      return course && typeof course.name === 'string' && Number.isFinite(course.seconds) && course.seconds > 0 &&
        pair(course.start) && pair(course.exit) && Array.isArray(course.gates) && course.gates.length > 0 &&
        course.gates.every(pair) && Array.isArray(course.walls) && course.walls.every(wall =>
          coordinates(wall,4) && typeof wall[4] === 'string') &&
        Array.isArray(course.cameras) && course.cameras.every(camera => coordinates(camera,3)) &&
        Math.abs(section.startTime-(index === 0 ? 0 : sections[index-1].startTime+sections[index-1].splits.at(-1))) < 1e-6 &&
        Array.isArray(section.path) && section.path.every(pair) &&
        Array.isArray(section.splits) && section.splits.length === section.path.length &&
        section.splits.length > 1 && section.splits.every((split,index) =>
          Number.isFinite(split) && (index === 0 ? split === 0 : split > section.splits[index-1])) &&
        (index !== sections.length-1 || Math.abs(saved.finishTime-section.startTime-section.splits.at(-1)) < 1e-6);
    });
}
function raceOpponents(pilot) {
  return Object.keys(crew).filter(key => key !== pilot);
}
let rivalRosterPage = 0;
function renderRaceRivals() {
  const size = Number(get('#rivalPageSize').value);
  const roster = Object.keys(crew);
  const pages = Math.ceil(roster.length/size);
  rivalRosterPage = (rivalRosterPage+pages)%pages;
  const picker = {value:progress.raceOpponent,disabledKey:arcadeLoadout(-1).pilot};
  const visible = roster.slice(rivalRosterPage*size,(rivalRosterPage+1)*size);
  closeDroneStats(get('#rivalDroneCard'));
  renderPilotFaces(get('#raceRivalFaces'),picker,visible,() => chooseRaceOpponent(picker.value),
    (button,name,key) => rivalDroneOption(button,name,key,get('#rivalDroneCard')));
  get('#rivalPrevious').hidden = get('#rivalNext').hidden = get('#rivalRosterPage').hidden = pages === 1;
  get('#rivalPrevious').disabled = get('#rivalNext').disabled = pages === 1;
  get('#rivalRosterPage').textContent = (rivalRosterPage+1)+' / '+pages;
}
function cycleRivalPage(direction) {
  if (get('#rivalPageSize').value === '12') return;
  rivalRosterPage += direction;
  renderRaceRivals();
}
get('#rivalPrevious').addEventListener('click',() => cycleRivalPage(-1));
get('#rivalNext').addEventListener('click',() => cycleRivalPage(1));
get('#rivalPageSize').addEventListener('change',() => {rivalRosterPage = 0; renderRaceRivals();});
get('#pickRandomRival').addEventListener('click',() => {
  chooseRaceOpponent('random');
  get('#raceRivalDialog').close();
});
const droneStatCards = [...document.querySelectorAll('.drone-stat-card')];
function closeDroneStats(card,restoreFocus = false) {
  const trigger = card.statTrigger;
  trigger?.setAttribute('aria-expanded','false');
  card.statTrigger = null;
  card.classList.remove('pinned');
  if (card.matches(':popover-open')) card.hidePopover();
  if (restoreFocus && trigger) {
    card.restoringFocus = true;
    trigger.focus();
    card.restoringFocus = false;
  }
}
function createStatsButton(label,card) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'show-drone-stats';
  button.textContent = 'Stats';
  button.setAttribute('aria-label',label+' stats');
  button.setAttribute('aria-controls',card.id);
  button.setAttribute('aria-expanded','false');
  return button;
}
function rivalDroneOption(button,name,key,card) {
  const index = progress.pilotFrames[key];
  const droneName = document.createElement('small');
  droneName.textContent = fleet[index].name;
  name.append(droneName);
  const row = document.createElement('div');
  row.className = 'race-rival-option';
  if (card.id === 'rivalDroneCard') button.setAttribute('aria-pressed',String(progress.raceOpponent === key));
  const details = createStatsButton(crew[key][0]+' · '+fleet[index].name,card);
  row.append(button,details);
  bindDroneStats(button,button,details,card,index,key);
  return row;
}
function renderDroneStatBars(card,index,tiers,racing,battleMode) {
  const frame = fleet[index];
  const stats = droneStats(index,tiers);
  const battery = racing ? 64+stats.battery : flightStats(index).seconds;
  const rows = [['Battery',battery,frame.omega ? 300 : 120,' s'],
    ['Thrust',stats.thrust,1000,''],['Braking',stats.brake,frame.omega ? 100 : 40,''],
    ['Landing speed',stats.landingSpeed,75,''],['Wind resistance',100*(1-Math.min(frame.windResponse,1)),100,'%'],
    ['Signal resistance',100*Math.max(0,1-frame.exposure),100,'%']];
  if (battleMode) {
    const modules = battleMode === 'player' ? progress.battleLevels[battleModuleFrame(index)] : [0,0,0];
    const omega = frame.omega ? progress.omega : null;
    rows.splice(0,rows.length,
      ['Hull',omega?.hull ?? battleHullCapacity,omega ? 1120 : defenderHullCapacity,''],
      ['Movement speed',battleMode !== 'player' ? 94 : omega ? 24+omega.thrust*.217 : 144+(frame.thrust-395)*.16,250,''],
      ['Pulse damage',omega?.pulse ?? 13+modules[0]*2,omega ? 100 : 23,omega ? '%' : ''],
      ['Charged damage',omega?.pulse ?? 31+modules[0]*5,omega ? 100 : 56,omega ? '%' : ''],
      ['Scatter per pellet',omega?.scatter ?? 7+modules[1]*2,omega ? 100 : 17,omega ? '%' : ''],
      ['Pulse recharge',pulseRecharge.pulse,.57,' s'],
      ['Charged recharge',pulseRecharge.powered,.57,' s'],
      ['Shield recharge',omega?.shield ?? 4.9-modules[2]*.32,5,' s']);
  }
  card.querySelector('.drone-stat-bars').replaceChildren(...rows.map(([name,value,max,unit]) => {
    const row = document.createElement('div');
    const label = document.createElement('span');
    const meter = document.createElement('meter');
    const number = document.createElement('b');
    label.textContent = name;
    meter.min = 0;
    meter.max = max;
    meter.value = value;
    meter.setAttribute('aria-label',name);
    number.textContent = Number(value.toFixed(2))+unit;
    row.append(label,number,meter);
    return row;
  }));
}
function bindDroneStats(hover,button,details,card,index,pilot,battleMode) {
  const show = (anchor,pin = false) => {
    for (const open of droneStatCards) closeDroneStats(open);
    card.statTrigger = pin ? (details ?? button) : null;
    card.classList.toggle('pinned',pin);
    details?.setAttribute('aria-expanded',String(pin));
    const frame = fleet[index];
    card.querySelector('strong').textContent = frame.name;
    const update = () => renderDroneStatBars(card,index,pilot ? raceTiers(pilot) : progress.activeLevels[index],Boolean(pilot),battleMode);
    update();
    const tuning = card.querySelector('fieldset');
    if (tuning) {
      tuning.hidden = !pin;
      tuning.replaceChildren(tuning.querySelector('legend'),...upgrades.map(({name,max},module) => {
        const label = document.createElement('label');
        const select = document.createElement('select');
        label.textContent = name;
        select.setAttribute('aria-label',name+' tier');
        select.replaceChildren(...Array.from({length:max+1},(_,tier) => new Option('Tier '+tier,tier)));
        select.value = progress.raceTuning[pilot][module];
        select.addEventListener('change',() => {
          progress.raceTuning[pilot][module] = Number(select.value);
          if (race?.rival === pilot) applyRivalTuning(race);
          saveProgress();
          update();
        });
        label.append(select);
        return label;
      }));
    }
    drawDronePreview(card.querySelector('canvas'),frame,2);
    card.showPopover();
    const rect = anchor.getBoundingClientRect();
    const {offsetWidth:width,offsetHeight:height} = card;
    card.style.left = clamp(rect.left,8,window.innerWidth-width-8)+'px';
    const top = rect.bottom+height+13 <= window.innerHeight ? rect.bottom+5 : rect.top-height-5;
    card.style.top = clamp(top,8,window.innerHeight-height-8)+'px';
  };
  hover.addEventListener('pointerenter',event => {
    if (event.pointerType === 'mouse' && !card.statTrigger) show(button);
  });
  hover.addEventListener('pointerleave',() => {if (!card.statTrigger) closeDroneStats(card);});
  hover.addEventListener('focusin',() => {if (!card.statTrigger && !card.restoringFocus) show(button);});
  hover.addEventListener('focusout',event => {
    if (!card.statTrigger && !hover.contains(event.relatedTarget)) closeDroneStats(card);
  });
  details?.addEventListener('click',() => {
    if (card.statTrigger === details) closeDroneStats(card);
    else show(details,true);
  });
  if (details) return;
  // A stationary press opens the Hangar preview on touch screens.
  let timer, origin, opened = false;
  hover.addEventListener('pointerdown',event => {
    opened = false;
    if (event.pointerType !== 'touch') return;
    origin = [event.clientX,event.clientY];
    timer = setTimeout(() => {opened = true; show(button,true);},450);
  });
  hover.addEventListener('pointermove',event => {
    if (origin && Math.hypot(event.clientX-origin[0],event.clientY-origin[1]) > 10) clearTimeout(timer);
  });
  for (const type of ['pointerup','pointercancel','pointerleave']) {
    hover.addEventListener(type,() => {clearTimeout(timer); origin = null;});
  }
  hover.addEventListener('click',event => {
    if (!opened || !event.detail) return;
    opened = false;
    event.preventDefault();
    event.stopPropagation();
  },true);
  hover.addEventListener('contextmenu',event => {if (origin || opened) event.preventDefault();});
}
for (const card of droneStatCards) {
  card.querySelector('button').addEventListener('click',() => closeDroneStats(card,true));
  card.closest('dialog')?.addEventListener('close',() => closeDroneStats(card));
}
window.addEventListener('resize',() => droneStatCards.forEach(card => closeDroneStats(card)));
document.addEventListener('pointerdown',event => {
  for (const card of droneStatCards) {
    if (card.statTrigger && !card.contains(event.target) && !card.statTrigger.contains(event.target)) closeDroneStats(card);
  }
});
document.addEventListener('keydown',event => {
  const card = droneStatCards.find(item => item.matches(':popover-open'));
  if (event.key === 'Escape' && card) {
    event.preventDefault();
    closeDroneStats(card,true);
  }
});
function applyRivalTuning(match) {
  const index = progress.pilotFrames[match.rival];
  const tuned = droneStats(index,raceTiers(match.rival));
  const factor = clamp(1-(tuned.thrust-560)*.00022-(tuned.brake-20)*.002,.86,1.13);
  match.battery = match.sections[0].course.seconds+tuned.battery;
  const ratio = factor/(match.tunePace ?? 1);
  if (ratio === 1) return;
  let finishTime = 0;
  match.sections = match.sections.map(section => {
    const startTime = finishTime;
    const splits = section.splits.map(split => split*ratio);
    finishTime += splits.at(-1);
    return {...section,startTime,splits};
  });
  match.finishTime = finishTime;
  match.tunePace = factor;
}
function chooseRaceOpponent(key) {
  progress.raceOpponent = key;
  selectRace(true);
}
function selectRace(force = false) {
  const loadout = arcadeLoadout(-1);
  const opponents = raceOpponents(loadout.pilot);
  const chosen = opponents.includes(progress.raceOpponent) ? progress.raceOpponent : 'random';
  progress.raceOpponent = chosen;
  if (!race && progress.raceMatch) {
    const saved = progress.raceMatch;
    const frame = fleet[progress.pilotFrames?.[saved.rival]] || fleet.find(frame => frame.name === saved.frame?.name);
    if (frame && !frame.omega && opponents.includes(saved.rival)) {
      race = validRaceSections(saved) ? {...saved,frame} :
        generateRace(fleet[progress.selected],null,null,saved.rival,frame);
      if (race.paceVersion !== 2) {
        race = {...race,paceVersion:2,finishTime:race.finishTime*rivalPace,
          sections:race.sections.map(section => ({...section,startTime:section.startTime*rivalPace,
            splits:section.splits.map(split => split*rivalPace)}))};
      }
      race.defeated = saved.defeated === true;
      progress.raceMatch = race;
      saveProgress();
    }
  }
  if (force === true || !race || race.defeated || !opponents.includes(race.rival) ||
      (chosen !== 'random' && chosen !== race.rival)) {
    const alternatives = opponents.filter(key => key !== race?.rival);
    const opponent = chosen === 'random' ? pick(alternatives.length ? alternatives : opponents) : chosen;
    race = generateRace(fleet[loadout.frame],race?.rival,race?.sections[0].course.name,opponent);
    progress.raceMatch = race;
    saveProgress();
  }
  applyRivalTuning(race);
  const [name,role] = crew[race.rival];
  racePortrait(get('#racePortrait'),race.rival);
  get('#racePortrait').alt = name;
  get('#raceSpeaker').textContent = name + ' · ' + role;
  get('#raceQuote').textContent = '“' + raceLine(0) + '”';
  get('#raceTitle').textContent = 'Three-section race';
  get('#raceMatch').textContent = 'Rival drone: ' + race.frame.name + ' · 3 sections · ' + raceWinCredits + ' CR win / ' + raceFinishCredits + ' CR finish';
  reset(-1);
  showPage('race');
}
function concludeRace(cleared,message) {
  const time = race.finishTime;
  const won = cleared && elapsed < time;
  const reward = cleared && !race.defeated ? (won ? raceWinCredits : raceFinishCredits) : 0;
  if (reward) progress.raceFinishes++;
  if (reward && won) progress.raceWins++;
  if (won) race.defeated = true;
  progress.credits += reward;
  progress.raceMatch = race;
  const bonus = awardAchievements({raceWin:won});
  saveProgress();
  state = won ? 'won' : 'lost';
  renderHangar();
  sound(won ? 'race-win' : cleared ? 'complete' : 'crash');
  const quote = cleared ? raceLine(won ? 4 : 3) : '';
  const score = cleared ? 'Your time ' + elapsed.toFixed(2) + ' s · Rival ' + time.toFixed(2) + ' s.' : message + ' Rival target ' + time.toFixed(2) + ' s.';
  const payout = reward ? ' +' + reward + ' CR.' : '';
  menu(won ? 'Race won' : cleared ? 'Rival wins' : 'Run ended',score+payout+achievementMessage(bonus)+(quote ? ' “'+quote+'”' : ''),
    won ? 'New matchup' : 'Race same rival',won ? selectRace : () => reset(-1,true));
  get('#backToRacePilots').hidden = false;
}

const storyCases = [['#caseOne',0],['#caseTwo',12],['#caseThree',24]];
const caseIntros = {
  0: {title:'Case 01 · Sable Freight',location:'Sable Freight calibration workshop',
    src:'assets/case-01-sable-freight.webp',alt:'The drone workshop opens onto rows of freight trailers under amber loading lights.'},
  12: {title:'Case 02 · North Quay',location:'Decommissioned ferry terminal',
    src:'assets/case-02-north-quay.webp',alt:'A shuttered ferry warehouse and empty loading ramp overlook the harbor at night.'},
  24: {title:'Case 03 · The Orison',location:'Aboard the rescue launch alongside the Orison',
    src:'assets/case-03-the-orison.webp',alt:'The freighter Orison towers over the rescue launch in rough water before dawn.'}
};
const caseFour = {
  title:'Case 04 · No Entry',
  location:'Under Construction',
  src:'assets/case-04-no-entry.webp',
  alt:'Safety cones and yellow caution tape block a basement corridor with signs reading No Entry, No Drone Zone, Restricted Area, and Under Construction.'
};
let caseFourOpen = false;
let storyLines = [];
let lineIndex = 0;
let sceneTitle;
let afterDialogue;
let lastLineAction;
let storyBoard = null;

function caseIntroScene(intro) {
  return [[null,intro.location,null,{...intro,caseIntro:true}]];
}
function briefingScene(index) {
  const [chapter,speaker,line] = campaignBriefs[index];
  return {title:'Case 0'+(Math.floor(index/12)+1)+' · '+chapter+' / '+courses[index].name,lines:[[speaker,line]]};
}
function storyBoardEntries() {
  return Array.from({length:courses.length+1},(_,index) => {
    const intro = caseIntros[index];
    const reveal = campaignReveals[index];
    return [
      ...(reveal ? reveal.lines.map((_,line) => ({...reveal,index,line,kind:'reveal'})) : []),
      ...(intro ? [{title:intro.title,lines:caseIntroScene(intro),index,line:0,kind:'intro'}] : []),
      ...(index < courses.length ? [{...briefingScene(index),index,line:0,kind:'briefing'}] : [])
    ];
  }).flat();
}
function openStoryBoard() {
  if (storyBoard) return;
  const entries = storyBoardEntries();
  const matchingLine = entries.findIndex(entry => entry.lines === storyLines && entry.line === lineIndex);
  const currentMission = entries.findIndex(entry => entry.index === campaignPosition() && entry.title === sceneTitle);
  storyBoard = {entries,position:Math.max(0,matchingLine >= 0 ? matchingLine : currentMission)};
  renderStory();
  get(get('#boardNext').disabled ? '#boardPrevious' : '#boardNext').focus();
}
function closeStoryBoard() {
  exitStoryFullscreen();
  storyBoard = null;
  renderStory();
  get('#openStoryBoard').focus();
}
function moveStoryBoard(direction) {
  storyBoard.position = clamp(storyBoard.position+direction,0,storyBoard.entries.length-1);
  renderStory();
}
function boardEntryUnlocked(entry) {
  return entry.index === courses.length ? hasKingAccess() || progress.campaignNext >= courses.length
    : canPractice(entry.index);
}
function continueFromStoryBoard() {
  const entry = storyBoard.entries[storyBoard.position];
  if (!boardEntryUnlocked(entry)) return;
  closeStoryBoard();
  progress.campaignCursor = entry.index;
  saveProgress();
  if (entry.kind === 'reveal') {
    presentCampaignReveal(entry.index,entry.line);
  } else if (entry.kind === 'intro') {
    startBriefing(entry.index);
  } else {
    openStoryFlightDeck(entry.index);
  }
}

function campaignPosition() {
  return Math.min(progress.campaignCursor ?? progress.campaignNext ?? 0,courses.length);
}
function selectStoryMission(index) {
  if (!courses[index] || !canPractice(index)) return;
  progress.campaignCursor = index;
  saveProgress();
  startBriefing(index);
}
function renderStory() {
  const entry = storyBoard?.entries[storyBoard.position];
  const preview = caseFourOpen && !entry;
  const lines = entry?.lines || (preview ? caseIntroScene(caseFour) : storyLines);
  const slide = entry?.line ?? (preview ? 0 : lineIndex);
  const title = entry?.title || (preview ? caseFour.title : sceneTitle);
  const [speaker,dialogue,link,illustration] = lines[slide];
  get('#page-story').classList.toggle('story-board-open',Boolean(entry));
  const heading = get('#storyTitle');
  const caseName = /^Case 0[123] · (Sable Freight|North Quay|The Orison)$/.exec(title)?.[1];
  if (caseName) {
    const name = document.createElement('strong');
    name.textContent = caseName;
    heading.replaceChildren(title.slice(0,-caseName.length),name);
  } else heading.textContent = title;
  get('#openStoryBoard').setAttribute('aria-pressed',Boolean(entry));
  get('#storyBoardNav').hidden = !entry;
  get('#storyCampaignNav').hidden = Boolean(entry) || preview;
  get('.story-mission-picker').hidden = Boolean(entry) || preview;
  get('#restartStory').hidden = Boolean(entry) || preview;
  get('#caseFour').setAttribute('aria-pressed',String(preview));
  get('#boardPrevious').hidden = get('#boardNext').hidden = !entry;
  if (entry) {
    get('#boardPrevious').disabled = storyBoard.position === 0;
    get('#boardNext').disabled = storyBoard.position === storyBoard.entries.length-1;
    get('#boardStep').textContent = (storyBoard.position+1)+' / '+storyBoard.entries.length;
    const unlocked = boardEntryUnlocked(entry);
    get('#boardResume').disabled = !unlocked;
    get('#boardResume').textContent = unlocked ? 'Resume here' : 'Checkpoint locked';
  }
  const position = campaignPosition();
  const shownCase = storyLines === campaignReveals[12].lines ? 0 :
    storyLines === campaignReveals[24].lines ? 1 : Math.min(2,Math.floor(position/12));
  storyCases.forEach(([selector,first],index) => {
    const button = get(selector);
    button.setAttribute('aria-pressed',String(!entry && !preview && index === shownCase));
    button.disabled = !hasKingAccess() && (progress.campaignNext || 0) < first;
  });
  const picker = get('#storyMission');
  if (!entry) picker.replaceChildren(...courses.flatMap((mission,index) => {
    if (!canPractice(index)) return [];
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = String(index+1).padStart(2,'0') + ' · ' + mission.name;
    return [option];
  }));
  picker.value = position < courses.length ? String(position) : '';
  const image = get('#portrait');
  image.hidden = !speaker && !illustration;
  const scene = get('.story-scene');
  scene.classList.toggle('credits-scene',!speaker && !illustration);
  scene.classList.toggle('team-scene',Boolean(illustration && !speaker));
  scene.classList.toggle('case-intro',Boolean(illustration?.caseIntro));
  scene.classList.toggle('case-teaser',preview);
  if (speaker) {
    const [name,role,portrait] = crew[speaker];
    const variant = speaker === 'rook' && title.includes('Sable’s Signature') ? 7 : portrait;
    image.src = illustration?.src || crewPortraitUrl('crew-' + (lines.length > 1 && variant < 8 ? 'expression-' : '') + variant);
    image.alt = illustration?.alt || name + ', ' + role;
    get('#speaker').textContent = name + ' · ' + role;
  } else {
    get('#speaker').textContent = '';
    if (illustration) {
      image.src = illustration.src;
      image.alt = illustration.alt;
    }
  }
  const dialogueNode = get('#dialogue');
  dialogueNode.textContent = dialogue;
  get('#storyCopy').scrollTop = 0;
  if (link) {
    const website = document.createElement('a');
    website.href = link;
    website.textContent = link;
    website.rel = 'noopener noreferrer';
    website.target = '_blank';
    dialogueNode.append(document.createElement('br'),website);
  }
  if (!speaker && dialogueNode.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    dialogueNode.getAnimations().forEach(animation => animation.cancel());
    dialogueNode.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:'ease-out'});
  }
  get('#storyStep').textContent = (lineIndex+1) + ' / ' + storyLines.length;
  get('#storyBack').disabled = lineIndex === 0;
  get('#storyNext').textContent = lineIndex < storyLines.length-1 ? 'Continue' : lastLineAction;
}
function presentScene(title,lines,label,callback,slide = 0) {
  caseFourOpen = false;
  storyBoard = null;
  sceneTitle = title;
  storyLines = lines;
  lineIndex = slide;
  lastLineAction = label;
  afterDialogue = callback;
  showPage('story');
}
function startBriefing(index,showCaseIntro = true) {
  const intro = caseIntros[index];
  if (intro && showCaseIntro) {
    presentScene(intro.title,caseIntroScene(intro),'Continue to briefing',
      () => startBriefing(index,false));
    return;
  }
  const {title,lines} = briefingScene(index);
  presentScene(title,lines,'Open flight deck',() => openStoryFlightDeck(index));
}
function openStoryFlightDeck(index) {
  reset(index,false,true);
  showPage('flight');
}
function presentCampaignReveal(index,slide = 0) {
  const {title,lines} = campaignReveals[index];
  presentScene(title,lines,index === courses.length ? 'Mission select' : index === 12 ? 'Open Case 02' : index === 24 ? 'Open Case 03' : 'Next chapter',() => {
    if (index === courses.length) {showPage('missions'); return;}
    progress.campaignRevealed = index;
    saveProgress();
    startBriefing(index);
  },slide);
}
function resumeCampaign() {
  caseFourOpen = false;
  const index = campaignPosition();
  if (campaignReveals[index] && (index === courses.length || progress.campaignRevealed !== index)) {
    presentCampaignReveal(index);
  } else if (storyFlight && storyMission === index && (state === 'ready' || state === 'paused' || state === 'flying' || state === 'lost')) {
    showPage('flight');
  } else {
    startBriefing(index);
  }
}

function showPage(page) {
  closeDroneStats(get('#hangarDroneCard'));
  if (currentPage === 'story' && page !== 'story') exitStoryFullscreen();
  if (currentPage === 'battle' && page !== 'battle') {pauseBattle(); exitBattleFullscreen();}
  if (currentPage === 'flight' && page !== 'flight') exitFlightFullscreen();
  if (page !== 'flight' && state === 'flying') togglePause();
  currentPage = page;
  const tabPage = page === 'missions' ? 'story' : page === 'flight' ?
    fullRun ? 'full' : courseIndex === freeFlightIndex ? 'free' : courseIndex === -1 ? 'race' : 'story' : page;
  pageButtons.forEach(button => {
    const selected = button.dataset.page === tabPage;
    button.setAttribute('aria-pressed',selected);
    get('#page-' + button.dataset.page).hidden = button.dataset.page !== page;
  });
  get('#page-flight').hidden = page !== 'flight';
  get('#page-missions').hidden = page !== 'missions';
  if (page === 'flight') {hud(); flightNeedsRender = true;}
  if (page === 'story') renderStory();
  if (page === 'hangar') {
    hangarPreview = null;
    renderLoadout();
    if (document.activeElement?.matches('[data-page=hangar]')) get('#hangarGallery').focus({preventScroll:true});
  }
  if (page === 'race' || page === 'free') arcadeOptions(page);
  if (page === 'race' && race) renderRaceRivals();
  if (page === 'full') renderFullFlight();
  if (page === 'free') get('#freeRecord').textContent = 'Best: '+progress.freeBest+' sectors';
  if (page === 'characters') renderCharacterFiles();
  if (page === 'battle') renderBattleSetup();
  if (page === 'upgrades') renderBattleModules();
  syncGameMusic();
  if (page === 'missions') {
    missionPage = Math.max(0,Math.floor(courseIndex/missionsPerPage));
    renderMissionPage();
  }
}
function canPractice(index) {
  return hasKingAccess() || progress.cleared.includes(index) || index === (progress.campaignNext || 0) || index === campaignPosition();
}
function renderMissionPage() {
  const last = Math.ceil(courses.length/missionsPerPage)-1;
  courseButtons.forEach((button,index) => {
    button.hidden = Math.floor(index/missionsPerPage) !== missionPage;
    button.textContent = String(index+1).padStart(2,'0') + '  ' + courses[index].name + (progress.cleared.includes(index) ? '  ✓' : '');
    button.disabled = !canPractice(index);
    if (button.disabled) button.textContent += ' · Locked';
    button.setAttribute('aria-pressed',index === courseIndex);
  });
  get('#missionPage').textContent = (missionPage+1) + ' / ' + (last+1);
  get('#prevMission').disabled = missionPage === 0;
  get('#nextMission').disabled = missionPage === last;
}
function activateJam() {
  if (currentPage !== 'flight' || state !== 'flying' || jam > 0 || jamsLeft === 0) return;
  if (courseIndex !== freeFlightIndex) jamsLeft--;
  jam = 2.5;
  sound('jam');
}


function setUpgradeTier(index,tier) {
  const frame = progress.selected;
  if (state === 'flying' || state === 'paused' || tier > progress.levels[frame][index]) return;
  progress.activeLevels[frame][index] = tier;
  saveProgress();
  refreshLoadout();
}
const purchaseDialog = get('#purchaseDialog');
let purchaseAction;
function confirmPurchase(label,cost,onYes) {
  if (purchaseDialog.open || progress.credits < cost) return;
  get('#purchaseDetail').textContent = label+' · '+cost+' CR';
  purchaseAction = onYes;
  purchaseDialog.returnValue = '';
  purchaseDialog.showModal();
}
purchaseDialog.addEventListener('close',() => {
  const commit = purchaseAction;
  purchaseAction = undefined;
  if (purchaseDialog.returnValue === 'yes') commit?.();
});
function renderBattleModules() {
  get('#battleMods').replaceChildren(...battleModules.map((module,index) => {
    const frame = battleModuleFrame(progress.selected);
    const owned = progress.battleLevels[frame][index];
    const cost = module.cost*(owned+1);
    const card = document.createElement('article');
    card.className = 'upgrade-option';
    const info = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = module.name+' · Tier '+owned;
    const description = document.createElement('small');
    description.textContent = module.description;
    info.append(title,description);
    const button = document.createElement('button');
    button.textContent = owned === battleTierLimit ? 'Maxed' : 'Upgrade · '+cost+' CR';
    button.disabled = !battleUnlocked() || owned >= battleTierLimit || progress.credits < cost ||
      state === 'flying' || state === 'paused' || Boolean(battle && !battle.result);
    button.addEventListener('click',() => confirmPurchase(module.name+' · Tier '+(owned+1),cost,() => {
      if (state === 'flying' || state === 'paused' || progress.credits < cost ||
          progress.battleLevels[frame][index] !== owned || (battle && !battle.result)) return;
      progress.credits -= cost;
      progress.battleLevels[frame][index]++;
      saveProgress();
      renderHangar();
      get('#purchaseStatus').textContent = module.name+' upgraded on '+fleet[progress.selected].name+'.';
    }));
    card.append(info,button);
    return card;
  }));
}
function buyUpgrade(index) {
  const modules = progress.levels[progress.selected];
  const upgrade = upgrades[index];
  const cost = upgrade.cost * (modules[index]+1);
  if (state === 'flying' || state === 'paused' || modules[index] >= upgrade.max || progress.credits < cost) return;
  progress.credits -= cost;
  modules[index]++;
  const bonus = awardAchievements();
  setUpgradeTier(index,modules[index]);
  get('#purchaseStatus').textContent = upgrade.name + ' installed on ' + fleet[progress.selected].name + '. ' + progress.credits + ' credits left.' + achievementMessage(bonus);
}
function droneStats(index,tiers) {
  const frame = fleet[index];
  if (frame.omega) return {...progress.omega,landingSpeed:38};
  const [battery,motors,stabilizer] = tiers;
  return {battery:frame.battery+battery*4,thrust:frame.thrust*(1+.07*motors),
    brake:frame.brake+2*stabilizer,landingSpeed:38+6*stabilizer};
}
function flightStats(index,pilot,racing = false) {
  const tiers = racing ? raceTiers(pilot) : pilot ? [0,0,0] : progress.activeLevels[index];
  const tuned = droneStats(index,tiers);
  return {...tuned,seconds:tuned.seconds ?? Math.round((course.seconds+tuned.battery)*(easyFlight ? 1.3 : 1))};
}
const omegaInputs = omegaSettings.map(([key,label,min,max]) => {
  const field = document.createElement('label');
  const input = document.createElement('input');
  field.textContent = label;
  input.type = 'number';
  input.min = min;
  input.max = max;
  input.step = 1;
  input.inputMode = 'numeric';
  input.addEventListener('change',() => {
    if (state === 'flying' || state === 'paused' || battle) return;
    const value = Number.isFinite(input.valueAsNumber) ? input.valueAsNumber : progress.omega[key];
    progress.omega = normalizeOmega({...progress.omega,[key]:value});
    saveProgress();
    reset(courseIndex,false,storyFlight);
  });
  field.append(input);
  get('#omegaFields').append(field);
  return [key,input];
});
function refreshLoadout() {
  const index = flightLoadout?.frame ?? progress.selected;
  airframe = fleet[index];
  stats = flightStats(index,flightLoadout?.pilot,courseIndex === -1);
  renderHangar();
}
function updateWallet() {
  updateHudText('#wallet',progress.credits.toLocaleString()+' CR');
  updateHudText('#freeWallet',progress.credits.toLocaleString()+' CR');
}
function renderHangar() {
  if (frameAvailable(axolotlFrameIndex)) {
    if (!axolotlCard.isConnected) get('#fleet').append(axolotlCard);
  } else {
    axolotlCard.remove();
    if (hangarPreview === axolotlFrameIndex) hangarPreview = null;
  }
  const active = state === 'flying' || state === 'paused';
  renderAchievements();
  renderBattleModules();
  get('#campaign').textContent = progress.cleared.length + ' / ' + courses.length + ' missions cleared';
  renderLoadout();
  get('#upgradeTitle').textContent = fleet[progress.selected].name + ' upgrades';
  get('#funds').textContent = progress.credits.toLocaleString() + ' credits';
  updateWallet();
  get('#loadoutName').textContent = fleet[progress.selected].name;
  get('#unequipDrone').hidden = progress.selected === 0;
  get('#unequipDrone').disabled = active;
  const equippedFrame = fleet[progress.selected];
  const equipped = flightStats(progress.selected);
  get('#loadoutStats').textContent = equipped.seconds + ' s battery · ' + Math.round(equipped.thrust) +
    ' thrust · ' + equipped.brake.toFixed(1) + ' braking';
  get('#omegaSettings').hidden = !equippedFrame.omega;
  if (equippedFrame.omega) get('#omegaSettings h3').textContent = equippedFrame.name+' tuning · shared Omega-class settings';
  get('#standardUpgrades').hidden = Boolean(equippedFrame.omega);
  get('#omegaFields').disabled = active || Boolean(battle);
  for (const [key,input] of omegaInputs) input.value = progress.omega[key];
  get('#purchaseStatus').textContent = active ? 'Finish or restart the mission to change your loadout.' : '';
  frameButtons.forEach((button,index) => {
    const frame = fleet[index];
    const selected = index === progress.selected;
    const locked = !frameAvailable(index);
    button.disabled = active || (locked && (frame.omega || progress.credits < frame.cost));
    button.setAttribute('aria-pressed',selected);
    const price = frame.cost ? '<small class="drone-price'+(locked ? '' : ' purchased')+'">'+frame.cost.toLocaleString()+' CR</small>' : '';
    button.innerHTML = '<strong>'+frame.name+'</strong><small>'+frame.desc+'</small><span>'+
      (selected ? '✓ EQUIPPED' : locked ? (frame.omega ? 'COMPLETE ALL ACHIEVEMENTS' : 'UNLOCK') : 'EQUIP')+'</span>'+price;
  });
  modButtons.forEach(({button,info,tiers},index) => {
    const upgrade = upgrades[index];
    const level = progress.levels[progress.selected][index];
    const cost = upgrade.cost * (level+1);
    const equipped = progress.activeLevels[progress.selected][index];
    info.innerHTML = '<strong>' + upgrade.name + '</strong><small>' + upgrade.description + '</small><span>Active ' + equipped + ' · Owned through ' + level + '</span>';
    tiers.forEach((option,tier) => {
      option.disabled = active || equippedFrame.omega || tier > level;
      option.setAttribute('aria-pressed',tier === equipped);
    });
    const shortfall = cost - progress.credits;
    button.textContent = level === upgrade.max ? 'Maxed' : shortfall > 0 ? 'Need ' + shortfall + ' CR more' : 'Buy next tier · ' + cost + ' CR';
    button.setAttribute('aria-label',upgrade.name + ': ' + button.textContent);
    button.disabled = active || equippedFrame.omega || level >= upgrade.max || progress.credits < cost;
  });
}

function renderAchievements() {
  get('#achievementCount').textContent = progress.achievements.length + ' / ' + achievements.length + ' unlocked';
  get('#achievementList').replaceChildren(...achievements.map(([key,title,description,credits]) => {
    const item = document.createElement('li');
    const earned = progress.achievements.includes(key);
    item.classList.toggle('earned',earned);
    const name = document.createElement('strong');
    name.textContent = title;
    const goal = document.createElement('p');
    goal.textContent = description;
    const award = document.createElement('span');
    award.textContent = (earned ? 'Earned' : 'Locked') + ' · ' + credits + ' CR';
    item.append(name,goal,award);
    return item;
  }));
}

function bestKey() {
  return (course.sea ? 'orison-' : '') + courseIndex;
}
function storedBest() {
  const key = bestKey();
  if (easyFlight) return progress.bests.easy?.[key] || 0;
  return progress.bests.normal?.[key] ||
    (activeSlot === saveKey && !progress.ignoreLegacyBests ? Number(readData('hangar-hover-best-' + key)) || 0 : 0);
}
function clearInputs() {
  keyboard.clear();
  const brakeIds = [...brakePointers];
  brakePointers.clear();
  for (const pointer of brakeIds) {
    if (brakeButton.hasPointerCapture(pointer)) brakeButton.releasePointerCapture(pointer);
  }
  centerJoystick();
  brakeButton.classList.remove('held');
}
function menu(title, message, label, callback) {
  get('#headline').textContent = title;
  get('#brief').textContent = message;
  action.textContent = label;
  overlay.classList.toggle('arcade-launch',state === 'ready' && courseIndex < 0);
  nextAction = callback;
  get('#backToRacePilots').hidden = true;
  overlay.hidden = false;
  flightNeedsRender = true;
}
function crewPortraitUrl(name) {
  const updated = /^crew-(?:expression-)?[123]$|^crew-(?:full-)?12$/.test(name);
  return 'assets/' + name + '.webp' + (updated ? '?v=2' : '');
}
function racePortrait(image,key,thumbnail = false) {
  const [, ,portrait] = crew[key];
  const name = 'crew-' + (portrait < 8 ? 'expression-' : '') + portrait;
  image.src = thumbnail ? 'assets/roster-' + portrait + '.webp' : crewPortraitUrl(name);
  image.decoding = 'async';
}
function drawRaceLoadout() {
  const preview = get('#playerRacerDrone');
  if (courseIndex !== -1 || flightLoadout?.pilot || !airframe) return;
  const surface = preview.getContext('2d');
  surface.clearRect(0,0,96,96);
  surface.save();
  surface.translate(48,48);
  surface.scale(2,2);
  paintDrone(surface,airframe,.45);
  surface.restore();
}
function configureRaceHud() {
  const racing = courseIndex === -1;
  get('#raceDuel').hidden = !racing;
  get('#power').hidden = racing;
  if (!racing) return;
  const pilot = flightLoadout?.pilot;
  const portrait = get('#playerRacerPortrait');
  portrait.hidden = !pilot;
  get('#playerRacerDrone').hidden = Boolean(pilot);
  if (pilot) racePortrait(portrait,pilot);
  else drawRaceLoadout();
  racePortrait(get('#rivalRacerPortrait'),race.rival);
  updateHudText('#playerRacerName',pilot ? crew[pilot][0] : 'Custom pilot');
  updateHudText('#playerRacerFrame',airframe.name);
  updateHudText('#rivalRacerName',crew[race.rival][0]);
  updateHudText('#rivalRacerFrame',race.frame.name);
}
function accessibleCourse(source) {
  if (!easyFlight) return source;
  let obstacles = 0;
  return {...source,walls:source.walls.filter(([x,y,width,height]) =>
    x < 48 || x+width > 912 || y === 0 || y+height >= 500 ||
    width > 280 || height > 245 || ++obstacles%4 !== 0)};
}
function reset(index, fly = false, chapterFlight = false, run = null, retry = false) {
  flightProtection = retry ? 1 : 0;
  if (!retry) storyLives = 3;
  storyMission = index;
  activeRoom = {};
  fullRun = run;
  padSecured = false;
  storyFlight = chapterFlight;
  courseIndex = index;
  flightLoadout = index < 0 ? arcadeLoadout(index) : null;
  freeSector = freeBonus = freeCleared = freeCleanSectors = 0;
  easyFlight = options.difficulty === 'easy';
  raceSection = 0;
  rivalAngle = 0;
  course = accessibleCourse(run ? fullFlightCourse(courses[index]) : index === freeFlightIndex ? generateFreeSector() : index === -1 ? race.sections[0].course : courses[index]);
  nextRaceCall = 3;
  raceCallouts = 0;
  wasBraking = false;
  get('#raceLive').hidden = index >= 0 && !run;
  if (run) updateHudText('#raceLive','Leg '+(index-run.start+1)+' / '+run.count+' · '+course.name);
  if (index === freeFlightIndex) get('#raceLive').textContent = 'Sector 1 · '+course.name;
  if (index === -1) get('#raceLive').textContent = crew[race.rival][0] + ' · “' + raceLine(0) + '”';
  const [x,y] = course.start;
  drone = {x,y,vx:0,vy:0,angle:0};
  elapsed = gate = landing = drained = 0;
  tookSignalDamage = false;
  droneTrail.length = 0;
  cameraSignal = '';
  radarLocked = false;
  patrols = planPatrols();
  rechargePack = planRechargePack();
  rechargeFlash = 0;
  packCollected = false;
  jam = scan = 0;
  jamsLeft = maxJams;
  cellCollected = false;
  terrain = paintTerrain();
  record = index < 0 ? 0 : storedBest();
  clearInputs();
  state = fly ? 'flying' : 'ready';
  flightNeedsRender = true;
  refreshLoadout();
  configureRaceHud();
  get('#freeWallet').hidden = index !== freeFlightIndex;
  if (index === freeFlightIndex) updateWallet();
  if (fly) {
    sound('launch');
    overlay.hidden = true;
    action.blur();
  } else {
    const warning = (patrols.length || index === -1) ? ' Sentinels chase on radar lock. Break line of sight or use Jam.' : '';
    const recharge = rechargePack ? ' Fly through the battery pack for a top-up.' : '';
    const pilot = flightLoadout?.pilot ? crew[flightLoadout.pilot][0]+' · '+airframe.name+'. ' : '';
    const challenge = index === galeWarehouseIndex && !run ?
      ' +1,000 CR bonus: Scout S1, all upgrades at 0, no crashes.' : '';
    menu(course.name,pilot+course.intro+warning+recharge+challenge,'Launch drone',() => reset(index,true,storyFlight,run));
  }
}
function finish(won, message, collision = false) {
  if (!won && collision) {
    if (courseIndex === freeFlightIndex) {
      activeRoom.crashed = true;
      respawnArcadeDrone();
      updateHudText('#raceLive','Sector '+(freeSector+1)+' · Sector credits forfeited');
      return;
    }
    if (fullRun?.hits > 0) {
      fullRun.hits--;
      respawnArcadeDrone();
      updateHudText('#raceLive','Leg '+(courseIndex-fullRun.start+1)+' / '+fullRun.count+' · Hits left '+fullRun.hits);
      return;
    }
  }
  if (!won && storyFlight) {
    storyLives--;
    if (storyLives > 0) {
      reset(storyMission,true,true,null,true);
      sound('crash');
      return;
    }
  }
  if (fullRun) {
    const run = fullRun;
    const total = run.elapsed + elapsed;
    state = won ? 'won' : 'lost';
    clearInputs();
    const rankable = won;
    if (won) {
      const finishTime = Math.round(total*100)/100;
      const previous = progress.fullBests[run.id];
      const improved = previous > 0 && finishTime < previous;
      if (!previous || improved) progress.fullBests[run.id] = finishTime;
      const payout = 500+(improved ? 1000 : 0);
      progress.credits += payout;
      const bonus = awardAchievements({fullLegs:run.start === 0 ? run.count : 0});
      if (payout || bonus) saveProgress();
      if (payout) message += ' +500 CR for completing the challenge.'+(improved ? ' +1,000 CR for a new personal best.' : '');
      message += achievementMessage(bonus);
    }
    renderHangar();
    sound(won ? 'complete' : 'crash');
    const title = won ? 'Full Flight complete' : 'Full Flight ended';
    menu(title,message+' Total time '+formatFullTime(total)+'.',
      rankable ? 'Record time' : 'Full Flight setup',rankable ? () => recordFullFlight(total,run) : () => showPage('full'));
    return;
  }
  if (courseIndex === -1) {
    if (won) concludeRace(true,message);
    else respawnRacer();
    return;
  }
  if (courseIndex === freeFlightIndex) {
    state = 'lost';
    clearInputs();
    sound('crash');
    menu('Free Flight ended',message+' Sectors cleared: '+freeCleared+'. '+freeBonus+' CR earned.','Free Flight setup',() => showPage('free'));
    return;
  }
  state = won ? 'won' : 'lost';
  sound(won ? 'complete' : 'crash');
  if (won && (!record || elapsed < record)) {
    record = elapsed;
    const mode = easyFlight ? 'easy' : 'normal';
    (progress.bests[mode] ??= {})[bestKey()] = record;
  }
  if (won) {
    const firstClear = !progress.cleared.includes(courseIndex);
    const payout = firstClear ? 150 : 50;
    const earnedGaleBonus = courseIndex === galeWarehouseIndex && storyLives === 3 &&
      airframe === fleet[scoutIndex] && progress.activeLevels[scoutIndex].every(tier => tier === 0);
    if (firstClear) progress.cleared.push(courseIndex);
    progress.credits += payout + (earnedGaleBonus ? galeWarehouseBonus : 0);
    if (storyFlight) {
      progress.campaignCursor = courseIndex+1;
      progress.campaignNext = Math.max(progress.campaignNext || 0,courseIndex+1);
      if (progress.campaignRevealed === courseIndex+1) delete progress.campaignRevealed;
    }
    const noJams = jamsLeft === maxJams;
    if (noJams && !progress.noJamClears.includes(courseIndex)) progress.noJamClears.push(courseIndex);
    const bonus = awardAchievements({noJams,battery:remainingBattery(),clean:!tookSignalDamage,pack:packCollected || cellCollected,wind:Boolean(course.wind),sentinels:patrols.length>0});
    saveProgress();
    message += ' +' + payout + ' credits.';
    if (earnedGaleBonus) message += ' +1,000 CR for a crash-free Gale Warehouse clear with stock Scout S1.';
    message += achievementMessage(bonus);
  }
  renderHangar();
  const hasNext = won && courseIndex < courses.length - 1;
  if (won && storyFlight) {
    const reveal = campaignReveals[courseIndex+1];
    const title = hasNext ? (courseIndex === 11 ? 'Case 01 closed' : courseIndex === 23 ? 'Case 02 closed' : 'Intel secured') : 'MISSION ACCOMPLISHED';
    menu(title,message,reveal ? (hasNext ? 'Chapter reveal' : 'Epilogue') : 'Next briefing',resumeCampaign);
  } else {
    menu(won ? (course.exit ? 'Intel secured' : 'Touchdown!') : 'Flight ended',
      message,won ? 'Mission select' : 'Fly again',
      () => {
        if (won) showPage('missions');
        else reset(storyFlight ? storyMission : courseIndex,true,storyFlight);
      });
  }
}
function togglePause() {
  if (state === 'paused') {
    state = 'flying';
    overlay.hidden = true;
    action.blur();
  } else if (state === 'flying') {
    clearInputs();
    state = 'paused';
    menu('Flight paused','Your battery timer is paused.','Resume',togglePause);
  }
}
const pressed = (...keys) => keys.some(key => keyboard.has(key));
const clamp = (value,min,max) => Math.max(min,Math.min(value,max));
// Flight physics. Steering changes velocity, so the drone drifts after release.
// Ease toward the shortest turn and keep heading while idle.
function easeNose(angle,target,dt) {
  const difference = target-angle;
  const turn = Math.atan2(Math.sin(difference),Math.cos(difference));
  if (Math.abs(turn) < .006) return target;
  const maxStep = 5.3*dt;
  return angle+clamp(turn*(1-Math.exp(-7.4*dt)),-maxStep,maxStep);
}
function turnNose(angle,dx,dy,dt) {
  return dx || dy ? easeNose(angle,Math.atan2(dx,-dy),dt) : angle;
}
function update(dt) {
  elapsed += dt;
  flightProtection = Math.max(0,flightProtection-dt);
  const protectedDrone = airframe.omega || flightProtection > 0;
  jam = Math.max(0,jam-dt);
  rechargeFlash = Math.max(0,rechargeFlash-dt);
  const dx = clamp(+pressed('ArrowRight','d') - +pressed('ArrowLeft','a') + stick.x,-1,1);
  const dy = clamp(+pressed('ArrowDown','s') - +pressed('ArrowUp','w') + stick.y,-1,1);
  const diagonal = Math.max(1,Math.hypot(dx,dy));
  const braking = pressed(' ') || brakePointers.size > 0;
  if (braking && !wasBraking) sound('brake');
  wasBraking = braking;
  flightAudio(Math.hypot(drone.vx,drone.vy),Boolean(dx || dy),braking,true);
  if (courseIndex === -1) {
    const rival = rivalPosition(race,elapsed);
    if (rival) rivalAngle = easeNose(rivalAngle,rival[2],dt);
    if (elapsed >= nextRaceCall && raceCallouts < 4) {
      nextRaceCall += 3.2;
      raceCallouts++;
      const ahead = rival && (raceSection > rival[3] || (raceSection === rival[3] && drone.x >= rival[0]));
      get('#raceLive').textContent = crew[race.rival][0] + ' · “' + raceLine(ahead || raceCallouts % 2 === 0 ? 1 : 2) + '”';
    }
  }
  const gust = course.wind ? (course.wind === true ? 120 : course.wind) * airframe.windResponse * (easyFlight ? .46 : 1) : 0;
  const profile = course.windPattern;
  const wind = gust * Math.sin(elapsed*(profile?.frequency ?? 2.3)+(profile?.phase ?? 0));
  const crosswind = course.exit || course.quay ? gust*(profile?.lateral ?? .76)*Math.sin(elapsed*1.47+.8) : 0;
  const restricted = !protectedDrone && radarLocked && jam === 0;
  const damping = braking ? stats.brake : ((dx || dy) ? 1.9 : airframe.stability || 1.9);
  const drag = Math.exp(-(damping+(restricted ? 2.1 : 0))*dt);
  const steering = stats.thrust * (restricted ? .32 : 1);
  drone.vx = (drone.vx + (dx * steering / diagonal + wind) * dt) * drag;
  drone.vy = (drone.vy + (dy * steering / diagonal + crosswind) * dt) * drag;
  const previousX = drone.x;
  const previousY = drone.y;
  drone.x += drone.vx * dt;
  drone.y += drone.vy * dt;
  const radius = airframe.size;
  const strikes = course.walls.filter(wall => touchesStructure(wall,drone.x,drone.y,radius));
  if (strikes.length) {
    if (protectedDrone) {
      bounceOff(strikes[0],previousX,previousY,true);
    } else if (strikes.some(wall => !isPadded(wall[4])) || !bounceOff(strikes[0],previousX,previousY)) {
      return finish(false,'The drone hit an obstacle. Brake before tight turns.',true);
    }
  }
  const insideDoor = ([center,height]) => Math.abs(drone.y-center) < height/2-radius;
  const east = activeRoom.east?.opening || (flightExitReady() && course.exit);
  const west = activeRoom.west?.opening;
  const doorOpen = east && insideDoor(east);
  const westOpen = west && insideDoor(west);
  const edgeX = clamp(drone.x,westOpen ? -Infinity : radius,doorOpen ? Infinity : 960-radius);
  const edgeY = clamp(drone.y,radius,500-radius);
  if (drone.x !== edgeX || drone.y !== edgeY) {
    if (!protectedDrone) return finish(false,'The drone hit the perimeter.',true);
    if (drone.x !== edgeX) drone.vx *= -.36;
    if (drone.y !== edgeY) drone.vy *= -.36;
    drone.x = edgeX;
    drone.y = edgeY;
  }
  const {x,y,vx,vy} = drone;
  if (westOpen && x <= 0) return revisitRoom(activeRoom.west,y-west[0],false);
  if (doorOpen && x >= 960 && activeRoom.east) return revisitRoom(activeRoom.east,y-east[0],true);
  drone.angle = turnNose(drone.angle,dx,dy,dt);
  while (droneTrail.length && elapsed-droneTrail[0].time >= trailLifetime) droneTrail.shift();
  const lastTrailPoint = droneTrail.at(-1);
  if (Math.hypot(vx,vy) > 10 && (!lastTrailPoint || elapsed-lastTrailPoint.time >= trailSampleInterval)) {
    droneTrail.push({x,y,time:elapsed});
  }
  // Use the strongest visible signal so overlapping red beams do not stack.
  const previousSignal = cameraSignal;
  cameraSignal = '';
  for (const [index,camera] of (course.cameras || []).entries()) {
    if ((camera[3] === 'red' && (protectedDrone || jam > 0)) || !inBeam(camera,index,x,y)) continue;
    cameraSignal = camera[3];
    if (cameraSignal === 'red') break;
  }
  const underThreat = previousSignal === 'red' || radarLocked;
  for (const patrol of patrols) updatePatrol(patrol,x,y,dt);
  radarLocked = !protectedDrone && jam === 0 && patrols.some(patrol => patrol.pursuing && inPatrolRadar(patrol,x,y));
  if (radarLocked || cameraSignal === 'red') {
    tookSignalDamage = true;
    if (!underThreat) sound('drain');
    drained += (radarLocked ? 7 : redCameraDrain) * airframe.exposure * dt * (easyFlight ? .5 : 1);
  }
  const cell = chargeCells[courseIndex];
  const chargeSpent = elapsed + drained;
  if (cell && !cellCollected && chargeSpent >= 4 && Math.hypot(x-cell[0],y-cell[1]) < 21) {
    drained -= 4;
    cellCollected = true;
    sound('charge');
  }
  collectRechargePack(x,y);
  const target = course.gates[gate];
  const onTarget = target && Math.hypot(x-target[0],y-target[1]) < (easyFlight ? 36 : 29);
  scan = onTarget ? scan + dt*(cameraSignal === 'green' ? 1.6 : 1) : 0;
  if (onTarget && (storyFlight || fullRun || courseIndex < 0 || scan >= .24)) {
    gate++;
    scan = 0;
    if (courseIndex === freeFlightIndex && gate > (activeRoom.rewardedMarkers || 0)) {
      activeRoom.rewardedMarkers = gate;
      drained -= 2;
      rechargeFlash = 1.2;
    }
    sound('scan');
  }
  if (flightProtection === 0 && elapsed + drained >= stats.seconds) {
    return finish(false, radarLocked ? 'Battery depleted under patrol radar. Break line of sight or use Jam.' : cameraSignal === 'red' ? 'Battery depleted under a red camera. Break its line of sight.' : 'Battery depleted. Press R or fly again.');
  }
  if (course.exit && (!course.pad || padSecured)) {
    if (doorOpen && x >= 960) {
      if (fullRun && courseIndex+1 < fullRun.end) enterNewRoom(advanceFullFlight);
      else if (fullRun) finish(true,'You cleared all '+fullRun.count+' legs of this route.');
      else if (courseIndex === freeFlightIndex) enterNewRoom(advanceFreeSector);
      else if (courseIndex === -1 && raceSection < race.sections.length-1) enterNewRoom(advanceRaceSection);
      else finish(true,(course.sea ? 'Rescue route confirmed in ' : 'Warehouse cleared in ') + elapsed.toFixed(1) + ' seconds.');
    }
    return;
  }
  const [px,py] = course.pad;
  const steady = gate === course.gates.length && Math.hypot(x-px,y-py) < (easyFlight ? 36 : 29) &&
    Math.hypot(vx,vy) < stats.landingSpeed + (easyFlight ? 15 : 0);
  landing = steady ? landing + dt : 0;
  if (landing >= 0.65) {
    sound('land');
    if (fullRun) {
      padSecured = true;
      updateHudText('#raceLive','Pad secured · Fly through the east exit');
    } else finish(true,'Targets recorded and drone extracted in ' + elapsed.toFixed(1) + ' seconds.');
  }
}
function fullFlightCount() {
  const availableLegs = hasKingAccess() ? courses.length : Math.min(courses.length,(progress.campaignNext || 0)+1);
  return Math.floor(availableLegs/12)*12;
}
function fullFlightCourse(source) {
  if (source.exit || !source.pad) return source;
  const [padX,padY] = source.pad;
  const padCandidates = [source.pad];
  for (let dy=-100;dy<=100;dy+=10) {
    for (let dx=-100;dx<=100;dx+=10) padCandidates.push([padX+dx,padY+dy]);
  }
  padCandidates.sort(([x,y],[a,b]) => (x-padX)**2+(y-padY)**2-(a-padX)**2-(b-padY)**2);
  const pad = padCandidates.find(([x,y]) => x>=40 && x<=915 && y>=40 && y<=460 &&
    !source.walls.some(wall => touchesStructure(wall,x,y,27))) || source.pad;
  const candidates = Array.from({length:37},(_,index) => 70+10*index)
    .sort((a,b) => Math.abs(a-pad[1])-Math.abs(b-pad[1]));
  const clear = candidates.find(y => !source.walls.some(wall =>
    wall[0]+wall[2] > 909 && y >= wall[1]-24 && y <= wall[1]+wall[3]+24));
  return {...source,pad,exit:[clear ?? pad[1],122],
    intro:'Record every marker, land on the pad, then continue through the east exit.'};
}
function flightExitReady() {
  return gate === course.gates.length && (!fullRun || !course.pad || padSecured);
}
function startFullFlight(fly = false,routeId = fullRun?.id) {
  const available = fullFlightCount();
  const route = fullRoutes.find(({id}) => id === routeId) ||
    fullRoutes.find(({start,end}) => start === 0 && end === available);
  if (!route || route.end > available) return;
  reset(route.start,fly,false,{...route,count:route.end-route.start,elapsed:0,hits:3,
    drone:fleet[progress.selected].name});
  showPage('flight');
}
function advanceFullFlight() {
  fullRun.elapsed += elapsed;
  drained += elapsed;
  courseIndex++;
  if (courseIndex%12 === 0) {
    fullRun.hits += 3;
    if (fullRun.start === 0 && awardAchievements({fullLegs:courseIndex})) {
      saveProgress();
      updateWallet();
    }
  }
  course = accessibleCourse(fullFlightCourse(courses[courseIndex]));
  elapsed = landing = jam = 0;
  padSecured = cellCollected = false;
  jamsLeft = maxJams;
  moveToNextSector();
  updateHudText('#raceLive','Leg '+(courseIndex-fullRun.start+1)+' / '+fullRun.count+' · '+course.name);
}
function formatFullTime(seconds) {
  const centiseconds = Math.round(seconds*100);
  return [Math.floor(centiseconds/6000),Math.floor(centiseconds/100)%60,centiseconds%100]
    .map(part => String(part).padStart(2,'0')).join(':');
}
function rankFullTimes(entries) {
  const valid = (Array.isArray(entries) ? entries : [])
    .filter(entry => typeof entry?.name === 'string' && Number.isFinite(entry.seconds) && entry.seconds > 0)
    .map(entry => ({name:cleanSaveName(entry.name) || 'Pilot',seconds:entry.seconds,
      route:entry.route ?? '123',drone:cleanSaveName(entry.drone) || 'Drone unknown'}))
    .sort((a,b)=>a.seconds-b.seconds);
  return fullRoutes.flatMap(({id}) => valid.filter(entry => entry.route === id).slice(0,13));
}
function normalizeFullBests(saved) {
  const ranked = rankFullTimes(saved.fullTimes);
  return Object.fromEntries(fullRoutes.map(({id}) => {
    const best = saved.fullBests?.[id] ?? (id === '123' ? saved.fullBest : undefined);
    return [id,Number.isFinite(best) && best > 0 ? best : ranked.find(entry => entry.route === id)?.seconds || 0];
  }));
}
function renderFullFlight() {
  const count = fullFlightCount();
  updateHudText('#fullAccess',count ? count/12+' / '+courses.length/12+' full cases unlocked.' :
    'Unlock all 12 missions in Case 01 to start Full Flight.');
  get('#fullFlyNow').disabled = get('#fullFly').disabled = count === 0;
  const picker = get('#fullRoute');
  const chosen = picker.value;
  picker.replaceChildren(...fullRoutes.filter(({end}) => end <= count).map(({id,label}) => new Option(label,id)));
  if ([...picker.options].some(option => option.value === chosen)) picker.value = chosen;
  get('#fullWorkshopDrone').textContent = 'Equipped drone · '+fleet[progress.selected].name;
  const leaderboard = get('#fullTimesRoute');
  const previousRoute = leaderboard.value;
  leaderboard.replaceChildren(...fullRoutes.map(({id,label}) => new Option(label,id)));
  leaderboard.value = previousRoute || fullRoutes.find(({start,end}) => start === 0 && end === count)?.id || '1';
  renderFullTimes();
}
function renderFullTimes() {
  const route = fullRoutes.find(({id}) => id === get('#fullTimesRoute').value);
  const times = progress.fullTimes.filter(entry => entry.route === route.id);
  get('#fullTimes').replaceChildren(...Array.from({length:13},(_,index) => {
    const item = document.createElement('li');
    const entry = times[index];
    const time = document.createElement('strong');
    const details = document.createElement('span');
    time.textContent = formatFullTime(entry?.seconds ?? 0);
    details.textContent = entry ? entry.name+' · '+route.label+' · '+entry.drone : '—';
    item.append(time,details);
    return item;
  }));
}
const fullNameDialog = get('#fullNameDialog');
let fullTimeToRecord;
function recordFullFlight(seconds,run) {
  fullTimeToRecord = {seconds,route:run.id,drone:run.drone};
  fullNameDialog.returnValue = '';
  get('#fullName').value = progress.playerName;
  fullNameDialog.showModal();
  get('#fullName').focus();
}
fullNameDialog.addEventListener('close',() => {
  const result = fullTimeToRecord;
  fullTimeToRecord = undefined;
  if (fullNameDialog.returnValue !== 'record' || !result) return;
  progress.fullTimes = rankFullTimes([...progress.fullTimes,{...result,name:get('#fullName').value}]);
  saveProgress();
  showPage('full');
  get('#fullTimesRoute').value = result.route;
  renderFullTimes();
  get('#fullTimesDialog').showModal();
});
function leaveFlight() {
  const destination = fullRun ? 'full' : courseIndex === -1 ? 'race' :
    courseIndex === freeFlightIndex ? 'free' : storyFlight ? 'story' : 'missions';
  state = 'lost';
  clearInputs();
  flightAudio(0,false,false,false);
  if (destination === 'story') {
    storyFlight = false;
    resumeCampaign();
  } else showPage(destination);
  renderHangar();
}
function returnToTitle() {
  leaveFlight();
  openMenu();
  get('#mainMenu').hidden = true;
  get('#startScreen').hidden = false;
  setScoreMusic(false);
  get('#touchStart').focus();
}
function generateFreeSector(wasWindy = false) {
  const theme = pick(courses);
  const district = {name:theme.name,props:allObstacles,y:[250,250,250,250].map(y => y+randomBetween(-85,85)),
    wind:!wasWindy && Math.random()<.38 ? pick([85,120,175,230]) : 0};
  const {course:sector} = generateRaceSection(district,freeSector);
  sector.seconds = freeFlightBattery;
  if (district.wind) sector.windPattern = {frequency:randomBetween(1.15,3),phase:randomBetween(0,Math.PI*2),
    lateral:randomBetween(-.9,.9)};
  sector.sea = Boolean(theme.sea);
  sector.quay = Boolean(theme.quay);
  sector.sentinels = Math.random()<.24 ? 2 : Math.random()<.65 ? 1 : 0;
  while (sector.cameras.length < 2) {
    const [x,y] = pick(sector.gates);
    sector.cameras.push([x-44,y-34,.8,Math.random()<.72 ? 'red' : 'green']);
  }
  sector.intro = 'Clear four checkpoints and exit east. Each recording box adds 2 seconds of battery. Crashes cost the current sector’s credit reward. Unlimited Jams have a short cooldown.';
  return sector;
}
function advanceFreeSector(previous) {
  freeSector++;
  freeCleared = freeSector;
  progress.freeBest = Math.max(progress.freeBest,freeCleared);
  const payout = previous.crashed ? 0 : freeCleared >= 20 ? 20 : 10;
  progress.credits += payout;
  freeCleanSectors = previous.crashed ? 0 : freeCleanSectors+1;
  const bonus = awardAchievements({cleanSectors:freeCleanSectors});
  freeBonus += payout + bonus;
  saveProgress();
  updateWallet();
  course = accessibleCourse(generateFreeSector(Boolean(course.wind)));
  moveToNextSector();
  get('#raceLive').textContent = 'Sector '+(freeSector+1)+' · '+course.name+(payout ? ' · +'+payout+' CR' : ' · Previous sector credits forfeited')+achievementMessage(bonus);
}
function respawnArcadeDrone() {
  flightProtection = 1;
  const [x,y] = course.start;
  drone = {x,y,vx:0,vy:0,angle:0};
  gate = scan = landing = jam = 0;
  padSecured = false;
  resetRoomVisuals();
  patrols = planPatrols();
  clearInputs();
  sound('crash');
}
function respawnRacer() {
  flightProtection = 1;
  const [x,y] = course.start;
  drone = {x,y,vx:0,vy:0,angle:0};
  drained = -elapsed;
  jam = 0;
  tookSignalDamage = false;
  moveToNextSector(false);
  rechargeFlash = 1.1;
  clearInputs();
  updateHudText('#raceLive','Respawned · Section '+(raceSection+1)+' / '+raceSectionCount);
  sound('crash');
}
function advanceRaceSection() {
  raceSection++;
  course = accessibleCourse(race.sections[raceSection].course);
  moveToNextSector();
  get('#raceLive').textContent = 'Section ' + (raceSection+1) + ' / ' + raceSectionCount + ' · ' + course.name;
}
function westOpening([center,height]) {
  const radius = airframe.size;
  const offsets = Array.from({length:501},(_,i) => i%2 ? -(i+1)/2 : i/2);
  const entryCenter = offsets.map(offset => center+offset).find(y =>
    y >= height/2 && y <= 500-height/2 && !course.walls.some(([x,top,width,depth]) =>
      x < radius*2+5 && top < y+height/2 && top+depth > y-height/2));
  if (entryCenter !== undefined) return [entryCenter,height];
  // Keep the full opening clear on maps whose structures reach the entry wall.
  course = {...course,walls:course.walls.filter(([x,top,width,depth]) =>
    x >= radius*2+5 || top >= center+height/2 || top+depth <= center-height/2)};
  return [center,height];
}
function portalSpawn([center,height],offset,eastbound) {
  const radius = airframe.size;
  const limit = Math.max(0,height/2-radius-.5);
  return {x:eastbound ? radius+2 : 958-radius,y:center+clamp(offset,-limit,limit),
    vx:clamp(drone.vx,-115,115),vy:drone.vy*.25,angle:drone.angle};
}
function saveRoom() {
  Object.assign(activeRoom,{course,courseIndex,raceSection,freeSector,gate,scan,padSecured,
    packCollected,cellCollected,patrols,rechargePack});
}
function enterNewRoom(advance) {
  saveRoom();
  const previous = activeRoom;
  const offset = drone.y-course.exit[0];
  activeRoom = {};
  advance(previous);
  const opening = westOpening(previous.course.exit);
  activeRoom.west = {opening,room:previous};
  previous.east = {opening:previous.course.exit,room:activeRoom};
  drone = portalSpawn(opening,offset,true);
  terrain = paintTerrain();
}
function revisitRoom(link,offset,eastbound) {
  saveRoom();
  activeRoom = link.room;
  ({course,courseIndex,raceSection,freeSector,gate,scan,padSecured,
    packCollected,cellCollected,patrols,rechargePack} = activeRoom);
  drone = portalSpawn(eastbound ? activeRoom.west.opening : activeRoom.east.opening,offset,eastbound);
  landing = 0;
  resetRoomVisuals();
  terrain = paintTerrain();
  if (fullRun) updateHudText('#raceLive','Leg '+(courseIndex-fullRun.start+1)+' / '+fullRun.count+' · '+course.name);
  else if (courseIndex === freeFlightIndex) updateHudText('#raceLive','Sector '+(freeSector+1)+' · '+course.name);
  else if (courseIndex === -1) updateHudText('#raceLive','Section '+(raceSection+1)+' / '+raceSectionCount+' · '+course.name);
}
function resetRoomVisuals() {
  droneTrail.length = 0;
  cameraSignal = '';
  radarLocked = false;
}
function moveToNextSector(transitionSound = true) {
  gate = scan = landing = 0;
  resetRoomVisuals();
  patrols = planPatrols();
  rechargePack = planRechargePack();
  packCollected = cellCollected = false;
  if (transitionSound) sound('scan');
}
function planRechargePack() {
  const anchors = [course.gates[Math.floor(course.gates.length/2)],course.start];
  const offsets = [[-54,0],[54,0],[0,52],[0,-52],[-48,47],[48,-47],[46,46],[-46,-46]];
  for (const [ax,ay] of anchors) {
    for (const [ox,oy] of offsets) {
      const x = ax+ox, y = ay+oy;
      if (x < 40 || x > 920 || y < 48 || y > 445) continue;
      if (course.walls.some(wall => touchesStructure(wall,x,y,37))) continue;
      if (course.gates.some(([gx,gy]) => Math.hypot(x-gx,y-gy)<49)) continue;
      if (course.pad && Math.hypot(x-course.pad[0],y-course.pad[1])<82) continue;
      const cell = chargeCells[courseIndex];
      if (cell && Math.hypot(x-cell[0],y-cell[1])<45) continue;
      return [x,y];
    }
  }
  return null;
}
function collectRechargePack(x,y) {
  if (!rechargePack || packCollected) return;
  const [px,py] = rechargePack;
  const spent = elapsed+drained;
  if (spent < 2 || Math.hypot(x-px,y-py) >= 24) return;
  drained -= Math.min(rechargeAmount,spent);
  packCollected = true;
  rechargeFlash = 1.2;
  sound('charge');
}
const patrolRadius = 66;
function planPatrols() {
  const count = course.sentinels ?? ((courseIndex+1)%3 === 0 ? (courseIndex >= 14 ? 2 : 1) : 0);
  if (!count) return [];
  const patrolGates = count === 1 ? [1] : [1,course.gates.length-2];
  return patrolGates.map((gateIndex,index) => {
    const [gx,gy] = course.gates[gateIndex];
    const candidates = [[-46,-36],[46,36],[-44,37],[44,-37],[0,42],[0,-42],[0,0]];
    const [ox,oy] = candidates.find(([ox,oy]) =>
      [-20,-10,0,10,20].every(dy => {
        const x = gx+ox, y = gy+oy+dy;
        return x > 35 && x < 925 && y > 35 && y < 465 &&
          !course.walls.some(wall => touchesStructure(wall,x,y,13));
      })) || [0,0];
    const x = gx+ox, y = gy+oy;
    const amplitude = [-20,-10,0,10,20].every(dy =>
      !course.walls.some(wall => touchesStructure(wall,x,y+dy,13))) ? 20 : 0;
    return {x,y,homeX:x,homeY:y,amplitude,phase:index*Math.PI,heading:index*Math.PI,angle:0,pursuing:false};
  });
}
function patrolPosition(patrol) {
  return [patrol.x,patrol.y,patrol.heading];
}
function inPatrolRadar(patrol,x,y) {
  const dx = x-patrol.x, dy = y-patrol.y;
  const angle = Math.atan2(dy,dx)-patrol.heading;
  const reach = patrol.pursuing ? 104 : patrolRadius;
  if (Math.hypot(dx,dy) > reach || Math.cos(angle) < .48) return false;
  for (let t=.12;t<1;t+=.12) if (blockedAt(patrol.x+dx*t,patrol.y+dy*t)) return false;
  return true;
}
function updatePatrol(patrol,x,y,dt) {
  if (patrol.pursuing) patrol.heading = Math.atan2(y-patrol.y,x-patrol.x);
  patrol.pursuing = jam === 0 && inPatrolRadar(patrol,x,y);
  const phase = elapsed*1.4+patrol.phase;
  const targetX = patrol.pursuing ? x : patrol.homeX;
  const targetY = patrol.pursuing ? y : patrol.homeY+patrol.amplitude*Math.sin(phase);
  const dx = targetX-patrol.x, dy = targetY-patrol.y;
  const distance = Math.hypot(dx,dy);
  const step = Math.min(Math.max(0,distance-(patrol.pursuing ? 33 : 0)),(patrol.pursuing ? 121 : 74)*dt);
  if (!patrol.pursuing) patrol.heading = phase;
  if (!step) {
    patrol.angle = turnNose(patrol.angle,0,0,dt);
    return;
  }
  const nextX = patrol.x+dx/distance*step;
  const nextY = patrol.y+dy/distance*step;
  if (nextX < 14 || nextX > 946 || nextY < 14 || nextY > 486 ||
      course.walls.some(wall => touchesStructure(wall,nextX,nextY,11))) {
    patrol.angle = turnNose(patrol.angle,0,0,dt);
    return;
  }
  patrol.angle = turnNose(patrol.angle,dx,dy,dt);
  patrol.x = nextX;
  patrol.y = nextY;
}
function sensorFieldGradient(surface,x,y,range,color,muted = false) {
  const beam = surface.createRadialGradient(x,y,0,x,y,range);
  beam.addColorStop(0,color+(muted ? '2f' : '69'));
  beam.addColorStop(.48,color+(muted ? '18' : '38'));
  beam.addColorStop(1,color+'00');
  return beam;
}
function drawPatrol(patrol) {
  const [x,y,phase] = patrolPosition(patrol);
  const muted = jam > 0;
  const color = muted ? '#ba8eff' : patrol.pursuing ? '#ff637c' : '#ffad67';
  ctx.save();
  const range = patrol.pursuing ? 104 : patrolRadius;
  const cone = sensorFieldGradient(ctx,x,y,range,color,muted);
  ctx.fillStyle = ctx.strokeStyle = cone;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x,y);
  const rays = phoneLayout.matches ? 10 : 20;
  const rayStep = phoneLayout.matches ? 7 : 4;
  for (let ray=0;ray<=rays;ray++) {
    const angle = phase-1.07+ray*2.14/rays;
    let reach = range;
    for (let distance=rayStep;distance<reach;distance+=rayStep) {
      if (!blockedAt(x+Math.cos(angle)*distance,y+Math.sin(angle)*distance)) continue;
      reach = distance;
      break;
    }
    ctx.lineTo(x+Math.cos(angle)*reach,y+Math.sin(angle)*reach);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.translate(x,y);
  ctx.rotate(patrol.angle);
  if (sentinelArt.complete && sentinelArt.naturalWidth) {
    ctx.drawImage(sentinelArt,-18,-18,36,36);
  } else {
    circle(0,0,16);
    ctx.fillStyle = '#1b2432';
    ctx.fill();
  }
  circle(0,0,17.5);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.fillRect(-3,-13,6,2);
  ctx.restore();
  label(muted ? 'JAMMED' : patrol.pursuing ? 'PURSUIT' : 'SENTINEL',x,y-23,color,10);
}
const beamReach = 155;
const beamWidth = .34;
function beamHeading(camera,index) {
  return camera[2] + .85*Math.sin(elapsed*1.3+index*1.8);
}
function inBeam(camera,index,x,y) {
  const dx = x-camera[0], dy = y-camera[1];
  const delta = Math.atan2(dy,dx)-beamHeading(camera,index);
  if (Math.hypot(dx,dy) > beamReach || Math.cos(delta) < Math.cos(beamWidth)) return false;
  // Sample the short sightline so a solid structure can shield the drone.
  for (let t=.08;t<1;t+=.08) {
    const sx = camera[0]+dx*t, sy = camera[1]+dy*t;
    if (blockedAt(sx,sy)) return false;
  }
  return true;
}
function circle(x,y,r, surface = ctx) {
  surface.beginPath();
  surface.arc(x,y,r,0,Math.PI*2);
}
function label(content,x,y,color = '#d7e9ee',size = 14) {
  ctx.fillStyle = color;
  ctx.font = 'bold ' + size + 'px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(content,x,y);
}
// Canvas artwork is drawn to scale with the actual collision geometry.
function cornerRadius(w,h,type) {
  return Math.min(w,h) * (type === 'fan' || type === 'drum' ? .47 : type === 'rack' ? .08 : .16);
}
function touchesStructure([x,y,w,h,type],px,py,radius = 0) {
  const corner = cornerRadius(w,h,type);
  return Math.hypot(px-clamp(px,x+corner,x+w-corner),py-clamp(py,y+corner,y+h-corner)) < corner+radius;
}

// Mix warehouse props and legacy freight art across the campaign.
const warehouseVariants = {
  Workshop: {0:'laser',2:'pallet'}, 'Loading Bay': {2:'forklift'}, 'Rail Yard': {3:'pallet'},
  'Relay Station': {2:'switchgear'}, 'Floodworks': {3:'pump'}, 'Blackout Terminal': {1:'rack'}, 'Intake Dock': {0:'cargo',1:'cargo',2:'train',4:'cargo'},
  'Cold Storage': {0:'cargo',2:'cargo',3:'train',4:'cargo',5:'cargo'},
  'Sorting Floor': {2:'cargo',3:'train',4:'cargo',5:'cargo',6:'cargo'},
  'Outbound Vault': {1:'cargo',3:'train',4:'cargo',5:'cargo',6:'cargo',7:'train'}
};
function surfacePanel(ctx,x,y,w,h,top,bottom,radius = 3) {
  const depth = ctx.createLinearGradient(x,y,x,y+h);
  depth.addColorStop(0,top);
  depth.addColorStop(1,bottom);
  ctx.fillStyle = depth;
  ctx.beginPath();
  ctx.roundRect(x,y,w,h,radius);
  ctx.fill();
}
function hazardCone(ctx,x,y) {
  ctx.save();
  ctx.translate(x,y);
  ctx.fillStyle = '#08090e99';
  ctx.fillRect(-4,0,12,9);
  ctx.fillStyle = '#342b33';
  ctx.fillRect(-6,-3,12,11);
  circle(0,0,5.2,ctx);
  ctx.fillStyle = '#f16a31';
  ctx.fill();
  circle(-1,-1,3.5,ctx);
  ctx.fillStyle = '#ffe4be';
  ctx.fill();
  circle(-1.6,-2,2,ctx);
  ctx.fillStyle = '#ff9860';
  ctx.fill();
  ctx.restore();
}
function reservoir(ctx,w,h) {
  surfacePanel(ctx,5,6,w-10,h-12,'#6e8d9c','#253a47',10);
  surfacePanel(ctx,12,13,w-24,h-26,'#133c51','#061b31',7);
  const water = ctx.createLinearGradient(10,0,w-9,h);
  water.addColorStop(0,'#277f9c');
  water.addColorStop(.46,'#0d506c');
  water.addColorStop(1,'#182c58');
  ctx.fillStyle = water;
  ctx.beginPath();
  ctx.roundRect(17,18,w-34,h-36,5);
  ctx.fill();
  ctx.save();
  ctx.clip();
  for (let row=23;row<h-16;row+=7) {
    ctx.lineWidth = row%3 === 0 ? 1.4 : .65;
    ctx.strokeStyle = row%3 === 0 ? '#8cfaff80' : '#40a8c94a';
    ctx.beginPath();
    for (let col=15;col<w-14;col+=3) {
      const y = row+3*Math.sin(col/10+row*.24)+Math.cos(col/4+row*.28);
      if (col === 15) ctx.moveTo(col,y);
      else ctx.lineTo(col,y);
    }
    ctx.stroke();
  }
  ctx.restore();
  for (const x of [9,w-11]) {
    ctx.fillStyle = '#182b37';
    ctx.fillRect(x,18,3,h-36);
    for (let y=22;y<h-18;y+=18) {
      ctx.fillStyle = '#c4e3e6';
      ctx.fillRect(x,y,3,2);
    }
  }
  surfacePanel(ctx,w*.34,h*.47,w*.32,24,'#788c91','#283941',4);
  for (let x=w*.38;x<w*.64;x+=5) {
    ctx.fillStyle = '#111d27';
    ctx.fillRect(x,h*.47+4,2,16);
  }
}
const shipFallback = {deckCargo:'cargo',anchorWinch:'lift',shipVent:'conveyor',lifeboat:'jack',shipCrane:'lift',ballastPump:'server',deckGantry:'lift',cargoLift:'lift',davitRail:'conveyor',deckReels:'cargo',deckGenerator:'server',sensorPod:'cargo',shipExhaust:'conveyor',gangway:'lift',steelHatches:'cargo',bollardBank:'server',fireMain:'conveyor',radarMast:'server'};
const equipmentArt = {
  cargo: ['cargo', 'pallet', 'jack'],
  hangar: ['conveyor', 'lift'],
  tower: ['server'],
  rack: ['server', 'cargo'],
  pallet: ['pallet'],
  forklift: ['jack'],
  crane: ['lift'],
  drum: ['cargo', 'jack', 'pallet'],
  fan: ['conveyor', 'server', 'lift']
};
const factoryVariants = {
  cargo:['cargo','pallet','jack','toolbox'],
  hangar:['conveyor','lift','mill','press','laser','assembly'],
  tower:['server','transformer','switchgear'],
  rack:['server','cargo','toolbox'],
  drum:['compressor','turntable','robot','pallet'],
  fan:['blower','transformer','manifold','press','turntable'],
  tank:['tank','compressor','manifold','pump'],
  winch:['winch','robot','pump'],
  forklift:['forklift']
};
const equipmentAtlas = new Image();
equipmentAtlas.src = 'assets/warehouse-equipment.webp';
const factoryAtlas = new Image();
factoryAtlas.src = 'assets/factory-machinery.webp';
const workcellAtlas = new Image();
workcellAtlas.src = 'assets/factory-workcells.webp';
const equipmentSprites = {
  cargo:[4,19,212,102],pallet:[224,14,212,112],jack:[444,11,212,117],
  conveyor:[4,162,212,96],lift:[224,155,212,110],server:[449,144,202,132],
  train:[4,307,212,86],tank:[224,288,212,124],winch:[444,300,212,99]
};
const factorySprites = {
  robot:[3,15,214,110],press:[260,3,140,134],transformer:[453,3,193,134],
  blower:[3,162,214,96],mill:[223,163,214,94],compressor:[443,143,214,134],
  manifold:[3,296,214,107],toolbox:[223,284,214,132],battery:[467,283,166,134]
};
const workcellSprites = {
  forklift:[3,4,214,141],laser:[228,3,203,144],assembly:[443,5,214,140],
  switchgear:[27,153,165,144],pump:[234,153,192,144],turntable:[443,156,214,137]
};
const shipAtlas = new Image();
shipAtlas.src = 'assets/orison-deck.webp';
const shipSprites = {"deckCargo":[5,23,210,103],"anchorWinch":[225,28,210,94],"shipVent":[445,25,210,100],"lifeboat":[5,172,210,106],"shipCrane":[225,178,210,93],"ballastPump":[445,177,210,96]};
const shipMachineryAtlas = new Image();
shipMachineryAtlas.src = 'assets/orison-machinery.webp';
const shipMachinerySprites = {"deckGantry":[5,32,210,85],"cargoLift":[242,4,176,141],"davitRail":[445,44,210,62],"deckReels":[5,168,210,113],"deckGenerator":[230,154,200,141],"sensorPod":[445,154,209,141]};
const verticalShipAtlas = new Image();
verticalShipAtlas.src = 'assets/orison-vertical.webp';
const verticalShipSprites = {"shipExhaust":[33,4,73,202],"gangway":[169,4,81,202],"steelHatches":[319,4,61,202],"bollardBank":[41,214,58,202],"fireMain":[167,214,85,202],"radarMast":[297,214,106,202]};
const horizontalHandling = type => type === 'forklift' || type === 'jack';
function drawEquipmentSprite(ctx,w,h,type) {
  const rect = verticalShipSprites[type] || shipMachinerySprites[type] || shipSprites[type] || workcellSprites[type] || factorySprites[type] || equipmentSprites[type];
  const image = verticalShipSprites[type] ? verticalShipAtlas : shipMachinerySprites[type] ? shipMachineryAtlas : shipSprites[type] ? shipAtlas : workcellSprites[type] ? workcellAtlas : factorySprites[type] ? factoryAtlas : equipmentAtlas;
  if (!rect || !image.complete || !image.naturalWidth) return false;
  ctx.save();
  const rotate = !verticalShipSprites[type] && !horizontalHandling(type) && !['press','switchgear','turntable','shipCrane','deckGantry','cargoLift','davitRail'].includes(type) && h > w*1.25 && rect[2] > rect[3]*1.48;
  if (rotate) {
    ctx.translate(w,0);
    ctx.rotate(Math.PI/2);
    [w,h] = [h,w];
  }
  const aspect = rect[2]/rect[3];
  const columns = Math.max(1,Math.round(w/(h*aspect)));
  const rows = horizontalHandling(type) || orisonVerticalGear.includes(type) ? 1 : Math.max(1,Math.round(h/(w/aspect)));
  const width = w/columns;
  const height = h/rows;
  const gap = Math.min(width,height)*.025;
  ctx.shadowColor = '#080a10c9';
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 3;
  for (let row=0;row<rows;row++) {
    for (let col=0;col<columns;col++) {
      ctx.drawImage(image,...rect,col*width+gap,row*height+gap,width-gap*2,height-gap*2);
    }
  }
  ctx.restore();
  return true;
}
function paintEquipment(ctx,w,h,type,seed) {
  ctx.save();
  if (h > w) {
    ctx.translate(w,0);
    ctx.rotate(Math.PI/2);
    [w,h] = [h,w];
  }
  ctx.scale(w/120,h/60);
  const plate = (x,y,w,h,light='#94705b',dark='#3f2e2b') => surfacePanel(ctx,x,y,w,h,light,dark,2);
  // Oxidized steel base, recessed fasteners, and worn edges.
  plate(3,4,114,52,'#5e534d','#292321');
  ctx.fillStyle = '#b5957b';
  for (const x of [9,110]) for (const y of [9,50]) ctx.fillRect(x,y,3,2);
  if (type === 'server') {
    for (const x of [13,46,79]) {
      plate(x,9,29,41,'#84969a','#2c3538');
      for (let y=13;y<46;y+=5) {
        plate(x+3,y,23,4,'#384045','#171c21');
        ctx.fillStyle = y%2 ? '#9cd9b5' : '#c47049';
        ctx.fillRect(x+22,y+1,2,1);
      }
    }
  } else if (type === 'cargo') {
    for (const x of [12,64]) {
      plate(x,10,45,39,'#a5795f','#4b352e');
      for (let rib=x+5;rib<x+41;rib+=6) plate(rib,12,3,35,'#b18a70','#58433a');
      plate(x,12,45,3,'#8a8d83','#51423a');
      plate(x,44,45,3,'#8a8d83','#51423a');
      ctx.fillStyle = '#c3bbb0';
      ctx.fillRect(x+29,18,9,5);
    }
  } else if (type === 'pallet') {
    for (const x of [12,65]) {
      plate(x,10,42,40,'#795f4d','#352c22');
      for (let slat=x+2;slat<x+41;slat+=7) plate(slat,12,5,36);
      for (const y of [15,42]) plate(x,y,42,3,'#a79a8d','#57514a');
    }
  } else if (type === 'jack') {
    for (const y of [9,43]) {
      plate(15,y,18,8,'#3f4747','#151718');
      plate(74,y+4,34,5,'#9aa7a7','#414649');
      plate(102,y+3,7,8,'#555d5c','#272b2b');
    }
    plate(12,15,62,31,'#aa7352','#55382d');
    plate(24,20,40,21,'#55646b','#283036');
    plate(64,11,11,39,'#87827a','#3e3934');
    ctx.fillStyle = '#8ad6c7';
    ctx.fillRect(17,25,3,11);
    ctx.fillStyle = '#cb754f';
    ctx.fillRect(74,23,3,2);
  } else if (type === 'lift') {
    for (const y of [10,44]) {
      plate(10,y,100,5,'#a1a69b','#4e4b44');
      for (let x=17;x<105;x+=11) plate(x,y-2,3,9);
    }
    plate(46,8,29,44,'#98674f','#493431');
    plate(42,20,37,22,'#a3a6a1','#3c4a4c');
    ctx.strokeStyle = '#1c2224';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(61,32,6,0,Math.PI*1.65);
    ctx.stroke();
  } else if (type === 'conveyor') {
    plate(10,11,100,39,'#596363','#272c2d');
    for (let x=15;x<108;x+=5) plate(x,17,4,26,'#8a9899','#363d42');
    for (const y of [11,46]) plate(10,y,100,4);
    plate(83,40,20,12,'#8d6953','#463831');
  }
  // Repeatable paint chips add texture without changing from frame to frame.
  for (let chip=0;chip<58;chip++) {
    const x = 7+(chip*37+seed*13)%106;
    const y = 7+(chip*23+seed*17)%47;
    ctx.fillStyle = ['#b0623c88','#231a1b81','#d2b6a04c'][chip%3];
    ctx.fillRect(x,y,1+chip%5,1+chip%2);
  }
  ctx.restore();
}
const isPadded = type => type === 'foam' || type === 'fender';
function bounceOff(wall,previousX,previousY,reinforced = false) {
  const [x,y,w,h,type] = wall;
  const corner = cornerRadius(w,h,type);
  const dx = drone.x-clamp(drone.x,x+corner,x+w-corner);
  const dy = drone.y-clamp(drone.y,y+corner,y+h-corner);
  const distance = Math.hypot(dx,dy);
  if (!distance) {
    if (!reinforced) return false;
    drone.x = previousX;
    drone.y = previousY;
    drone.vx *= -.36;
    drone.vy *= -.36;
    return true;
  }
  const nx = dx/distance, ny = dy/distance;
  const inbound = drone.vx*nx + drone.vy*ny;
  if (!reinforced && inbound < -132) return false;
  drone.x = previousX;
  drone.y = previousY;
  if (inbound < 0) {
    drone.vx -= 1.36*inbound*nx;
    drone.vy -= 1.36*inbound*ny;
    sound('brake');
  }
  return true;
}
function quayProp(ctx,w,h,type) {
  if (isPadded(type)) {
    const round = type === 'fender' ? h/2 : 4;
    surfacePanel(ctx,2,2,w-4,h-4,'#87ebed','#1d5d72',round);
    ctx.strokeStyle = '#123747';
    ctx.lineWidth = 2;
    for (let x=9;x<w-6;x+=10) {
      ctx.beginPath();
      ctx.moveTo(x,5);
      ctx.lineTo(x-3,h-6);
      ctx.stroke();
    }
    return;
  }
  surfacePanel(ctx,5,6,w-10,h-12,'#60777d','#233b40',6);
  const radius = Math.min(w,h)*.29;
  for (const y of [h*.28,h*.72]) {
    circle(w/2,y,radius,ctx);
    ctx.fillStyle = '#1d292c';
    ctx.fill();
    for (let ring=radius*.45;ring<=radius;ring+=3) {
      circle(w/2,y,ring,ctx);
      ctx.strokeStyle = '#a7b79e';
      ctx.stroke();
    }
  }
}
function structure(ctx,[x,y,w,h,footprint],art = footprint) {
  // Use stationary storage in narrow bays where a forklift cannot sit horizontally.
  const type = art === 'forklift' && w < h*1.2 ? 'rack' : art;
  ctx.save();
  ctx.translate(x,y);
  const seed = Math.round(x+y);
  const original = equipmentArt[type];
  const variants = (factoryVariants[type] || original || [type])
    .filter(variant => w >= h*1.2 || !horizontalHandling(variant));
  const equipment = variants[seed%variants.length];
  if (drawEquipmentSprite(ctx,w,h,equipment)) {
    ctx.restore();
    return;
  }
  ctx.fillStyle = '#070e14aa';
  const rounding = cornerRadius(w,h,footprint);
  ctx.beginPath();
  ctx.roundRect(6,8,w,h,rounding);
  ctx.fill();
  const flank = ctx.createLinearGradient(0,h-8,w,h+8);
  flank.addColorStop(0,'#293843');
  flank.addColorStop(.65,'#0d1b29');
  flank.addColorStop(1,'#111020');
  ctx.fillStyle = flank;
  ctx.beginPath();
  ctx.roundRect(2,7,w+4,h,rounding);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(0,0,w,h,rounding);
  ctx.clip();
  const fallbackArt = original || equipmentArt[footprint] || (course.sea ? [shipFallback[type] || 'cargo'] : null);
  if (fallbackArt) {
    const fallback = fallbackArt.filter(variant => w >= h*1.2 || !horizontalHandling(variant));
    paintEquipment(ctx,w,h,fallback[seed%fallback.length] || 'pallet',seed);
    ctx.restore();
    return;
  }
  const colors = {train:'#3b5960',water:'#153e4f',tank:'#535c60',winch:'#4c646a',foam:'#457a81',fender:'#457a81'};
  const steel = ctx.createLinearGradient(0,0,w,h);
  steel.addColorStop(0,colors[type] || '#4b5554');
  steel.addColorStop(.46,colors[type] || '#4b5554');
  steel.addColorStop(1,'#15151d');
  ctx.fillStyle = steel;
  ctx.fillRect(0,0,w,h);
  ctx.fillStyle = '#fff2e32e';
  ctx.fillRect(3,3,w-6,4);
  ctx.fillStyle = '#3cf8f061';
  ctx.fillRect(5,7,3,Math.max(0,h-20));
  ctx.fillStyle = '#ed55d54a';
  ctx.fillRect(w-7,8,3,Math.max(0,h-20));
  ctx.fillStyle = '#07070c88';
  ctx.fillRect(3,h-8,w-6,5);
  ctx.strokeStyle = '#98b5bc88';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(1,1,w-2,h-2,rounding);
  ctx.stroke();
  ctx.strokeStyle = '#abbec72e';
  ctx.lineWidth = 1;
  if (isPadded(type) || type === 'winch') {
    quayProp(ctx,w,h,type);
    ctx.restore();
    return;
  }
  if (type === 'tank') {
    const tank = Math.min(w*.30,h*.19);
    const pipe = Math.max(4,w*.06);
    surfacePanel(ctx,w/2-pipe/2,h*.14,pipe,h*.72,'#94a0a4','#353e47',3);
    for (const cy of [h*.27,h*.73]) {
      const metal = ctx.createLinearGradient(w/2-tank,cy-tank,w/2+tank,cy+tank);
      metal.addColorStop(0,'#bcc5c5');
      metal.addColorStop(.48,'#606d73');
      metal.addColorStop(1,'#24323c');
      circle(w/2,cy,tank,ctx);
      ctx.fillStyle = metal;
      ctx.fill();
      ctx.strokeStyle = '#b7d1cf99';
      ctx.stroke();
      circle(w/2,cy,tank*.68,ctx);
      ctx.strokeStyle = '#2d4950';
      ctx.stroke();
      surfacePanel(ctx,w/2-tank*.30,cy-tank*.30,tank*.60,tank*.60,'#dce1d8','#425964',2);
      for (let i=0;i<6;i++) {
        const angle = i*Math.PI/3;
        circle(w/2+Math.cos(angle)*tank*.84,cy+Math.sin(angle)*tank*.84,1.3,ctx);
        ctx.fillStyle = '#e5ded0';
        ctx.fill();
      }
    }
  } else if (type === 'water') {
    reservoir(ctx,w,h);
  } else if (type === 'train') {
    for (let row=14;row<h-9;row+=18) {
      ctx.fillStyle = '#101d26';
      ctx.fillRect(8,row,9,9);
      ctx.fillRect(w-17,row,9,9);
    }
  }
  ctx.fillStyle = '#e7d9bd80';
  for (const bx of [6,w-8]) for (const by of [6,h-8]) ctx.fillRect(bx,by,2,2);
  ctx.fillStyle = '#111015ad';
  ctx.fillRect(12,h-25,Math.min(w-24,86),14);
  ctx.fillStyle = '#d4c6b0';
  ctx.font = '9px monospace';
  ctx.fillText({train:'METRO',water:'BASIN',tank:'PUMP'}[type] || '',18,h-15);
  if (type === 'train') {
    const inset = 5;
    if (w > h) {
      ctx.save();
      ctx.translate(w/2,h/2);
      ctx.rotate(Math.PI/2);
      drawSprite(ctx,4,-h/2+inset,-w/2+inset,h-2*inset,w-2*inset);
      ctx.restore();
    } else drawSprite(ctx,4,inset,inset,w-2*inset,h-2*inset);
  }
  ctx.restore();
}
function sprayTag(ctx,word,x,y,size,color) {
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(-.15);
  ctx.transform(1,0,-.24,.82,0,0);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'italic 900 ' + size + 'px system-ui';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#140d1ec9';
  ctx.strokeText(word,0,0);
  ctx.fillStyle = color;
  ctx.fillText(word,0,0);
  const edge = ctx.measureText(word).width/2;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-edge*.74,size*.58);
  ctx.quadraticCurveTo(edge*.13,size*.74,edge*.9,size*.42);
  ctx.stroke();
  for (const offset of [-.65,.11,.55]) {
    ctx.beginPath();
    ctx.moveTo(edge*offset,size*.29);
    ctx.lineTo(edge*offset-2,size*(.4+Math.abs(offset)*.2));
    ctx.stroke();
  }
  for (let i=0;i<12;i++) {
    const dotX = (i*19 % 73)-36;
    const dotY = (i*13 % 33)-16;
    ctx.globalAlpha = .38;
    ctx.fillRect(dotX,dotY,i%3+1,i%4+1);
  }
  ctx.restore();
}
function paintTerrain() {
  const background = document.createElement('canvas');
  background.width = 960;
  background.height = 500;
  const floor = background.getContext('2d');
  const concrete = floor.createLinearGradient(20,0,960,500);
  concrete.addColorStop(0,course.quay ? '#1c3e3c' : '#262047');
  concrete.addColorStop(.55,course.quay ? '#152c36' : '#152a39');
  concrete.addColorStop(1,course.quay ? '#0a2125' : '#190f25');
  floor.fillStyle = concrete;
  floor.fillRect(0,0,960,500);
  for (let n=0;n<4800;n++) {
    floor.fillStyle = n%2 ? '#d1b0a20c' : '#00000025';
    floor.fillRect((n*163+Math.floor(n/960)*47)%960,(n*87+Math.floor(n/500)*37)%500,2+n%7,1+n%3);
  }
  if (course.quay) {
    floor.fillStyle = '#65bccb26';
    for (const y of [47,448]) {
      floor.fillRect(16,y,924,2);
      for (let x=24;x<940;x+=27) floor.fillRect(x,y+7,12,2);
    }
    sprayTag(floor,'NORTH QUAY',469,424,46,'#80c8ae66');
  }
  if (course.sea) {
    const sea = floor.createLinearGradient(0,0,960,500);
    sea.addColorStop(0,'#093852');
    sea.addColorStop(1,'#031723');
    floor.fillStyle = sea;
    floor.fillRect(0,0,960,36);
    floor.fillRect(0,464,960,36);
    for (let i=0;i<130;i++) {
      const x = (i*131)%960;
      const y = (i*17)%29;
      floor.fillStyle = i%3 ? '#91e9f326' : '#d6f9ff64';
      floor.fillRect(x,y+3,9+i%31,1);
      floor.fillRect(x,469+y,12+i%24,1);
    }
    for (const y of [35,464]) {
      floor.fillStyle = '#9aa1a4';
      floor.fillRect(12,y,934,2);
      floor.fillStyle = '#98d7cf';
      for (let x=18;x<946;x+=45) floor.fillRect(x,y-2,3,6);
    }
    sprayTag(floor,'M/V ORISON',460,450,38,'#a2cfca');
  }
  floor.strokeStyle = '#a2919630';
  for (let x=24;x<960;x+=96) floor.strokeRect(x,27,96,447);
  floor.strokeStyle = '#080911';
  floor.lineWidth = 8;
  floor.strokeRect(6,6,948,488);
  if (course.exit) {
    const [center,height] = course.exit;
    floor.clearRect(946,center-height/2,14,height);
    floor.fillStyle = '#090e15';
    floor.fillRect(946,center-height/2,14,height);
  }
  floor.fillStyle = '#9c795c72';
  for (let x=24;x<944;x+=24) {
    floor.fillRect(x,16,12,3);
    floor.fillRect(x,481,12,3);
  }
  const graffiti = ['SUBLEVEL','NO SLEEP','LOW SIGNAL','CUT LINE','DEEP END','STATIC','AFTER DARK','GALE WARNING'];
  const tags = course.quay ? ['QUAY CREW','NIGHT SHIFT','LOW TIDE','KEEP MOVING'] : graffiti;
  const tag = courseIndex < 0 ? 'NO BRAKES' : tags[courseIndex%tags.length];
  if (!course.sea) sprayTag(floor,tag,473,453,49,course.quay ? '#7bd4bcaa' : '#d77a9a9c');
  sprayTag(floor,course.sea ? 'RESCUE ACCESS' : course.quay ? 'STAY LOW' : 'EYES UP',750,66,31,'#8be1dd72');
  for (const [x,y] of [course.start,course.pad || [950,course.exit[0]]]) {
    const light = floor.createRadialGradient(x,y,4,x,y,118);
    light.addColorStop(0,'#cab8ff2e');
    light.addColorStop(1,'#cab8ff00');
    floor.fillStyle = light;
    floor.fillRect(x-118,y-118,236,236);
  }
  const variants = warehouseVariants[course.name] || {};
  course.walls.forEach((wall,index) => {
    structure(floor,wall,variants[index] || wall[4]);
    const [x,y,w,h] = wall;
    if (wall[4] === 'water' && w >= 65 && h >= 42) {
      hazardCone(floor,x+13,y+h-15);
      hazardCone(floor,x+w-13,y+h-15);
    }
  });
  return background;
}
function drawCamera(camera,index) {
  const [x,y,,kind] = camera;
  const red = kind === 'red';
  const muted = red && jam > 0;
  const color = muted ? '#c293ff' : red ? '#ff657c' : '#8cf5a2';
  const heading = beamHeading(camera,index);
  const beam = sensorFieldGradient(ctx,x,y,beamReach,color,muted);
  ctx.fillStyle = ctx.strokeStyle = beam;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x,y);
  const rays = phoneLayout.matches ? 14 : 34;
  const rayStep = phoneLayout.matches ? 7 : 4;
  for (let i=0;i<=rays;i++) {
    const angle = heading-beamWidth+i*2*beamWidth/rays;
    let distance = beamReach;
    for (let length=rayStep;length<beamReach;length+=rayStep) {
      const sx = x+Math.cos(angle)*length;
      const sy = y+Math.sin(angle)*length;
      if (blockedAt(sx,sy)) {distance = length; break;}
    }
    ctx.lineTo(x+Math.cos(angle)*distance,y+Math.sin(angle)*distance);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(heading);
  ctx.fillStyle = '#0c0a10';
  ctx.fillRect(-9,-7,20,14);
  ctx.fillStyle = '#978e9f';
  ctx.fillRect(-8,-6,13,2);
  ctx.fillStyle = color;
  ctx.fillRect(5,-5,5,10);
  drawSprite(ctx,red ? 6 : 7,-13,-9,26,18);
  ctx.restore();
  label(muted ? '×' : red ? '◆' : '●',x,y-14,color,13);
}
function blockedAt(x,y) {
  return course.walls.some(wall => touchesStructure(wall,x,y));
}
// Rotor hubs and inner blade radii in the 256px airframe sprite cells.
const spriteRotors = [
  [[45,74,33],[211,74,33],[52,192,31],[201,192,31]],
  [[46,72,54],[209,72,54],[46,183,54],[209,183,54]],
  [[48,69,39],[207,69,39],[48,199,39],[207,199,39]],
  [[64,66,45],[190,66,45],[60,185,46],[195,185,46]],
  [[60,63,45],[197,63,45],[58,181,45],[199,181,45]],
  [[57,72,41],[197,72,41],[57,191,41],[197,191,41]],
  [[59,72,43],[197,72,43],[59,192,43],[197,192,43]],
  [[57,72,41],[197,72,41],[53,193,41],[201,193,41]]
];
const airframeLayers = [];
function spinSprite(ctx,index,spin,size) {
  const club = index >= 8 && index < omegaFrameIndex;
  const isOnyx = fleet[index].onyx;
  const image = club ? clubAtlas : isOnyx ? onyxArt : index < 3 ? fleetArt : index < 5 ? storyAtlas : quayAtlas;
  if (!image.complete || !image.naturalWidth) return false;
  const column = club ? index-8 : isOnyx ? 0 : index < 3 ? index : index < 5 ? index-3 : index-5;
  const rotorLayout = spriteRotors[club ? [5,3,4,6][index-8] : index];
  if (!airframeLayers[index]) {
    const shell = document.createElement('canvas');
    shell.width = shell.height = 256;
    const paint = shell.getContext('2d');
    paint.drawImage(image,column*256,0,256,256,0,0,256,256);
    paint.globalCompositeOperation = 'destination-out';
    for (const [x,y,r] of rotorLayout) {
      circle(x,y,r,paint);
      paint.fill();
    }
    paint.globalCompositeOperation = 'source-over';
    if (index === 1) {
      // The Swift has exposed blades. Restore its struts under the spinning props.
      for (const [x,y] of rotorLayout) {
        paint.beginPath();
        paint.moveTo(128,y<128 ? 105 : 153);
        paint.lineTo(x,y);
        paint.lineWidth = 15;
        paint.strokeStyle = '#1c1821';
        paint.stroke();
        paint.lineWidth = 5;
        paint.strokeStyle = '#f3aa46';
        paint.stroke();
      }
    }
    // Bake the clipping masks once so phone frames only rotate and blit the blades.
    const propellers = index === 1 ? [] : rotorLayout.map(([x,y,r]) => {
      const blade = document.createElement('canvas');
      blade.width = blade.height = 2*r;
      const prop = blade.getContext('2d');
      circle(r,r,r,prop);
      prop.clip();
      prop.drawImage(image,column*256+x-r,y-r,2*r,2*r,0,0,2*r,2*r);
      return blade;
    });
    airframeLayers[index] = {shell,propellers};
  }
  ctx.save();
  ctx.translate(-size/2,-size/2);
  ctx.scale(size/256,size/256);
  const {shell,propellers} = airframeLayers[index];
  ctx.drawImage(shell,0,0);
  for (const [i,[x,y,r]] of rotorLayout.entries()) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(spin*(i === 0 || i === 3 ? 1 : -1));
    if (index === 1) {
      for (const direction of [-1,1]) {
        ctx.save();
        ctx.scale(direction,1);
        ctx.fillStyle = '#ffac4f';
        ctx.beginPath();
        ctx.moveTo(0,0);
        ctx.quadraticCurveTo(25,-13,46,-5);
        ctx.quadraticCurveTo(40,7,0,4);
        ctx.fill();
        ctx.fillStyle = '#ffe5ad';
        ctx.fillRect(32,-5,7,1.8);
        ctx.restore();
      }
      circle(0,0,8,ctx);
      ctx.fillStyle = '#292431';
      ctx.fill();
    } else {
      ctx.drawImage(propellers[i],-r,-r);
    }
    ctx.restore();
  }
  ctx.restore();
  return true;
}
function paintDrone(ctx,frame,spin) {
  const index = fleet.indexOf(frame);
  const size = frame.size*2.25;
  const custom = customDroneArt.get(index);
  if (custom?.complete && custom.naturalWidth) {
    ctx.save();
    if (index === 4 || index === 8) ctx.rotate(-Math.PI/2);
    ctx.drawImage(custom,-size/2,-size/2,size,size);
    ctx.restore();
    return;
  }
  if (frame.omega) {
    if (paintOmega(ctx,spin)) return;
  } else if (index >= 0 && spinSprite(ctx,index,spin,size)) return;
  const {arms,rotor,color} = frame;
  const body = frame.omega ? 10 : frame === fleet[1] ? 5 : 7;
  ctx.lineCap = 'round';
  for (const [x,y] of [[-arms,-arms*.65],[arms,-arms*.65],[-arms,arms*.65],[arms,arms*.65]]) {
    ctx.beginPath();
    ctx.moveTo(0,y*.42);
    ctx.lineTo(x,y);
    ctx.strokeStyle = '#101016';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = '#87928f';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    circle(x,y,rotor,ctx);
    ctx.fillStyle = color+'24';
    ctx.fill();
    ctx.strokeStyle = color+'ac';
    ctx.lineWidth = .75;
    ctx.stroke();
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(spin*(x<0 ? 1 : -1) + y);
    ctx.fillStyle = '#d9dfeb';
    ctx.fillRect(-rotor+1,-.7,rotor*2-2,1.4);
    ctx.restore();
    circle(x,y,1.7,ctx);
    ctx.fillStyle = '#101016';
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(0,-11);
  ctx.lineTo(body,-5);
  ctx.lineTo(body,8);
  ctx.lineTo(body*.55,11);
  ctx.lineTo(-body*.55,11);
  ctx.lineTo(-body,8);
  ctx.lineTo(-body,-5);
  ctx.closePath();
  if (frame.omega) {
    const finish = ctx.createLinearGradient(-body,-8,body,9);
    finish.addColorStop(0,'#728294');
    finish.addColorStop(.48,'#fdfefe');
    finish.addColorStop(.64,'#ffffff');
    finish.addColorStop(1,'#627b93');
    ctx.fillStyle = finish;
  } else ctx.fillStyle = '#b8c0cb';
  ctx.fill();
  ctx.strokeStyle = '#17131d';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#332e3b';
  ctx.fillRect(-body*.57,-4,body*1.14,8);
  ctx.fillStyle = color;
  ctx.fillRect(-body*.56,5,body*1.12,1.7);
  circle(0,-7,2.4,ctx);
  ctx.fillStyle = '#080b11';
  ctx.fill();
  circle(.6,-7.6,.85,ctx);
  ctx.fillStyle = '#b7f4f7';
  ctx.fill();
}
const omegaRotorWells = [[-11.5,-5.2,4.15],[11.5,-5.2,4.15],[-7.9,10.5,2.85],[7.9,10.5,2.85]];
function drawOmegaRotors(surface,spin) {
  for (const [i,[x,y,radius]] of omegaRotorWells.entries()) {
    surface.save();
    surface.translate(x,y);
    surface.rotate(spin*(i%2 ? -1 : 1));
    surface.fillStyle = '#cadff1';
    surface.beginPath();
    surface.moveTo(-radius,radius*.25);
    surface.quadraticCurveTo(-radius*.6,-radius*.55,0,-radius*.13);
    surface.quadraticCurveTo(radius*.64,-radius*.6,radius,-radius*.25);
    surface.quadraticCurveTo(radius*.52,radius*.52,0,radius*.14);
    surface.quadraticCurveTo(-radius*.57,radius*.57,-radius,radius*.25);
    surface.fill();
    circle(0,0,radius*.25,surface);
    surface.fillStyle = '#f6fdff';
    surface.fill();
    surface.restore();
  }
}
function paintOmega(surface,spin) {
  if (!omegaArt.complete || !omegaArt.naturalWidth) return false;
  surface.drawImage(omegaArt,-24,-24,48,48);
  drawOmegaRotors(surface,spin);
  return true;
}
const reduceFlightEffects = window.matchMedia('(prefers-reduced-motion: reduce)');
function drawOmegaShine(surface,x,y,radius,opacity) {
  surface.save();
  surface.globalAlpha = opacity;
  surface.fillStyle = '#fff';
  surface.beginPath();
  surface.moveTo(x,y-radius);
  surface.lineTo(x+radius*.21,y-radius*.21);
  surface.lineTo(x+radius*.76,y);
  surface.lineTo(x+radius*.21,y+radius*.21);
  surface.lineTo(x,y+radius);
  surface.lineTo(x-radius*.21,y+radius*.21);
  surface.lineTo(x-radius*.76,y);
  surface.lineTo(x-radius*.21,y-radius*.21);
  surface.closePath();
  surface.fill();
  surface.restore();
}
function drawDroneTrail(points,frame,end,surface = ctx,clock = elapsed,teamColor) {
  if (points.length < 2) return;
  const ink = frame.trail || teamColor || (frame.onyx ? '#84fff1' : frame.color);
  surface.save();
  surface.lineCap = 'round';
  for (let i=0;i<points.length;i++) {
    const a = points[i];
    const b = points[i+1] ?? end;
    if (!b) break;
    const strength = Math.max(0,1-(clock-a.time)/trailLifetime);
    const hue = !teamColor && frame.onyx && strength < .55 ? '#bf76ff' : ink;
    surface.beginPath();
    surface.moveTo(a.x,a.y);
    surface.lineTo(b.x,b.y);
    surface.strokeStyle = frame.omega && !teamColor && !frame.trail ? '#b5dbff' : hue;
    surface.globalAlpha = .2*strength;
    surface.lineWidth = 2+12*strength;
    surface.stroke();
    surface.strokeStyle = frame.omega && !frame.trail ? '#fff' : hue;
    surface.globalAlpha = .76*strength;
    surface.lineWidth = .5+(frame.omega ? 4.8 : 3.6)*strength;
    surface.stroke();
    if (frame.omega && !frame.trail && !reduceFlightEffects.matches && strength > .2 && Math.round(a.time/trailSampleInterval)%5 === 0) {
      drawOmegaShine(surface,a.x,a.y,1+3.5*strength,.85*strength);
    }
  }
  surface.restore();
}
function renderLoadout() {
  if (!airframe) return;
  const index = hangarPreview ?? progress.selected;
  const frame = fleet[index];
  const browsing = index !== progress.selected;
  get('#hangarPreview').hidden = !browsing;
  get('#hangarPreviewName').textContent = frame.name;
  const equip = get('#hangarEquipPreview');
  equip.disabled = state === 'flying' || state === 'paused' ||
    (!frameAvailable(index) && (frame.omega || progress.credits < frame.cost));
  equip.textContent = frameAvailable(index) ? 'Equip' : frame.omega ? 'Achievement reward' : 'Unlock · '+frame.cost+' CR';
  const scale = index === axolotlFrameIndex ? 3.45 : frame.omega ? 3.1 : frame.onyx ? 4.05 : 4.3;
  drawDronePreview(get('#loadout'),frame,scale);
}
function drawDronePreview(preview,frame,scale) {
  const surface = preview.getContext('2d');
  const {width,height} = preview;
  surface.clearRect(0,0,width,height);
  surface.save();
  surface.translate(width/2,height/2);
  surface.scale(scale,scale);
  const seconds = performance.now()/1000;
  paintDrone(surface,frame,seconds*19);
  if (frame.omega && !reduceFlightEffects.matches) {
    const gleam = Math.max(0,Math.cos(seconds*2.5))**6;
    drawOmegaShine(surface,-12,-8,2.6,.78*gleam);
  }
  surface.restore();
}
function drawWarehouseExit() {
  const [center,height] = course.exit;
  const top = center-height/2;
  const open = activeRoom.east || flightExitReady();
  ctx.fillStyle = open ? '#9de9d72a' : '#10151e';
  ctx.fillRect(909,top,51,height);
  ctx.fillStyle = open ? '#9de9d7' : '#ed937e';
  ctx.fillRect(947,top-9,13,9);
  ctx.fillRect(947,top+height,13,9);
  if (!open) {
    for (let y=top+4;y<top+height;y+=10) ctx.fillRect(947,y,13,2);
  }
  label(open ? 'EXIT →' : 'SEALED',902,top-16,ctx.fillStyle,13);
  if (open) {
    ctx.strokeStyle = '#a1f8e4';
    ctx.lineWidth = 3;
    for (let y=top+31;y<top+height-10;y+=35) {
      ctx.beginPath();
      ctx.moveTo(916,y-7);
      ctx.lineTo(926,y);
      ctx.lineTo(916,y+7);
      ctx.stroke();
    }
  }
}
function drawLandingPad() {
  const [px,py] = course.pad;
  const armed = gate === course.gates.length;
  ctx.fillStyle = armed ? '#344b2b' : '#263940';
  ctx.fillRect(px-38,py-38,76,76);
  ctx.strokeStyle = armed ? '#c9fa74' : '#78929c';
  ctx.lineWidth = 2;
  ctx.strokeRect(px-38,py-38,76,76);
  ctx.save();
  ctx.globalAlpha = armed ? 1 : .38;
  if (!drawSprite(ctx,8,px-37,py-37,74,74)) label('H',px,py,'#c9fa74',37);
  ctx.restore();
  label(padSecured ? 'SECURED' : armed ? 'LAND' : 'PAD',px,py+54);
  if (landing > 0) {
    ctx.strokeStyle = '#c9fa74';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(px,py,45,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(landing/0.65,1));
    ctx.stroke();
  }
}
function drawBatteryPickup(x,y) {
  ctx.save();
  ctx.translate(x,y);
  const light = ctx.createRadialGradient(0,0,4,0,0,25);
  light.addColorStop(0,'#bcff5a90');
  light.addColorStop(1,'#bcff5a00');
  ctx.fillStyle = light;
  ctx.fillRect(-25,-25,50,50);
  if (factoryAtlas.complete && factoryAtlas.naturalWidth) {
    ctx.drawImage(factoryAtlas,...factorySprites.battery,-16,-13,32,26);
  } else {
    ctx.fillStyle = '#d4a781';
    ctx.fillRect(-8,-12,5,4);
    ctx.fillRect(3,-12,5,4);
    surfacePanel(ctx,-12,-9,24,21,'#485052','#182022',4);
    ctx.fillStyle = '#b6ff64';
    ctx.fillRect(-12,-5,3,12);
    ctx.fillRect(9,-5,3,12);
    label('ϟ',0,1,'#ceff79',16);
  }
  ctx.restore();
}
function draw() {
  ctx.drawImage(terrain,0,0);
  if (course.wind && (course.exit || course.quay)) {
    const {frequency,phase} = course.windPattern || {frequency:2.3,phase:0};
    const drift = 29*Math.sin(elapsed*frequency+phase);
    ctx.strokeStyle = '#aedcc83a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i=0;i<34;i++) {
      const x = (960+i*97+drift)%960;
      const y = (i*53+elapsed*36)%500;
      if (blockedAt(x,y)) continue;
      ctx.moveTo(x,y);
      ctx.lineTo(x+drift*.55,y+7);
    }
    ctx.stroke();
  }
  (course.cameras || []).forEach(drawCamera);
  patrols.forEach(drawPatrol);
  const cell = chargeCells[courseIndex];
  if (cell && !cellCollected) drawBatteryPickup(...cell);
  label(fullRun ? 'LEG '+(courseIndex-fullRun.start+1)+'/'+fullRun.count : courseIndex === freeFlightIndex ? 'SECTOR '+(freeSector+1) : courseIndex === -1 ? 'RACE ' + (raceSection+1) + '/' + raceSectionCount : 'NODE ' + String(courseIndex+1).padStart(2,'0'),62,27,'#b6d9d5',15);
  label(state === 'flying' ? '● LIVE' : '○ STANDBY',884,27,'#acd2ce',15);
  course.gates.forEach(([x,y], index) => {
    const active = index === gate;
    const color = active ? '#e7ff73' : index < gate ? '#99dfa7' : '#a29aab';
    ctx.lineWidth = active ? 4 : 2;
    ctx.strokeStyle = color;
    for (const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]) {
      ctx.beginPath();
      ctx.moveTo(x+sx*15,y+sy*26);
      ctx.lineTo(x+sx*26,y+sy*26);
      ctx.lineTo(x+sx*26,y+sy*15);
      ctx.stroke();
    }
    label(index < gate ? '✓' : 'T' + String(index+1).padStart(2,'0'),x,y-41,color,14);
    label(index < gate ? 'REC' : '＋',x,y,color,12);
    if (active && scan > 0) {
      ctx.fillStyle = color;
      ctx.fillRect(x-21,y+18,42*Math.min(1,scan/.24),3);
    }
  });
  if (course.exit) drawWarehouseExit();
  if (activeRoom.west) {
    const [center,height] = activeRoom.west.opening;
    ctx.fillStyle = '#9de9d72a';
    ctx.fillRect(0,center-height/2,49,height);
    ctx.fillStyle = '#9de9d7';
    ctx.fillRect(0,center-height/2-7,13,7);
    ctx.fillRect(0,center+height/2,13,7);
    label('← RETURN',18,center-height/2-12,'#9de9d7',13);
  }
  if (course.pad) drawLandingPad();
  if (rechargePack && !packCollected) drawBatteryPickup(...rechargePack);
  if (jam > 0) {
    const phase = ((2.5-jam)*2)%1;
    ctx.strokeStyle = 'rgba(208,160,255,' + (1-phase)*.65 + ')';
    ctx.lineWidth = 2;
    circle(drone.x,drone.y,25+phase*34);
    ctx.stroke();
  }
  ctx.save();
  if (courseIndex === -1 && state !== 'ready') {
    const rival = rivalPosition(race,elapsed);
    if (rival && rival[3] === raceSection) {
      const wake = [];
      for (let age=trailLifetime;age>0;age-=.06) {
        const point = rivalPosition(race,elapsed-age);
        if (point?.[3] === raceSection) wake.push({x:point[0],y:point[1],time:elapsed-age});
      }
      drawDroneTrail(wake,race.frame,{x:rival[0],y:rival[1]});
      ctx.save();
      ctx.translate(rival[0],rival[1]);
      ctx.rotate(rivalAngle);
      ctx.globalAlpha = .69;
      paintDrone(ctx,race.frame,elapsed*15);
      ctx.restore();
      label('CPU',rival[0],rival[1]-25,'#f3b9ff',10);
    }
  }
  drawDroneTrail(droneTrail,airframe);
  ctx.translate(drone.x,drone.y);
  ctx.rotate(drone.angle);
  const flash = flightProtection > 0 && respawnFlashAt(1-flightProtection);
  if (flash) ctx.filter = 'brightness(1.65)';
  paintDrone(ctx,airframe,elapsed*35);
  ctx.filter = 'none';
  if (flash) {
    circle(0,0,airframe.size+7,ctx);
    ctx.strokeStyle = '#e0ffeb';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  if (airframe.omega && !reduceFlightEffects.matches) {
    drawOmegaShine(ctx,-12,-8,3,.9*Math.max(0,Math.cos(elapsed*4))**6);
  }
  ctx.restore();
}
function updateHudText(selector,text) {
  const element = get(selector);
  if (element.textContent !== text) element.textContent = text;
}
function updateFlightButton(selector,property,value) {
  const button = get(selector);
  if (button[property] !== value) button[property] = value;
}
function remainingBattery() {
  return clamp(1-(elapsed+drained)/stats.seconds,0,1);
}
const raceMeters = [
  {meter:get('#playerRaceBattery'),card:get('#playerRacer'),value:get('#playerRacePercent')},
  {meter:get('#rivalRaceBattery'),card:get('#rivalRacer'),value:get('#rivalRacePercent')}
];
function updateRaceBattery(playerBattery,hostile) {
  // The scripted rival pays normal time-based battery use until it finishes.
  const rivalCapacity = race.battery;
  const rivalCharge = Math.ceil(100*clamp(1-Math.min(elapsed,race.finishTime)/rivalCapacity,0,1));
  for (const [index,charge] of [playerBattery,rivalCharge].entries()) {
    const {meter,card,value} = raceMeters[index];
    if (meter.value !== charge) {
      meter.value = charge;
      card.style.setProperty('--race-charge',charge+'%');
      value.textContent = charge+'%';
    }
    card.classList.toggle('race-critical',charge <= 20);
    card.classList.toggle('race-low',charge > 20 && charge <= 45);
  }
  raceMeters[0].card.classList.toggle('race-draining',hostile);
}
function hud() {
  const battery = Math.ceil(100*remainingBattery());
  const power = get('#power');
  const hostile = radarLocked || cameraSignal === 'red';
  if (courseIndex === -1) updateRaceBattery(battery,hostile);
  updateHudText('#batteryCondition',flightProtection > 0 ? 'Protected' : hostile ? 'Draining' : rechargeFlash > 0 ? 'Charging' : battery <= 20 ? 'Critical' : battery <= 45 ? 'Low' : 'Stable');
  if (batteryMeter.value !== battery) {
    batteryMeter.value = battery;
    power.style.setProperty('--battery-level',battery+'%');
  }
  power.classList.toggle('battery-low',battery <= 20);
  power.classList.toggle('battery-warn',battery > 20 && battery <= 45);
  power.classList.toggle('battery-charge',rechargeFlash > 0);
  updateHudText('#power b',battery + '%');
  updateHudText('#gates',(courseIndex === -1 ? (raceSection+1) + '/' + raceSectionCount + ' · Gates ' : 'Intel ') + gate + '/' + course.gates.length);
  updateHudText('#time',(elapsed+(fullRun?.elapsed || 0)).toFixed(1) + ' s');
  updateHudText('#alert',radarLocked ? '◆ RADAR LOCK' : cameraSignal === 'red' ? '◆ SIGNAL DRAIN' : rechargeFlash > 0 ? 'ϟ RECHARGED' : cameraSignal === 'green' ? '● ALLIED FEED' : '○ SIGNAL CLEAR');
  get('#alert').classList.toggle('danger',radarLocked || cameraSignal === 'red');
  power.classList.toggle('hostile',hostile);
  updateHudText('#jamStatus',jam > 0 ? 'Jam ' + jam.toFixed(1) + 's' : courseIndex === freeFlightIndex ? 'Jams ∞' : 'Jams ' + jamsLeft + '/' + maxJams);
  updateFlightButton('#retryFlight','hidden',!canRetryFlight());
  updateFlightButton('#endFlight','hidden',state !== 'paused');
  updateFlightButton('#returnTitle','hidden',state !== 'lost');
  updateFlightButton('#flightHangar','hidden',state !== 'lost' && state !== 'won');
  updateFlightButton('#jam','disabled',state !== 'flying' || jam > 0 || jamsLeft === 0);
  updateHudText('#best',storyFlight ? 'Lives '+storyLives+' / 3' : fullRun ? 'Hits left '+fullRun.hits : courseIndex === freeFlightIndex ? (activeRoom.crashed ? 'Sector credits forfeited' : 'Lives ∞') : courseIndex === -1 ? (elapsed >= race.finishTime ? 'Rival '+race.finishTime.toFixed(2)+' s · Lives ∞' : 'Lives ∞') : record ? 'Best ' + record.toFixed(1) + ' s' : 'Best —');
}
// Advance the current message without stealing Space from form controls or flight braking.
let advancingWithSpace = false;
window.addEventListener('keydown',event => {
  if (event.key === ' ' && advancingWithSpace) {
    event.preventDefault();
    return;
  }
  if (event.key !== ' ' || event.defaultPrevented || event.altKey || event.ctrlKey ||
      event.metaKey || event.shiftKey || get('dialog[open]') ||
      event.target?.closest?.('input, select, textarea, a, summary, [contenteditable]')) return;
  const next = currentPage === 'story' ? get(storyBoard ? '#boardNext' : '#storyNext') :
    currentPage === 'race' ? get('#raceFly') : currentPage === 'free' ? get('#freeFly') :
    currentPage === 'flight' && state !== 'flying' && !overlay.hidden ? action :
    currentPage === 'battle' && !get('#battleRoundOverlay').hidden ? get('#battleNextRound') : null;
  if (!next || next.closest('[hidden]')) return;
  const focusedButton = event.target?.closest?.('button');
  if (focusedButton && focusedButton !== next &&
      focusedButton.closest('.case-picker, .pager, .story-slide-panel, .brief-actions, .battle-result-card')) return;
  event.preventDefault();
  if (!event.repeat && !next.disabled) {
    advancingWithSpace = true;
    next.click();
  }
});
const flightKeys = ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','w','a','s','d',' '];
window.addEventListener('keydown',event => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
      get('dialog[open]') || event.target?.closest?.('input, select, textarea, [contenteditable]')) return;
  if (currentPage === 'story' && storyBoard) {
    const board = get('#page-story');
    if (key === 'f' || (key === 'Escape' &&
        (document.fullscreenElement === board || board.classList.contains('story-board-expanded')))) {
      event.preventDefault();
      if (!event.repeat) key === 'f' ? get('#boardFullscreen').click() : exitStoryFullscreen();
      return;
    }
  }
  if (currentPage === 'story' && storyBoard && (key === 'Escape' ||
      (['ArrowLeft','ArrowRight'].includes(key) && !document.activeElement?.closest('.pages, header')))) {
    event.preventDefault();
    if (key === 'Escape') closeStoryBoard();
    else moveStoryBoard(key === 'ArrowLeft' ? -1 : 1);
    return;
  }
  const inBattle = currentPage === 'battle' && battle;
  if ((key === 'f' || key === 'p') && (currentPage === 'flight' || inBattle)) {
    event.preventDefault();
    if (event.repeat) return;
    if (key === 'f') get(inBattle ? '#battleFullscreen' : '#flightFullscreen').click();
    else if (!inBattle) togglePause();
    else if (!battle.result) get('#battlePause').click();
    return;
  }
  const paused = inBattle ? battle.paused && !battle.result : currentPage === 'flight' && state === 'paused';
  if (key === 'e' && (currentPage === 'flight' || inBattle)) {
    event.preventDefault();
    if (!event.repeat) {
      if (inBattle) leaveBattle();
      else leaveFlight();
    }
    return;
  }
  if (paused && key === 'r') {
    event.preventDefault();
    if (!event.repeat) {
      get(inBattle ? '#battleRestart' : '#retryFlight').click();
    }
    return;
  }
  if (currentPage !== 'flight') return;
  if (flightKeys.includes(key) && state === 'flying') {
    event.preventDefault();
    keyboard.add(key);
  }
  if (event.repeat) return;
  if (key === 'r') {
    if (fullRun) startFullFlight(true);
    else if (courseIndex === -1 && race.defeated) selectRace();
    else reset(storyFlight ? storyMission : courseIndex,true,storyFlight);
  }
  if (key === 'c') activateJam();
});
// Menus move focus with arrows. Native buttons and inputs keep their normal activation behavior.
const menuControl = 'button, a[href], select, input:not([type=hidden]), textarea, summary, [tabindex]:not([tabindex="-1"])';
function menuControls(root) {
  return [...root.querySelectorAll(menuControl)].filter(control =>
    !control.matches(':disabled') && !control.closest('[hidden], [inert]') &&
    control.getClientRects().length && getComputedStyle(control).visibility !== 'hidden');
}
function currentMenuControls(dialog) {
  if (dialog) return menuControls(dialog);
  if (!get('#openingCredits').hidden) return menuControls(get('#openingCredits'));
  if (!get('#startScreen').hidden) return menuControls(get('#startScreen'));
  if (!mainMenu.hidden) return menuControls(mainMenu);
  const page = get('#page-'+currentPage);
  if (storyBoard && currentPage === 'story') return [...menuControls(get('#boardSlidePanel')),...menuControls(get('#storyBoardNav'))];
  return page ? menuControls(page) : [];
}
function spatialMenuTarget(controls,origin,direction) {
  const rect = origin.getBoundingClientRect();
  const horizontal = direction === 'ArrowLeft' || direction === 'ArrowRight';
  const sign = direction === 'ArrowRight' || direction === 'ArrowDown' ? 1 : -1;
  const center = box => [box.left+box.width/2,box.top+box.height/2];
  const [x,y] = center(rect);
  let target, nearest = Infinity;
  for (const control of controls) {
    if (control === origin) continue;
    const [nextX,nextY] = center(control.getBoundingClientRect());
    const primary = sign*(horizontal ? nextX-x : nextY-y);
    if (primary <= 2) continue;
    const perpendicular = Math.abs(horizontal ? nextY-y : nextX-x);
    const distance = primary + perpendicular*3;
    if (distance < nearest) {
      nearest = distance;
      target = control;
    }
  }
  return target;
}
function handleMenuKeyboard(event) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target?.closest?.('input, select, textarea, [contenteditable]')) return;
  const dialog = [...document.querySelectorAll('dialog[open]')].at(-1);
  const key = event.key;
  const inGame = !main.hidden && mainMenu.hidden;
  if (/^[1-8]$/.test(key) && inGame && !dialog) {
    event.preventDefault();
    if (!event.repeat) {
      const tab = pageButtons[Number(key)-1];
      tab.focus();
      tab.click();
    }
    return;
  }
  if ((currentPage === 'flight' && state === 'flying') || canControlBattle()) return;
  const isArrow = ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(key);
  if (!isArrow && key !== 'Enter') return;
  const focused = document.activeElement;
  if (key === 'Enter' && focused?.closest(menuControl)) return;
  const controls = currentMenuControls(dialog);
  const tabs = inGame && !dialog ? pageButtons : [];
  const header = tabs.length ? menuControls(get('main header')) : [];
  const tabIndex = tabs.indexOf(focused);
  if (inGame && !dialog && currentPage === 'hangar' && tabIndex < 0 && !header.includes(focused) &&
      (key === 'ArrowLeft' || key === 'ArrowRight')) {
    event.preventDefault();
    browseHangar(key === 'ArrowLeft' ? -1 : 1);
    return;
  }
  let target;
  if (key === 'Enter') {
    target = controls[0] || tabs.find(tab => tab.getAttribute('aria-pressed') === 'true');
  } else if (tabIndex >= 0 && (key === 'ArrowLeft' || key === 'ArrowRight')) {
    const step = key === 'ArrowLeft' ? -1 : 1;
    target = tabs[(tabIndex+step+tabs.length)%tabs.length];
  } else if (tabIndex >= 0 && key === 'ArrowDown') {
    target = controls[0];
  } else if (tabIndex >= 0 && key === 'ArrowUp') {
    target = header.find(control => control.id === 'openMenu') || header[0];
  } else if (header.includes(focused)) {
    target = key === 'ArrowDown' ? tabs.find(tab => tab.getAttribute('aria-pressed') === 'true') :
      spatialMenuTarget(header,focused,key);
  } else if (controls.includes(focused)) {
    target = spatialMenuTarget(controls,focused,key);
    if (!target && key === 'ArrowUp') target = tabs.find(tab => tab.getAttribute('aria-pressed') === 'true');
    if (!target && key !== 'ArrowUp') {
      const step = key === 'ArrowLeft' ? -1 : 1;
      target = controls[(controls.indexOf(focused)+step+controls.length)%controls.length];
    }
  } else {
    target = tabs.find(tab => tab.getAttribute('aria-pressed') === 'true') || controls[0];
  }
  if (!target) return;
  event.preventDefault();
  target.focus();
  if (key === 'Enter' && !event.repeat) target.click();
}
window.addEventListener('keydown',handleMenuKeyboard);

window.addEventListener('keyup',event => {
  if (event.key === ' ' && advancingWithSpace) {
    advancingWithSpace = false;
    event.preventDefault();
  }
  keyboard.delete(event.key.length === 1 ? event.key.toLowerCase() : event.key);
});
window.addEventListener('blur',() => {
  advancingWithSpace = false;
  clearInputs();
  if (state === 'flying') togglePause();
});
const joystick = get('.joystick');
const brakeButton = get('#brake');
function placeKnob(x,y) {
  joystick.style.setProperty('--stick-x',x+'px');
  joystick.style.setProperty('--stick-y',y+'px');
}
let stickBounds;
function centerJoystick() {
  const pointer = stick.pointer;
  stick.pointer = null;
  stickBounds = null;
  if (pointer !== null && joystick.hasPointerCapture(pointer)) joystick.releasePointerCapture(pointer);
  stick.x = stick.y = 0;
  placeKnob(0,0);
}
function touchSteeringPower(push) {
  return clamp((push-.12)/.88*options.sensitivity/100,0,1);
}
function steerByTouch(event) {
  const bounds = stickBounds;
  const reach = bounds.width*.32;
  const x = event.clientX-bounds.left-bounds.width/2;
  const y = event.clientY-bounds.top-bounds.height/2;
  const distance = Math.hypot(x,y);
  const push = Math.min(1,distance/reach);
  const directionX = x/(distance || 1);
  const directionY = y/(distance || 1);
  const power = touchSteeringPower(push);
  stick.x = directionX*power;
  stick.y = directionY*power;
  placeKnob(directionX*push*reach,directionY*push*reach);
}
joystick.addEventListener('pointerdown',event => {
  if (state !== 'flying' || event.button !== 0 || stick.pointer !== null) return;
  event.preventDefault();
  joystick.setPointerCapture(event.pointerId);
  stick.pointer = event.pointerId;
  stickBounds = joystick.getBoundingClientRect();
  steerByTouch(event);
});
joystick.addEventListener('pointermove',event => {
  if (event.pointerId === stick.pointer) steerByTouch(event);
});
brakeButton.addEventListener('pointerdown',event => {
  if (state !== 'flying' || event.button !== 0) return;
  event.preventDefault();
  brakeButton.setPointerCapture(event.pointerId);
  brakePointers.add(event.pointerId);
  brakeButton.classList.add('held');
});
for (const type of ['pointerup','pointercancel','lostpointercapture']) {
  joystick.addEventListener(type,event => {
    if (event.pointerId === stick.pointer) centerJoystick();
  });
  brakeButton.addEventListener(type,event => {
    brakePointers.delete(event.pointerId);
    brakeButton.classList.toggle('held',brakePointers.size > 0);
  });
}
window.matchMedia('(orientation: portrait)').addEventListener('change',() => {
  clearInputs();
  if (state === 'flying') togglePause();
});
function refreshFlightViewport() {
  if (stick.pointer !== null) stickBounds = joystick.getBoundingClientRect();
  flightNeedsRender = true;
}
window.addEventListener('resize',refreshFlightViewport);
window.visualViewport?.addEventListener('resize',refreshFlightViewport);
document.addEventListener('visibilitychange',() => {
  setAudioFocus(soundEnabled && !document.hidden);
  syncGameMusic();
  if (!document.hidden) return;
  stopFlightEffects(Object.values(effects));
  clearInputs();
  if (state === 'flying') togglePause();
});
pageButtons.forEach((button,index) => {
  button.setAttribute('aria-keyshortcuts',String(index+1));
  button.addEventListener('click',() => {
    const page = button.dataset.page;
    if (page === currentPage) return;
    if (page === 'race') {
      if (courseIndex === -1 && (state === 'flying' || state === 'paused')) showPage('flight');
      else selectRace();
    } else if (page === 'free' && courseIndex === freeFlightIndex && (state === 'flying' || state === 'paused')) showPage('flight');
    else if (page === 'story') resumeCampaign();
    else showPage(page);
  });
});
for (const button of document.querySelectorAll('[data-game-dialog]')) {
  button.addEventListener('click',() => get('#'+button.dataset.gameDialog).showModal());
}
for (const mode of ['race','free']) {
  get('#'+mode+'Pilot').addEventListener('change',event => {
    arcadeChoice[mode] = event.target.value;
    updatePilotPicker(mode,event.target);
    if (mode === 'race' && race?.rival === event.target.value) selectRace();
    else if (mode === 'race') {refreshRacePilotFaces(); renderRaceRivals();}
  });
}
function startFreeFlight(fly = false) {
  reset(freeFlightIndex,fly);
  showPage('flight');
}
get('#freeFly').addEventListener('click',() => startFreeFlight());
get('#freeFlyNow').addEventListener('click',() => startFreeFlight(true));
get('#fullFlyNow').addEventListener('click',() => startFullFlight(true,null));
get('#endFlight').addEventListener('click',leaveFlight);
get('#returnTitle').addEventListener('click',returnToTitle);
get('#flightHangar').addEventListener('click',() => showPage('hangar'));
get('#fullHangar').addEventListener('click',() => showPage('hangar'));
get('#fullFly').addEventListener('click',() => get('#fullWorkshop').showModal());
get('#launchFullRoute').addEventListener('click',() => {
  get('#fullWorkshop').close();
  startFullFlight(false,get('#fullRoute').value);
});
get('#fullTimesRoute').addEventListener('change',renderFullTimes);
get('#randomRaceRival').addEventListener('click',() => chooseRaceOpponent('random'));
get('#unequipDrone').addEventListener('click',() => equipFrame(0,false));
get('#backToRacePilots').addEventListener('click',() => {
  selectRace();
  get('#racePilotPicker').click();
});
get('#raceNow').addEventListener('click',() => {reset(-1,true); showPage('flight');});
get('#raceFly').addEventListener('click',() => {reset(-1); showPage('flight');});
get('#returnFlight').addEventListener('click',() => showPage('flight'));
get('#openStoryBoard').addEventListener('click',() => storyBoard ? closeStoryBoard() : openStoryBoard());
get('#boardPrevious').addEventListener('click',() => moveStoryBoard(-1));
get('#boardNext').addEventListener('click',() => moveStoryBoard(1));
get('#boardExit').addEventListener('click',closeStoryBoard);
get('#boardResume').addEventListener('click',continueFromStoryBoard);
get('#storyBack').addEventListener('click',() => {if (lineIndex > 0) {lineIndex--; renderStory();}});
get('#storyNext').addEventListener('click',() => {
  if (lineIndex >= storyLines.length-1) {afterDialogue(); return;}
  const advance = () => {lineIndex++; renderStory();};
  const node = get('#dialogue');
  if (storyLines[lineIndex+1][0] || !node.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    advance();
    return;
  }
  const fromLines = storyLines;
  const fromLine = lineIndex;
  const button = get('#storyNext');
  button.disabled = true;
  node.animate([{opacity:1},{opacity:0}],{duration:260,easing:'ease-in'}).finished.then(() => {
    button.disabled = false;
    if (currentPage === 'story' && storyLines === fromLines && lineIndex === fromLine) advance();
  },() => {button.disabled = false;});
});
get('#storyMission').addEventListener('change',event => selectStoryMission(Number(event.target.value)));
storyCases.forEach(([selector,first],index) => {
  get(selector).addEventListener('click',() => {
    if (!hasKingAccess() && (progress.campaignNext || 0) < first) return;
    caseFourOpen = false;
    if (storyBoard) closeStoryBoard();
    const position = campaignPosition();
    const last = storyCases[index+1]?.[1] ?? courses.length+1;
    if (position < first || position >= last) selectStoryMission(first);
    else if (first > 0 && storyLines === campaignReveals[first]?.lines) {
      progress.campaignRevealed = first;
      saveProgress();
      startBriefing(first);
    } else resumeCampaign();
  });
});
get('#caseFour').addEventListener('click',() => {
  if (storyBoard) closeStoryBoard();
  caseFourOpen = true;
  renderStory();
});
get('#restartStory').addEventListener('click',() => selectStoryMission(0));
get('#prevMission').addEventListener('click',() => {missionPage--; renderMissionPage();});
get('#nextMission').addEventListener('click',() => {missionPage++; renderMissionPage();});
const jamButton = get('#jam');
jamButton.addEventListener('pointerdown',event => {
  // A second finger has its own pointer, even while the stick holds capture.
  if (event.button === 0) activateJam();
});
jamButton.addEventListener('click',event => {
  // Keyboard and assistive technology clicks have no preceding pointer press.
  if (event.detail === 0) activateJam();
});
get('#openUpgrades').addEventListener('click',() => showPage('upgrades'));
get('#backToHangar').addEventListener('click',() => showPage('hangar'));
function syncGameMusic() {
  const mode = currentPage === 'menu' ? 'menu' : currentPage === 'battle' ? (battle?.mode || get('#battleMode').value) :
    currentPage === 'race' || (currentPage === 'flight' && courseIndex === -1) ? 'race' :
    currentPage === 'full' || (currentPage === 'flight' && fullRun) ? 'full' :
    currentPage === 'free' || (currentPage === 'flight' && courseIndex === freeFlightIndex) ? 'free' : 'story';
  const active = (currentPage === 'flight' && state === 'flying') ||
    (currentPage === 'battle' && battle && !battle.paused && !battle.result);
  const level = active ? .23 : currentPage === 'menu' ? .16 : .095;
  setScoreMusic(soundEnabled && !document.hidden,mode,level);
}
function applyAudio(startMusic = true) {
  soundEnabled = options.sound;
  get('#audio').textContent = soundEnabled ? 'Sound on' : 'Sound off';
  get('#audio').setAttribute('aria-pressed',soundEnabled);
  get('#soundSetting').checked = soundEnabled;
  if (soundEnabled) enableFlightAudio();
  setAudioFocus(soundEnabled && !document.hidden);
  if (startMusic) syncGameMusic();
  if (!soundEnabled) stopFlightEffects(Object.values(effects));
}
function changeAudio(enabled) {
  options.sound = enabled;
  writeData(optionsKey,options);
  applyAudio();
}
get('#audio').addEventListener('click',() => changeAudio(!options.sound));
get('#soundSetting').addEventListener('change',event => changeAudio(event.target.checked));
get('#pause').addEventListener('click',togglePause);
function canRetryFlight() {
  return state === 'paused' || (state === 'won' && courseIndex === galeWarehouseIndex && !fullRun);
}
get('#retryFlight').addEventListener('click',() => {
  if (!canRetryFlight()) return;
  if (fullRun) startFullFlight(true);
  else reset(storyFlight ? storyMission : courseIndex,true,storyFlight);
});
action.addEventListener('click',() => nextAction());
const main = get('main');
const mainMenu = get('#mainMenu');
const menuActions = get('#menuActions');
const saveMenu = get('#saveMenu');
const settingsMenu = get('#settingsMenu');
const slotList = get('#saveSlots');
const replacePrompt = get('#replacePrompt');
const replaceSave = get('#replaceSave');

function showMenuSection(section) {
  for (const node of [menuActions,saveMenu,settingsMenu]) node.hidden = node !== section;
  section.querySelector('button:not(:disabled):not([hidden]), select')?.focus();
}
function openMenu() {
  if (currentPage === 'story') exitStoryFullscreen();
  pauseBattle();
  if (currentPage === 'battle') exitBattleFullscreen();
  if (currentPage === 'flight') exitFlightFullscreen();
  if (state === 'flying') togglePause();
  flightAudio(0,false,false,false);
  if (currentPage !== 'menu') gamePage = currentPage;
  currentPage = 'menu';
  syncGameMusic();
  main.hidden = true;
  mainMenu.hidden = false;
  get('#backToGame').hidden = !activeSlot;
  get('#loadGame').disabled = !slotKeys.some(key => loadProgress(key));
  get('#storageStatus').hidden = storageAvailable;
  showMenuSection(menuActions);
}
function enterGame(page) {
  mainMenu.hidden = true;
  main.hidden = false;
  if (page) showPage(page);
  else resumeCampaign();
  if (currentPage !== 'flight' || state !== 'flying') {
    get(currentPage === 'flight' ? '#action' : '#openMenu').focus();
  }
}
function openSave(key,saved) {
  storyBoard = null;
  activeSlot = key;
  progress = saved || {...freshProgress(),ignoreLegacyBests:true};
  race = undefined;
  battle = undefined;
  allyChoices.clear();
  opponentChoices.clear();
  applyKingUpgrades();
  arcadeChoice.race = arcadeChoice.free = 'equipped';
  const pilotsAssigned = assignPilotFrames();
  const tuningAssigned = assignRaceTuning();
  if (awardAchievements() || pilotsAssigned || tuningAssigned || !saved || hasKingAccess()) saveProgress();
  reset(0);
  renderMissionPage();
  enterGame();
}
const saveNameDialog = get('#saveNameDialog');
let saveNameAction;
function askSaveName(suggested,onSave) {
  get('#saveNameInput').value = suggested;
  saveNameAction = onSave;
  saveNameDialog.returnValue = '';
  saveNameDialog.showModal();
}
saveNameDialog.addEventListener('close',() => {
  const commit = saveNameAction;
  saveNameAction = undefined;
  if (saveNameDialog.returnValue === 'save') commit?.(cleanSaveName(get('#saveNameInput').value));
});
function chooseSave(creating) {
  replacePrompt.hidden = replaceSave.hidden = true;
  get('#saveTitle').textContent = creating ? 'New game' : 'Load game';
  slotList.replaceChildren(...slotKeys.map((key,index) => {
    const saved = loadProgress(key);
    const button = document.createElement('button');
    const checkpoint = saved?.campaignCursor ?? saved?.campaignNext ?? 0;
    const label = !saved ? 'Empty' : checkpoint >= courses.length ? 'Campaign complete' : courses[checkpoint]?.name || 'Saved campaign';
    const name = saved?.playerName ? saved.playerName+' · ' : '';
    button.textContent = 'Slot ' + (index+1) + ' · ' + name + label;
    const create = () => askSaveName('',playerName =>
      openSave(key,{...freshProgress(),playerName,ignoreLegacyBests:true}));
    button.disabled = !creating && !saved;
    button.addEventListener('click',() => {
      if (!creating) {openSave(key,saved); return;}
      if (!saved) {create(); return;}
      replacePrompt.textContent = 'Replace all progress in slot ' + (index+1) + '?';
      replacePrompt.hidden = replaceSave.hidden = false;
      replaceSave.onclick = create;
      replaceSave.focus();
    });
    if (creating || !saved) return button;
    const row = document.createElement('div');
    row.className = 'save-row';
    const rename = document.createElement('button');
    rename.textContent = 'Rename';
    rename.setAttribute('aria-label','Rename slot '+(index+1));
    rename.addEventListener('click',() => askSaveName(saved.playerName,name => {
      if (activeSlot === key) {
        progress.playerName = name;
        applyKingUpgrades();
        awardAchievements();
        if (!frameAvailable(progress.selected)) progress.selected = 0;
        saveProgress();
        if (!frameAvailable(axolotlFrameIndex) && battle?.units.some(unit => unit.frame === fleet[axolotlFrameIndex])) battle = undefined;
        if (airframe.omega && !frameAvailable(fleet.indexOf(airframe))) reset(courseIndex,false,storyFlight);
        else refreshLoadout();
      } else {
        saved.playerName = name;
        if (!frameAvailable(saved.selected,saved)) saved.selected = 0;
        writeData(key,saved);
      }
      chooseSave(false);
    }));
    row.append(button,rename);
    return row;
  }));
  showMenuSection(saveMenu);
}
const openingCredits = get('#openingCredits');
const openingVideo = get('#openingVideo');

let openingTimeout;
function holdTitle() {
  if (openingCredits.hidden) return;
  clearTimeout(openingTimeout);
  openingCredits.classList.add('holding');
  openingVideo.pause();
  get('#openingInspire').hidden = true;
  get('#skipCredits').textContent = 'Tap anywhere to continue';
}
function advanceOpening() {
  if (openingCredits.classList.contains('holding')) finishOpeningCredits();
  else holdTitle();
}
function finishOpeningCredits() {
  if (openingCredits.hidden) return;
  clearTimeout(openingTimeout);
  openingCredits.hidden = true;
  openingVideo.pause();
  openMenu();
}
get('#touchStart').addEventListener('click',() => {
  get('#startScreen').hidden = true;
  applyAudio(false);
  openingCredits.hidden = false;
  get('#skipCredits').focus();
  openingTimeout = setTimeout(holdTitle,15000);
  openingVideo.currentTime = 0;
  openingVideo.muted = readData(optionsKey)?.sound === false;
  openingVideo.play().catch(() => {
    if (openingCredits.hidden || openingCredits.classList.contains('holding')) return;
    openingVideo.muted = true;
    openingVideo.play().catch(holdTitle);
  });
});
openingCredits.addEventListener('click',advanceOpening);
openingVideo.addEventListener('timeupdate',() => {
  if (openingCredits.classList.contains('holding')) return;
  get('#openingInspire').hidden = openingVideo.currentTime < 2.5 || openingVideo.currentTime >= 6;
});
openingVideo.addEventListener('ended',holdTitle);
openingVideo.addEventListener('error',holdTitle);
get('#openMenu').addEventListener('click',openMenu);
get('#backToGame').addEventListener('click',() => enterGame(gamePage));
get('#loadGame').addEventListener('click',() => chooseSave(false));
get('#newGame').addEventListener('click',() => chooseSave(true));
get('#openSettings').addEventListener('click',() => showMenuSection(settingsMenu));
document.querySelectorAll('.menu-back').forEach(button =>
  button.addEventListener('click',() => showMenuSection(menuActions)));
const difficulty = get('#difficulty');
difficulty.value = options.difficulty;
difficulty.addEventListener('change',() => {
  options.difficulty = difficulty.value;
  writeData(optionsKey,options);
});
const sensitivity = get('#sensitivity');
sensitivity.value = options.sensitivity;
get('#sensitivityValue').textContent = options.sensitivity + '%';
sensitivity.addEventListener('input',() => {
  options.sensitivity = Number(sensitivity.value);
  get('#sensitivityValue').textContent = options.sensitivity + '%';
  writeData(optionsKey,options);
});

function renderCharacterFiles() {
  get('#characterFiles').replaceChildren(...Object.entries(crew).map(([key,[name,role,portrait,age]]) => {
    const card = document.createElement('button');
    card.addEventListener('click',() => showCharacterProfile(key));
    const image = document.createElement('img');
    image.src = key === 'rook' ? 'assets/rook-cast.webp' : crewPortraitUrl('crew-' + portrait);
    image.alt = '';
    image.loading = 'lazy';
    image.width = image.height = 88;
    const text = document.createElement('span');
    const heading = document.createElement('strong');
    heading.textContent = name;
    const position = document.createElement('span');
    position.className = 'character-role';
    position.textContent = role + ' · Age ' + age;
    const bio = document.createElement('span');
    const unlocked = unlockedPilots().includes(key);
    card.disabled = !unlocked;
    bio.textContent = unlocked ? 'View full profile · '+fleet[progress.pilotFrames[key]].name : 'Unlock after Story '+pilotUnlocks[key];
    bio.className = 'profile-link';
    text.append(heading,position,bio);
    card.append(image,text);
    return card;
  }));
}
let profileCharacter;
const profileDialog = get('#characterProfile');
const profileViewport = get('#profileViewport');
let profileZoom = 100;
let profileTap, lastProfileTap;
function setProfileZoom(value) {
  const previousZoom = profileZoom;
  const centerY = (profileViewport.scrollTop + profileViewport.clientHeight/2) / (previousZoom/100);
  const centerX = (profileViewport.scrollLeft + profileViewport.clientWidth/2) / (previousZoom/100);
  profileZoom = clamp(value,100,250);
  profileViewport.style.setProperty('--profile-zoom',profileZoom/100);
  profileViewport.classList.toggle('zoomed',profileZoom > 100);
  profileViewport.scrollTo(centerX*profileZoom/100-profileViewport.clientWidth/2,
    centerY*profileZoom/100-profileViewport.clientHeight/2);
  get('#profileZoomLevel').value = profileZoom+'%';
  get('#profileZoomOut').disabled = profileZoom === 100;
  get('#profileZoomIn').disabled = profileZoom === 250;
}
get('#profileZoomOut').addEventListener('click',() => setProfileZoom(profileZoom-25));
get('#profileZoomIn').addEventListener('click',() => setProfileZoom(profileZoom+25));
function profileCharacters() {
  const unlocked = unlockedPilots();
  return Object.keys(crew).filter(key => unlocked.includes(key));
}
function showCharacterProfile(key) {
  const characters = profileCharacters();
  if (!characters.includes(key)) return;
  profileCharacter = key;
  profileTap = lastProfileTap = null;
  get('#profilePrevious').disabled = get('#profileNext').disabled = characters.length < 2;
  const [name,role,portrait,age] = crew[key];
  const art = get('#profileArt');
  art.src = crewPortraitUrl('crew-full-' + portrait);
  art.alt = 'Full-body illustration of ' + name;
  get('#profileName').textContent = name;
  get('#profileRole').textContent = role + ' · Age ' + age;
  get('#profileBio').textContent = crewBios[key];
  if (!profileDialog.open) profileDialog.showModal();
  setProfileZoom(100);
}
function cycleCharacterProfile(direction) {
  if (!profileDialog.open) return;
  const characters = profileCharacters();
  const current = characters.indexOf(profileCharacter);
  if (current >= 0 && characters.length > 1) {
    showCharacterProfile(characters[(current+direction+characters.length)%characters.length]);
  }
}
get('#profilePrevious').addEventListener('click',() => cycleCharacterProfile(-1));
get('#profileNext').addEventListener('click',() => cycleCharacterProfile(1));
profileViewport.addEventListener('dblclick',event => {
  if (event.sourceCapabilities?.firesTouchEvents) return;
  event.preventDefault();
  setProfileZoom(200);
});
profileViewport.addEventListener('pointerdown',event => {
  if (event.pointerType !== 'touch' || !event.isPrimary) return;
  profileTap = {id:event.pointerId,x:event.clientX,y:event.clientY,time:performance.now()};
});
profileViewport.addEventListener('pointercancel',() => {profileTap = lastProfileTap = null;});
profileViewport.addEventListener('pointerup',event => {
  if (!profileTap || profileTap.id !== event.pointerId) return;
  const tap = profileTap;
  profileTap = null;
  const now = performance.now();
  if (now-tap.time > 260 || Math.hypot(event.clientX-tap.x,event.clientY-tap.y) > 18) {
    lastProfileTap = null;
    return;
  }
  if (lastProfileTap && now-lastProfileTap.time < 330 &&
      Math.hypot(tap.x-lastProfileTap.x,tap.y-lastProfileTap.y) < 32) {
    lastProfileTap = null;
    setProfileZoom(200);
  } else lastProfileTap = {...tap,time:now};
});
let profileDrag;
profileViewport.addEventListener('pointerdown',event => {
  if (profileZoom === 100 || event.pointerType !== 'mouse' || event.button !== 0) return;
  event.preventDefault();
  profileViewport.focus({preventScroll:true});
  profileViewport.setPointerCapture(event.pointerId);
  profileDrag = {x:event.clientX,y:event.clientY,left:profileViewport.scrollLeft,top:profileViewport.scrollTop};
  profileViewport.classList.add('dragging');
});
profileViewport.addEventListener('pointermove',event => {
  if (!profileDrag || !profileViewport.hasPointerCapture(event.pointerId)) return;
  profileViewport.scrollTo(profileDrag.left+profileDrag.x-event.clientX,
    profileDrag.top+profileDrag.y-event.clientY);
});
profileViewport.addEventListener('lostpointercapture',() => {
  profileDrag = null;
  profileViewport.classList.remove('dragging');
});
profileDialog.addEventListener('keydown',event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'Backspace') {
    event.preventDefault();
    setProfileZoom(100);
    return;
  }
  const step = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
  if (!step) return;
  if (profileZoom > 100 && !event.target.matches('#profilePrevious,#profileNext')) {
    event.preventDefault();
    profileViewport.scrollBy(step[0]*35,step[1]*35);
  } else if (step[0]) {
    event.preventDefault();
    cycleCharacterProfile(step[0]);
  }
});
renderCharacterFiles();

function preloadMedia() {
  const sceneArt = Object.values(campaignReveals).flatMap(({lines}) =>
    lines.flatMap(([, , ,illustration]) => illustration ? [illustration.src] : []));
  const art = ['assets/night-watch-crew-rafael-raised.webp',...sceneArt,...Object.values(caseIntros).map(({src}) => src),caseFour.src];
  const atlases = [sentinelArt,...customDroneArt.values(),atlas,quayAtlas,omegaArt,onyxArt,clubAtlas,storyAtlas,fleetArt,equipmentAtlas,factoryAtlas,workcellAtlas,shipAtlas,shipMachineryAtlas,verticalShipAtlas];
  const media = [
    ...atlases.map(image => () => image.decode()),
    ...art.map(url => () => {
      const image = new Image();
      image.fetchPriority = 'low';
      image.src = url;
      return image.decode();
    }),
    ...Object.values(effects).map(effect => () => new Promise(resolve => {
      if (effect.readyState >= 2) {resolve(true); return;}
      const events = new AbortController();
      const done = () => {
        clearTimeout(timeout);
        events.abort();
        resolve(effect.readyState >= 2);
      };
      const timeout = setTimeout(done,5000);
      effect.addEventListener('loadeddata',done,{signal:events.signal});
      effect.addEventListener('error',done,{signal:events.signal});
      effect.preload = 'auto';
      if (effect.paused && effect.networkState === HTMLMediaElement.NETWORK_EMPTY) effect.load();
    }))
  ];
  const meter = get('#mediaProgress');
  const status = get('#mediaStatus');
  meter.max = media.length;
  meter.value = 0;
  let unavailable = 0;
  let next = 0;
  const warm = async () => {
    while (next < media.length) {
      const load = media[next++];
      if (await Promise.resolve().then(load).catch(() => false) === false) unavailable++;
      meter.value++;
    }
  };
  status.textContent = 'Preloading art and audio…';
  Promise.all(Array.from({length:4},warm)).then(() => {
    status.textContent = unavailable ? 'Ready to play · some media may load on demand' : 'Art and audio ready';
  });
}
for (const artwork of [...customDroneArt.values(),quayAtlas,omegaArt,onyxArt,clubAtlas,storyAtlas,fleetArt]) {
  artwork.addEventListener('load',() => {
    flightNeedsRender = true;
    if (currentPage === 'hangar') renderLoadout();
    if (currentPage === 'flight') drawRaceLoadout();
  });
}
for (const artwork of [equipmentAtlas,factoryAtlas,workcellAtlas,shipAtlas,shipMachineryAtlas,verticalShipAtlas]) {
  artwork.addEventListener('load',() => {
    if (course) terrain = paintTerrain();
    flightNeedsRender = true;
  });
}
atlas.addEventListener('load',() => {
  if (course) terrain = paintTerrain();
  flightNeedsRender = true;
  renderLoadout();
});
let flightNeedsRender = true;
let last = performance.now();
let lastRender = -Infinity;
let wasFlying = false;
let wasMixActive = false;
function frame(now) {
  const startedFlying = state === 'flying';
  let remaining = Math.min(Math.max(0,(now-last)/1000),.1);
  if (currentPage === 'battle') tickBattle(now,remaining);
  while (remaining > 0 && state === 'flying') {
    const step = Math.min(remaining,1/60);
    update(step);
    remaining -= step;
  }
  const flying = state === 'flying';
  const mixActive = (currentPage === 'flight' && flying) ||
    Boolean(currentPage === 'battle' && battle && !battle.paused && !battle.result);
  if (mixActive !== wasMixActive) {
    wasMixActive = mixActive;
    syncGameMusic();
  }
  if ((wasFlying || startedFlying) && !flying) flightAudio(0,false,false,false);
  wasFlying = flying;
  last = now;
  const animateFlight = flying && (!phoneLayout.matches || now-lastRender >= 32);
  if (currentPage === 'flight' && (flightNeedsRender || animateFlight)) {
    draw();
    hud();
    flightNeedsRender = false;
    lastRender = now;
  } else if (currentPage === 'hangar' && now-lastRender >= 33) {
    renderLoadout();
    lastRender = now;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

const exitStoryFullscreen = createFullscreenControl(get('#page-story'),get('#boardFullscreen'),'story-board-expanded');
const exitFlightFullscreen = createFullscreenControl(
  get('#page-flight'),get('#flightFullscreen'),'flight-expanded',refreshFlightViewport
);
initBattleControls();
for (const list of document.querySelectorAll('[data-page-size]')) {
  const pager = document.createElement('div');
  pager.className = 'list-pagination';
  const previous = document.createElement('button');
  const next = document.createElement('button');
  const status = document.createElement('output');
  previous.type = next.type = 'button';
  previous.textContent = 'Previous';
  next.textContent = 'Next';
  status.setAttribute('aria-live','polite');
  pager.append(previous,status,next);
  list.after(pager);
  let page = 0;
  let previousSize;
  const refresh = () => {
    const compact = Number(list.dataset.phonePageSize || list.dataset.pageSize);
    const size = window.innerHeight < 480 ? Math.min(2,compact) :
      phoneLayout.matches ? compact : Number(list.dataset.pageSize);
    if (previousSize && size !== previousSize) page = Math.floor(page*previousSize/size);
    previousSize = size;
    const cards = [...list.children];
    const pages = Math.max(1,Math.ceil(cards.length/size));
    page = Math.min(page,pages-1);
    cards.forEach((card,index) => {card.hidden = Math.floor(index/size) !== page;});
    previous.disabled = page === 0;
    next.disabled = page === pages-1;
    status.textContent = (page+1)+' / '+pages;
    pager.hidden = pages === 1 || (list.id === 'standardUpgrades' && list.hidden);
  };
  previous.addEventListener('click',() => {if (page > 0) page--; refresh();});
  next.addEventListener('click',() => {if (!next.disabled) page++; refresh();});
  new MutationObserver(refresh).observe(list,{childList:true,attributes:true,attributeFilter:['hidden']});
  window.addEventListener('resize',refresh);
  refresh();
}
preloadMedia();
get('#touchStart').disabled = false;
