/* Everything the playbook says lives in this file.
   Tips: a string, or {t: text, d: 'lesson date, MM/DD/YY'}.
   Drills: src 'coach' = from the coaches' notes, src 'added' = suggested. Keep this list short: only footwork basics are added.
   cat: the label on the drill card. KID holds the words Melody sees for the same drill.
   Court units are metres. x: + is Melody's forehand side. y: 0 is her baseline, 11.9 is the net. */

const NOW = {
  date: '12/22/26',
  cues: [
    {t: 'Racquet up first, then down on the side', why: 'This builds the C shape on the forehand.', go: 'shot-forehand'},
    {t: 'Leave space to the ball', why: 'Her body sometimes gets too close. Stay back a little.', go: 'shot-footwork'},
    {t: 'Chest stays sideways', why: 'Keep the chest turned while she hits.', go: 'shot-footwork'}
  ],
  /* Practice for this week: drill and minutes. Melody sees the same list as her practice for today. */
  plan: [['split-go', 5], ['little-feet', 5], ['drop-brush', 10], ['catch-space', 5], ['turn-run-recover', 10]]
};

const FIXES = [
  {see: 'Forehand racquet face opens', say: 'Smaller takeback. Keep the racquet on the right side of the body.', go: 'drill-drop-brush'},
  {see: 'Too close to the ball', say: 'Stay back a little and keep the chest sideways.', go: 'drill-catch-space'},
  {see: 'No topspin on the backhand', say: 'Move closer, left arm only, brush up. Then work back.', go: 'drill-left-arm-ladder'},
  {see: 'Backhand racquet face opens', say: 'Keep the head still.', go: 'shot-backhand'},
  {see: 'Backhand feels wobbly', say: 'Stop, then hit. Feet set before contact.', go: 'drill-little-feet'},
  {see: 'Racquet bounces up and down on the run', say: 'Turn once, then run with the racquet quiet at the back.', go: 'drill-turn-run-recover'}
];

const SHOTS = [
{ id: 'ready', name: 'Ready and turn',
  focus: ['Ready position matters more than hitting the ball', 'Racquet up on the turn'],
  sections: [
    {h: 'Every ball', items: [
      'The ready position is more important than hitting the ball. Praise a good one even when the ball misses.',
      'When she turns, the racquet stays up.']},
    {h: 'After the turn', items: [
      'Forehand: stop-sign ready position.',
      'Backhand: racquet at the back, then run without moving it up and down.']}],
  drills: ['split-go', 'drop-brush'] },
{ id: 'forehand', name: 'Forehand', swing: 'forehand',
  focus: ['Stop sign', 'Big C on the side', 'Finish on the shoulder'],
  sections: [
    {h: 'Grip', items: [{t: 'Leave a one-finger gap to the bottom of the racquet.', d: '12/18/26'}]},
    {h: 'Take the racquet back', items: [
      'After the turn, get to the stop-sign ready position.',
      {t: 'Racquet goes up first, then down on the side. This reinforces the C shape.', d: '12/22/26'},
      {t: 'Keep the racquet on the right side of the body as much as possible. That makes a big C and closes the racquet face.', d: '12/10/26'},
      {t: 'Taking it back too far encourages the racquet face to open.', d: '12/10/26'}]},
    {h: 'Hit', items: [
      'Let the hand go through first and push the ball.',
      'Keep the same angle, with the racquet face closed.',
      'Brush up on the ball.']},
    {h: 'Finish', items: [
      'Extend the arm more before it goes across to the shoulder.',
      'Finish with the racquet on the shoulder and hold it with the left hand.']}],
  drills: ['drop-brush', 'turn-run-recover'] },
{ id: 'backhand', name: 'Two-handed backhand', swing: 'backhand',
  focus: ['Feet set before contact', 'Left hand pushes and brushes up', 'Head still'],
  sections: [
    {h: 'Grip and hands', items: [
      'Right hand in a continental grip.',
      'The left hand pushes and brushes up on the ball.',
      'Extend the left arm more.']},
    {h: 'Getting there', items: [
      'The first step cannot be too big. Start with small steps.',
      'After the unit turn, run with the racquet at the back. Don\'t move it up and down.']},
    {h: 'Feet and balance', items: [
      'Step the right foot forward to help the body weight transfer.',
      'Feet must be set before contact.',
      {t: 'Keep the stance closed and contact the ball before moving the foot up. Then bring up the leg.', d: '12/18/26'},
      'Stay stable. As she gets more stable, the chest stays sideways longer: stop, then hit.']},
    {h: 'Contact', items: [
      'Focus on the arm extension.',
      'Keep the head still, so the racquet face stays closed.']}],
  drills: ['left-arm-ladder', 'turn-run-recover', 'little-feet'] },
{ id: 'footwork', name: 'Footwork and space',
  focus: ['Small steps first', 'Leave space', 'Recover to the middle'],
  sections: [
    {h: 'Space', items: [
      {t: 'Sometimes the body gets too close to the ball. Stay back a little.', d: '12/22/26'},
      {t: 'The chest keeps facing sideways.', d: '12/22/26'}]},
    {h: 'Moving to the ball', items: [
      'Turn first, then run.',
      'Start with small steps, not one big one.',
      'Stop, then hit.']},
    {h: 'After the hit', items: ['Shuffle back to the middle to recover.']},
    {h: 'Deep balls', items: ['Go back one or two steps and hit up on the ball for defense.']}],
  drills: ['turn-run-recover', 'step-back-defense', 'split-go', 'little-feet', 'figure-eight', 'catch-space'] }
];

const DRILLS = [
{ id: 'drop-brush', src: 'coach', cat: 'Forehand', name: 'Drop, brush, shoulder',
  sum: 'A hand-dropped ball so she can work on the whole forehand shape without running.',
  steps: [
    {at: {M: [0, 1], C: [1.7, 2]}, t: 'Stop sign, sideways to the coach', d: 'Melody turns and holds the stop-sign ready position.'},
    {at: {M: [0, 1], C: [1.7, 2]}, ball: [[1.5, 2], [.8, 1.6]], drop: 1, t: 'Coach drops the ball', d: 'Drop it by hand to her forehand side, an arm and a racquet away.'},
    {at: {M: [0, 1], C: [1.7, 2]}, ball: [[.8, 1.6], [-1.5, 15]], t: 'Brush up', d: 'Swing up the back of the ball.'},
    {at: {M: [0, 1], C: [1.7, 2]}, t: 'Racquet on the shoulder', d: 'Finish on the shoulder and hold it there with the left hand.'}],
  watch: ['Racquet up before the ball drops', 'Arm extends before it crosses to the shoulder', 'Left hand holds the finish'],
  reps: '3 sets of 8. Count only the ones with a held finish.',
  next: ['Coach checks the stop sign, then drops', 'Drop a little farther away, so she takes one small step'] },
{ id: 'left-arm-ladder', src: 'coach', cat: 'Backhand', name: 'Left-arm topspin ladder',
  sum: 'Use this when the backhand has no topspin. Start close with the left arm only, then move back and add the right arm.',
  steps: [
    {at: {M: [-1.5, 8.6], C: [-1, 13.4]}, t: 'Start close, on the left side', d: 'Right arm bends behind her back. Left arm only holds the racquet.'},
    {at: {M: [-1.5, 8.6], C: [-1, 13.4]}, ball: [[-1.9, 9], [-1, 15.2]], t: 'Left arm brushes up', d: 'Make enough topspin to lift the ball over the net.'},
    {move: {M: [[-1.5, 8.6], [-1.5, 5]]}, at: {C: [-1, 13.4]}, t: 'Move back slowly', d: 'Go back only while the ball still spins and clears the net.'},
    {move: {M: [[-1.5, 5], [-1.5, .4]]}, at: {C: [-1, 13.4]}, t: 'Add the right arm back', d: 'Same brush with two hands. The left arm still does the work.'}],
  watch: ['Ball goes up and then dips', 'Left arm extends', 'Head stays still'],
  reps: '5 good ones at each spot before moving back. If the spin goes, move forward again.',
  next: ['Two-handed from the baseline with a gentle feed', 'Add the right-foot step'] },
{ id: 'turn-run-recover', src: 'coach', cat: 'Footwork', name: 'Turn, run, hit, shuffle back',
  sum: 'Turn, run to the ball, hit, then shuffle back to the middle. One side only at first, then mix them.',
  variants: [
    {n: 'Forehand only', steps: side(1)},
    {n: 'Backhand only', steps: side(-1)},
    {n: 'Mix up', steps: [...side(1), ...side(-1)]}],
  watch: ['The turn comes before the first step', 'First step is small', 'Racquet stays quiet on the run', 'Back to the middle every time'],
  reps: '6 balls each side, rest, then 8 mixed.',
  next: ['Coach hides which side is next', 'Feed a little wider'] },
{ id: 'step-back-defense', src: 'coach', cat: 'Footwork', name: 'Step back and hit up',
  sum: 'The coach throws the ball deep. She goes back one or two steps and hits up on it.',
  steps: [
    {at: {M: [0, .3], C: [0, 8.4]}, t: 'Ready at the baseline', d: 'Racquet up, ready to turn.'},
    {at: {M: [0, .3], C: [0, 8.4]}, ball: [[0, 8.2], [.9, .6]], t: 'Coach throws it deep', d: 'High and past where she is standing.'},
    {move: {M: [[0, .3], [.2, -1.5]]}, at: {C: [0, 8.4]}, t: 'Go back one step or two', d: 'Turn first and move back, so the ball stays in front.'},
    {at: {M: [.2, -1.5], C: [0, 8.4]}, ball: [[.9, -1], [-1.6, 15.2]], t: 'Hit up', d: 'High over the net to buy time.'},
    {move: {M: [[.2, -1.5], [0, .3]]}, at: {C: [0, 8.4]}, t: 'Recover', d: 'Come back to the starting spot.'}],
  watch: ['She turns before going back', 'The ball goes up, not flat', 'She still leaves space to the ball'],
  reps: '3 sets of 6.',
  next: ['Mix short and deep throws', 'Throw to the backhand side'] },
{ id: 'split-go', src: 'added', cat: 'Footwork', name: 'Split step, then go',
  sum: 'A small hop and a balanced landing before every first step. This is the start of all court movement.',
  steps: [
    {at: {M: [0, .4], C: [0, 6]}, t: 'Ready position', d: 'Knees bent, racquet up in front.'},
    {at: {M: [0, .4], C: [0, 6]}, t: 'Coach drops a hand, she hops', d: 'A small hop. Land on both feet, a little wider than the shoulders.'},
    {move: {M: [[0, .4], [3.6, .4]]}, at: {C: [0, 6]}, t: 'Coach points, she goes', d: 'Turn first, then small steps to that sideline.'},
    {move: {M: [[3.6, .4], [0, .4]]}, at: {C: [0, 6]}, shuffle: 1, t: 'Shuffle home', d: 'Back to the middle and ready again.'}],
  watch: ['The hop is low and quiet', 'She lands balanced, then moves', 'First step is small'],
  reps: '8 goes, resting when she needs it.', next: ['Point later, so she has to wait for it', 'Toss a ball instead of pointing'] },
{ id: 'little-feet', src: 'added', cat: 'Footwork', name: 'Little feet, then set',
  sum: 'Fast small steps through a ladder, then a still, closed stance. It trains the small first steps her coach asks for.',
  ladder: [[-1, 1], [-1, 4]],
  steps: [
    {at: {M: [-1, .3]}, t: 'Stand at the ladder', d: 'Use a rope ladder or draw boxes with chalk.'},
    {move: {M: [[-1, .3], [-1, 4.4]]}, t: 'Two quick feet in each box', d: 'Light steps on the balls of the feet.'},
    {move: {M: [[-1, 4.4], [-2.2, 5]]}, t: 'Two small steps to the backhand', d: 'Racquet at the back, quiet.'},
    {at: {M: [-2.2, 5]}, t: 'Right foot in, and freeze', d: 'Closed stance, chest sideways. Hold for two seconds.'}],
  watch: ['Quick feet, quiet shoulders', 'No big jump into the last step', 'She can hold the freeze'],
  reps: '6 runs.', next: ['Finish on the forehand side', 'Toss a ball after the freeze'] },
{ id: 'figure-eight', src: 'added', cat: 'Footwork', name: 'Figure-eight shuffle',
  sum: 'Side shuffles around two cones, facing the net the whole time.',
  cones: [[-.8, 2.4], [.8, 2.4]],
  steps: [
    {at: {M: [0, 1.6]}, t: 'Two cones, two big steps apart', d: 'Start between them, facing the net.'},
    {move: {M: [[0, 1.6], [.9, 1.5], [1.7, 2.4], [.9, 3.3], [0, 2.4]]}, shuffle: 1, t: 'Shuffle around the first cone', d: 'Eyes on the net, not on the cones.'},
    {move: {M: [[0, 2.4], [-.9, 1.5], [-1.7, 2.4], [-.9, 3.3], [0, 2.4]]}, shuffle: 1, t: 'Shuffle around the other cone', d: 'Stay low through the turn.'}],
  watch: ['Feet do not cross', 'Head stays level', 'Chest faces the net'],
  reps: '3 sets of 3 figure-eights.', next: ['Hold the racquet in the ready position', 'Add an easy catch in the middle'] },
{ id: 'catch-space', src: 'added', cat: 'Footwork', name: 'Catch with space',
  sum: 'No racquet. Catching the ball out to the side teaches how far away to stand.',
  steps: [
    {at: {M: [0, .5], C: [.8, 6]}, ball: [[.8, 5.8], [2.7, 1.3]], t: 'Coach tosses to the side', d: 'One easy bounce.'},
    {move: {M: [[0, .5], [1.6, .8]]}, at: {C: [.8, 6]}, t: 'Turn and small steps', d: 'Get beside the ball, not on top of it.'},
    {at: {M: [1.6, .8], C: [.8, 6]}, t: 'Catch with the arm out', d: 'Chest sideways, arm long. If the elbow is squeezed in, she is too close.'}],
  watch: ['Arm is long at the catch', 'Chest stays sideways'],
  reps: '8 catches each side.', next: ['Same feeds with the racquet'] }
];

/* What Melody reads for each drill. n = name, s = short lines, x = how many to do (up to 10), solo = she can do it alone. */
const KID = {
  'drop-brush': {n: 'Drop and brush', s: ['Make a stop sign.', 'Brush up the ball.', 'Racquet on your shoulder. Hold it!'], x: 8},
  'left-arm-ladder': {n: 'One-arm hero', s: ['Hide your right arm.', 'Brush up with your left arm.', 'Step back. Now use two hands.'], x: 5},
  'turn-run-recover': {n: 'Run and come home', s: ['Turn first.', 'Run and hit.', 'Shuffle back to the middle.'], x: 8},
  'step-back-defense': {n: 'Sky ball', s: ['Turn and step back.', 'Hit it up to the sky.', 'Come back home.'], x: 6},
  'catch-space': {n: 'Long arm catch', s: ['No racquet!', 'Run next to the ball.', 'Catch it with a long arm.'], x: 8},
  'split-go': {n: 'Hop and go', s: ['Get ready.', 'Do a little hop.', 'Go! Then come home.'], x: 8},
  'little-feet': {n: 'Little feet', s: ['Quick feet in the boxes.', 'Right foot in.', 'Freeze like a statue.'], x: 6, solo: 1},
  'figure-eight': {n: 'Draw an 8', s: ['Look at the net.', 'Shuffle around the cones.', 'Make a big 8 with your feet.'], x: 3, solo: 1}
};

/* Melody's three big rules, from her coaches' notes. */
const RULES = ['Being ready is even better than a big hit.', 'Leave room for the ball.', 'Hit. Then go back to the middle.'];

/* One side of the turn-run-hit-recover drill. s = 1 forehand, -1 backhand. */
function side(s) {
  const n = s > 0 ? 'forehand' : 'backhand', C = [0, 13];
  return [
    {at: {M: [0, .3], C}, ball: [[0, 12.8], [s * 3.4, 1.6]], t: `Coach feeds the ${n}, she turns`, d: s > 0 ? 'Racquet up, stop sign.' : 'Unit turn, racquet at the back.'},
    {move: {M: [[0, .3], [s * 2.6, .9]]}, at: {C}, t: 'Run to the ball', d: 'Small first step. Keep the racquet quiet.'},
    {at: {M: [s * 2.6, .9], C}, ball: [[s * 3.4, 1.6], [-s * 2.2, 15.2]], t: `Hit the ${n}`, d: 'Stop, then hit.'},
    {move: {M: [[s * 2.6, .9], [0, .3]]}, at: {C}, shuffle: 1, t: 'Shuffle back to the middle', d: 'Recover before the next feed.'}];
}

/* The coaches' notes in date order, newest first. */
const LOG = [
{ date: 'Tuesday, 12/22/26', parts: [
  ['Both sides', ['Sometimes the body gets too close to the ball and needs to stay back a little. Chest keeps facing sideways.']],
  ['Forehand', ['Racquet goes up first and then down on the side, to help reinforce the C shape on the side.']]]},
{ date: 'Friday, 12/18/26', parts: [
  ['Forehand', ['Grip: one-finger gap to the bottom of the racquet.']],
  ['Backhand', ['Contact the ball before moving the foot up. Keep the stance closed, then bring up the leg.']]]},
{ date: 'Thursday, 12/10/26', parts: [
  ['Forehand', ['Racquet stays on the right side of the body as much as possible. Taking it back too much encourages opening up the racquet. Staying on one side encourages a big C shape and closes the racquet face.']]]},
{ date: 'Starting notes', parts: [
  ['General', ['When turning, keep the racquet up.', 'Forehand after the turn: have a stop-sign ready position.', 'Let the hand go through first, push the ball, keep the same angle (racquet face closed).', 'Ready position is more important than hitting the ball.']],
  ['Forehand', ['Practice drill: hand-drop the ball. Melody does the stop-sign ready position facing the coach sideways, brushes up and finishes the racquet on the shoulder, held with the left hand.', 'Extend the arm more before going across to the shoulder side.']],
  ['Backhand', ['Right hand continental grip. Use the left hand to push and brush up on the ball.', 'If not seeing topspin, go forward to the left, right arm bent behind the back and left arm only, then brush up to create topspin to get over the net. Then slowly move backwards and add the right arm back.', 'Step the right foot forward to help with the body weight transfer.', 'Feet must set before contact. Focus on the arm extension.', 'Keep the head still, to keep the racquet face closed more.', 'After the unit turn, run with the racquet at the back. Don\'t move it up and down.', 'Need stability on the backhand. When more stable, the chest stays sideways more: stop, then hit the ball.', 'The first step cannot be too big. Start with small steps first.', 'Extend the left arm more.']],
  ['Drills', ['Turn, run to the ball, hit, then shuffle back to the middle to recover. Forehand or backhand only, then mix up.', 'Throw to the back, go back one step or two and hit up on the ball for defense.']]]}
];

/* Swing positions, drawn from the side with the net on the right and her chest toward the viewer.
   at = when each position happens, in seconds. k = what Melody reads.
   back/front = [shoulder, elbow, hand] of the back and front arm. r = middle of the racquet head. */
const SWINGS = {
forehand: { net: 'right', at: [0, .55, 1, 1.45, 1.72, 1.9, 2.4], contact: 4, frames: [
  {t: 'Ready', d: 'Knees bent, racquet up in front. This matters more than the hit.', k: 'Bend your knees. Racquet in front.', neck: [156,106], hip: [146,176], back: [[142,116],[158,146],[190,142]], front: [[166,116],[186,148],[200,134]], r: [226,92], feet: [[130,250],[170,250]], knees: [[142,212],[180,212]]},
  {t: 'Racquet up', k: 'Turn. Racquet up!', d: 'Turn with both hands on the racquet.', neck: [150,100], hip: [150,168], back: [[130,110],[112,138],[134,122]], front: [[170,110],[180,138],[140,104]], r: [138,50], feet: [[116,250],[184,250]], knees: [[122,208],[178,208]]},
  {t: 'Stop sign', k: 'Make a stop sign.', d: 'Racquet tall on her own side, chest sideways.', neck: [150,100], hip: [150,168], back: [[130,110],[100,132],[96,102]], front: [[170,110],[198,118],[226,110]], r: [82,44], feet: [[110,250],[190,250]], knees: [[118,208],[182,208]]},
  {t: 'Down the side', k: 'Make a big C.', d: 'The racquet draws a big C. Not too far back.', neck: [150,104], hip: [150,174], back: [[130,114],[104,146],[84,178]], front: [[170,114],[198,122],[224,118]], r: [52,214], feet: [[108,250],[194,250]], knees: [[112,210],[188,212]]},
  {t: 'Push and brush up', k: 'Brush up the ball!', d: 'Hand goes through first, face stays closed.', neck: [156,102], hip: [156,170], back: [[140,112],[166,146],[200,152]], front: [[174,112],[194,132],[178,116]], r: [252,146], ball: [264,140], feet: [[112,250],[194,250]], knees: [[126,210],[190,210]]},
  {t: 'Reach', k: 'Reach far.', d: 'Extend the arm before it goes across.', neck: [160,100], hip: [158,168], back: [[148,110],[190,120],[226,106]], front: [[174,110],[192,130],[180,112]], r: [262,62], feet: [[118,248],[194,250]], knees: [[132,210],[190,210]]},
  {t: 'On the shoulder', k: 'Racquet on your shoulder. Hold it!', d: 'Left hand holds the racquet at the finish.', neck: [160,100], hip: [160,168], back: [[150,110],[198,112],[184,86]], front: [[174,112],[200,128],[172,80]], r: [122,58], feet: [[126,246],[194,250]], knees: [[138,208],[190,210]]}]},
backhand: { net: 'left', at: [0, .5, .85, 1.35, 1.68, 1.86, 2.4], contact: 4, frames: [
  {t: 'Ready', d: 'Knees bent, racquet up in front. This matters more than the hit.', k: 'Bend your knees. Racquet in front.', neck: [156,106], hip: [146,176], back: [[142,116],[162,146],[196,138]], front: [[166,116],[184,148],[190,146]], r: [226,92], feet: [[130,250],[170,250]], knees: [[142,212],[180,212]]},
  {t: 'Unit turn', k: 'Turn your body.', d: 'Racquet goes to the back, chest sideways.', neck: [150,100], hip: [150,168], back: [[130,110],[104,138],[108,146]], front: [[170,110],[152,142],[120,150]], r: [72,104], feet: [[126,250],[174,250]], knees: [[126,208],[176,208]]},
  {t: 'Small steps', k: 'Take little steps.', d: 'Run with the racquet quiet at the back.', neck: [154,100], hip: [152,168], back: [[134,110],[106,138],[110,146]], front: [[174,110],[156,142],[122,150]], r: [74,104], feet: [[112,240],[182,250]], knees: [[136,206],[178,206]]},
  {t: 'Right foot in, stop', k: 'Right foot in. Stop!', d: 'Stance closed. Feet set before contact.', neck: [152,104], hip: [152,174], back: [[132,114],[106,150],[104,176]], front: [[172,114],[150,156],[116,180]], r: [58,208], feet: [[108,250],[204,250]], knees: [[114,210],[194,212]]},
  {t: 'Left hand brushes up', k: 'Left hand brushes up!', d: 'Head still. The foot stays down through contact.', neck: [156,102], hip: [156,172], back: [[142,112],[164,148],[196,154]], front: [[176,112],[186,142],[208,156]], r: [252,148], ball: [264,142], feet: [[110,250],[204,250]], knees: [[122,210],[196,212]]},
  {t: 'Extend the left arm', k: 'Reach far.', d: 'Reach out toward the net.', neck: [160,100], hip: [158,170], back: [[148,110],[188,120],[222,110]], front: [[176,110],[206,132],[232,114]], r: [262,66], feet: [[112,250],[204,250]], knees: [[126,210],[196,212]]},
  {t: 'Then the leg comes up', k: 'Now your back leg comes up.', d: 'Bring up the leg only after the hit.', neck: [166,100], hip: [168,168], back: [[154,110],[196,108],[186,82]], front: [[178,112],[212,118],[194,86]], r: [130,60], feet: [[176,236],[204,250]], knees: [[176,202],[196,210]]}]}
};

