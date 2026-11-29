// Opening, mid-race while the player leads or trails, then rival win and rival loss.
const racePilots = {
  rook: [
    ['I’ll call the blind corner. Keep me honest through the rest.', 'First through the shutter buys coffee.'],
    ['Clean line. Trust it through the next gate.', 'You’re making me work for every meter.'],
    ['Don’t chase my lights. Fly your own line.', 'You’ve got room to gain it back.'],
    ['That one’s mine. I’ll show you where I found the time.', 'First through. Your next run is going to be closer.'],
    ['You earned that finish. Coffee’s on me.', 'I lost you at the second gate. Show me that turn again.']
  ],
  cipher: [
    ['Telemetry is live. Give me something worth graphing.', 'I mapped the gaps. Let’s see who reads them better.'],
    ['You just made my prediction obsolete.', 'Good correction. I’m saving that split.'],
    ['Your throttle trace is choppy. Smooth it out.', 'There’s a cleaner line two meters left.'],
    ['The clock and my trace agree. That one’s mine.', 'I took the shorter line. The trace is yours to study.'],
    ['I’ll keep the graph. You can keep the win.', 'Your last split beat my best model. Nice work.']
  ],
  patch: [
    ['I checked both rigs. Now let’s hear those motors.', 'Steady hands at the gate. Save the throttle for the straight.'],
    ['That turn sounded clean from here.', 'Good work. You’re loading the motors evenly.'],
    ['Ease off before the bend. Your motors will thank you.', 'You’re wrestling the stick. Let the frame settle.'],
    ['First through. Now bring both rigs back in one piece.', 'That’s one for the mechanic. We’ll check the logs together.'],
    ['You got more out of that frame than I did. Well flown.', 'You win. I’m making a note of that braking line.']
  ],
  director: [
    ['Run it like a field exercise. Bring the drone home.', 'Clear the route and keep your attention on the next gate.'],
    ['Good judgment. Hold that line.', 'You picked the safe gap without giving up time.'],
    ['Reset your approach. You still have a section left.', 'Look ahead. The next turn matters more than the last one.'],
    ['I have the faster time. Let’s debrief while it’s fresh.', 'That’s my run. Good discipline all the way in.'],
    ['Your decision at the final gate made the difference. Well done.', 'That’s a clean win. I’m adding your line to the briefing.']
  ],
  sable: [
    ['My freight moves on schedule. You’re about to hold it up.', 'Every aisle here belongs to me. Try to keep up.'],
    ['You shaved a second. I’ll charge it back at the next gate.', 'A narrow lead. You haven’t earned the dock yet.'],
    ['You’re behind schedule. I don’t make allowances.', 'If you worked my floor, I’d pull you off the route.'],
    ['I own the dock and the clock. We’re finished.', 'You had the whole warehouse and still came in late.'],
    ['Enjoy the timestamp. It won’t buy you the warehouse.', 'You beat my schedule once. It won’t happen twice.']
  ],
  iman: [
    ['I’ve logged every shipment here. Now I get to fly the route.', 'Those empty aisles are finally good for something.'],
    ['You fit through there? I’d have routed a pallet around it.', 'Nice! Keep that rhythm past the racks.'],
    ['The left aisle opens up after the next marker.', 'You can still catch me. This floor has a fast last section.'],
    ['First through. Put that one in the dispatch log.', 'I knew the short aisle would pay off. Good run.'],
    ['You beat my best dispatch time. I’m writing that down.', 'Okay, that last gap was yours. Race me again sometime.']
  ],
  reed: [
    ['Treat it like a qualification run. Clean and by the book.', 'Three sections. Let’s get a time worth filing.'],
    ['Good execution. Finish the route the same way.', 'That clearance would pass any flight review.'],
    ['Recover at the next gate. There’s no shortcut on this side.', 'You gave away room there. Adjust and keep moving.'],
    ['I have the faster run. We’ll compare the logs afterward.', 'Time confirmed. Good flying out there.'],
    ['You have the better time. I’ll put it on the record.', 'Clear win. I’d take that approach on an operation.']
  ],
  morrow: [
    ['I used to set the schedules at this quay. Now I set the pace.', 'A berth here costs more than your drone. Try not to scrape it.'],
    ['Ahead by a fraction. The crosswind will collect the rest.', 'You’ve gone early. I’ll own the approach to the shutter.'],
    ['You’re drifting off the line I left you.', 'Everything here runs on my timetable, including you.'],
    ['The quay keeps my time. The result should surprise no one.', 'The shutter’s open for me. You can wait.'],
    ['One result won’t change who runs these docks.', 'You’ve taken the time. Leave before I ask for it back.']
  ],
  kade: [
    ['Ever race a tug mechanic? Read the wind before you touch the stick.', 'I’ll take the harbor side. Follow if you can.'],
    ['Good catch. That gust was trying to push you into the wall.', 'You held that line as steady as a tug under load.'],
    ['Quit fighting the gust. Let it carry you through.', 'Bring it in tighter at the next marker.'],
    ['First to the shutter. Harbor side was the call.', 'That’s a good tow line. I’ll show you where it opens up.'],
    ['You read the wind better than I did. Fair win.', 'Nice work. I owe you a run when the water’s rough.']
  ],
  vey: [
    ['I cross oceans on my schedule. You have three sections to keep up.', 'Choose a lane. I’ve already taken the useful ones.'],
    ['You’re in front. Front positions have a habit of changing.', 'A small advantage. Let’s see what it costs you.'],
    ['You’re falling astern. I don’t wait for stragglers.', 'That gap is closing. Take it if you still can.'],
    ['First through. I expected nothing less.', 'I set the passage time. You can read it from behind.'],
    ['Keep the victory. My ships will still leave on schedule.', 'You’ve won a race. I’ll remember the inconvenience.']
  ],
  leena: [
    ['Practice the approach you’d trust with a rescue team below.', 'Let’s find a clean line through all three sections.'],
    ['Excellent clearance. Keep the descent controlled.', 'That approach would give the crew time to move.'],
    ['Settle the drone and look to the next opening.', 'Take the wide approach. You’ll gain it back on exit.'],
    ['First through. We both brought our drones home.', 'I have the faster passage. Let’s compare approaches.'],
    ['You found a better line. I’d use it on a rescue.', 'Well flown. That finish was controlled from start to end.']
  ],
  mateo: [
    ['I’ve worked the deck from below. Flying over it is new to me.', 'I know where the cranes swing. Let’s run between them.'],
    ['That was close. You cleared the corner by a boot length.', 'You went through that gap like it was a marked walkway.'],
    ['There’s a clear opening past the next pallet.', 'Look for the rail. It’ll line you up with the shutter.'],
    ['I made it first. Never thought I’d say that from a flight deck.', 'First through. Guess all those deck shifts taught me something.'],
    ['You had the cleaner approach. I’m glad I got to see it.', 'Good race. I’m keeping that route in my pocket.']
  ]
};
const randomBetween = (min,max) => min + (max-min)*Math.random();
const pick = options => options[Math.floor(Math.random()*options.length)];
const raceDistricts = [
  {name:'Loading Bay Sprint', props:['cargo','forklift','pallet','hangar','toolbox'], y:[220,315,180,270]},
  {name:'Rail Yard Sprint', props:['train','cargo','rack','pallet'], y:[155,320,185,320]},
  {name:'Floodworks Sprint', props:['water','tank','rack','pump','manifold'], y:[310,200,300,190]},
  {name:'Sorting Floor Sprint', props:['rack','forklift','cargo','laser','assembly'], y:[200,320,210,290]},
  {name:'Gale Warehouse Sprint', props:['cargo','fan','drum','forklift'], y:[225,305,205,285], wind:175}
];
const raceSectionCount = 3;
const rivalPace = 1.045;
function generateRace(playerFrame,previousRival,previousCourse,existingRival,existingFrame) {
  const rival = existingRival || pick(Object.keys(racePilots).filter(name => name !== previousRival));
  const frame = existingFrame || fleet[progress.pilotFrames?.[rival]] || pick(fleet.filter(frame => frame !== playerFrame && !frame.omega));
  const crosswind = raceDistricts.find(district => district.wind);
  const available = raceDistricts.filter(district => !district.wind && district.name !== previousCourse);
  const sections = [];
  const windSection = Math.random() < .35 ? 1+Math.floor(Math.random()*2) : -1;
  let finishTime = 0;
  for (let index=0;index<raceSectionCount;index++) {
    const district = index === windSection ? crosswind : available.splice(Math.floor(Math.random()*available.length),1)[0];
    const segment = generateRaceSection(district,index);
    sections.push({...segment,startTime:finishTime});
    finishTime += segment.splits.at(-1);
  }
  return {rival,frame,sections,finishTime,paceVersion:2};
}
function generateRaceSection(district,index) {
  const start = [64,250];
  const exit = [Math.round(randomBetween(168,332)),152];
  const gates = [];
  const walls = [];
  const cameras = [];
  const path = [start];
  for (let column=0;column<4;column++) {
    const x = 172 + column*187 + randomBetween(-12,12);
    const y = district.y[column] + randomBetween(-20,20);
    const halfGap = randomBetween(74,86);
    const width = randomBetween(60,94);
    const left = x-width/2;
    gates.push([x,y]);
    for (const [top,bottom] of [[20,y-halfGap],[y+halfGap,480]]) {
      const height = bottom-top;
      if (height >= 118) {
        const split = Math.round(height*randomBetween(.40,.60));
        walls.push([left,top,width,split-5,pick(district.props)]);
        walls.push([left+5,top+split+5,width-5,height-split-5,pick(district.props)]);
      } else {
        walls.push([left,top,width,height,pick(district.props)]);
      }
    }
    if (column === (index+1)%4) {
      const top = y-halfGap-22 < 34;
      const offset = top ? 45 : -45;
      cameras.push([left-28,y+offset,top ? -.35 : .35,index === 0 ? 'green' : 'red']);
    }
    const line = y+randomBetween(-15,15);
    path.push([left-25,line],[x+width/2+25,line]);
  }
  path.push([902,exit[0]],[960,exit[0]]);
  const speed = district.wind ? randomBetween(126,138) : randomBetween(134,151);
  const splits = [0];
  for (let i=1;i<path.length;i++) {
    const [x,y] = path[i];
    const [px,py] = path[i-1];
    splits.push(splits[i-1]+Math.hypot(x-px,y-py)/(speed*randomBetween(.87,1.12))*rivalPace);
  }
  return {
    path,splits,
    course:{name:district.name,seconds:64,start,exit,gates,walls,cameras,wind:district.wind || 0,
      sentinels:index === 0 ? 0 : 1,
      intro:'Race through three sections. Clear four gates per section and fly through each east shutter. Battery, time, and jams carry over.'}
  };
}
function rivalPosition(race,time) {
  if (time < 0 || time >= race.finishTime) return null;
  const index = race.sections.findLastIndex(section => section.startTime <= time);
  const section = race.sections[index];
  const local = time-section.startTime;
  const next = section.splits.findIndex(split => split > local);
  if (next < 1) return null;
  const ratio = (local-section.splits[next-1])/(section.splits[next]-section.splits[next-1]);
  const [x,y] = section.path[next-1];
  const [nx,ny] = section.path[next];
  // Ease lateral velocity through obstacle gaps while maintaining forward momentum.
  const lateral = ratio*ratio*(3-2*ratio);
  const lateralSpeed = (ny-y)*6*ratio*(1-ratio);
  return [x+(nx-x)*ratio,y+(ny-y)*lateral,Math.atan2(lateralSpeed,nx-x)+Math.PI/2,index];
}
