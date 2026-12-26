/* Everything the playbook says lives in this file.
   Tips: a string, or {t: text, d: 'date of the lesson it came from'}.
   Drills: src 'coach' = from the coaches' notes, src 'added' = suggested, built on the coaches' cues.
   Court units are metres. x: + is Melody's forehand side. y: 0 is her baseline, 11.9 is the net. */

const NOW = {
  date: '12/22/2026',
  cues: [
    {t: 'Racquet up first, then down on the side', why: 'This builds the C shape on the forehand.', go: 'shot-forehand'},
    {t: 'Leave space to the ball', why: 'Her body sometimes gets too close. Stay back a little.', go: 'shot-footwork'},
    {t: 'Chest stays sideways', why: 'Keep the chest turned while she hits.', go: 'shot-footwork'}
  ],
  drills: ['drop-brush', 'fence-c', 'catch-space', 'turn-run-recover']
};

const FIXES = [
  {see: 'Forehand racquet face opens', say: 'Smaller takeback. Keep the racquet on the right side of the body.', go: 'drill-fence-c'},
  {see: 'Too close to the ball', say: 'Stay back a little and keep the chest sideways.', go: 'drill-catch-space'},
  {see: 'No topspin on the backhand', say: 'Move closer, left arm only, brush up. Then work back.', go: 'drill-left-arm-ladder'},
  {see: 'Backhand racquet face opens', say: 'Keep the head still.', go: 'shot-backhand'},
  {see: 'Backhand feels wobbly', say: 'Stop, then hit. Feet set before contact.', go: 'drill-stop-then-hit'},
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
  drills: ['freeze', 'drop-brush'] },
{ id: 'forehand', name: 'Forehand', swing: 'forehand',
  focus: ['Stop sign', 'Big C on the side', 'Finish on the shoulder'],
  sections: [
    {h: 'Grip', items: [{t: 'Leave a one-finger gap to the bottom of the racquet.', d: '12/18'}]},
    {h: 'Take the racquet back', items: [
      'After the turn, get to the stop-sign ready position.',
      {t: 'Racquet goes up first, then down on the side. This reinforces the C shape.', d: '12/22'},
      {t: 'Keep the racquet on the right side of the body as much as possible. That makes a big C and closes the racquet face.', d: '12/10'},
      {t: 'Taking it back too far encourages the racquet face to open.', d: '12/10'}]},
    {h: 'Hit', items: [
      'Let the hand go through first and push the ball.',
      'Keep the same angle, with the racquet face closed.',
      'Brush up on the ball.']},
    {h: 'Finish', items: [
      'Extend the arm more before it goes across to the shoulder.',
      'Finish with the racquet on the shoulder and hold it with the left hand.']}],
  drills: ['drop-brush', 'fence-c', 'turn-run-recover'] },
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
      {t: 'Keep the stance closed and contact the ball before moving the foot up. Then bring up the leg.', d: '12/18'},
      'Stay stable. As she gets more stable, the chest stays sideways longer: stop, then hit.']},
    {h: 'Contact', items: [
      'Focus on the arm extension.',
      'Keep the head still, so the racquet face stays closed.']}],
  drills: ['left-arm-ladder', 'stop-then-hit', 'turn-run-recover'] },
{ id: 'footwork', name: 'Footwork and space',
  focus: ['Small steps first', 'Leave space', 'Recover to the middle'],
  sections: [
    {h: 'Space', items: [
      {t: 'Sometimes the body gets too close to the ball. Stay back a little.', d: '12/22'},
      {t: 'The chest keeps facing sideways.', d: '12/22'}]},
    {h: 'Moving to the ball', items: [
      'Turn first, then run.',
      'Start with small steps, not one big one.',
      'Stop, then hit.']},
    {h: 'After the hit', items: ['Shuffle back to the middle to recover.']},
    {h: 'Deep balls', items: ['Go back one or two steps and hit up on the ball for defense.']}],
  drills: ['turn-run-recover', 'step-back-defense', 'catch-space'] }
];

const DRILLS = [
{ id: 'drop-brush', src: 'coach', shot: 'Forehand', name: 'Drop, brush, shoulder',
  sum: 'A hand-dropped ball so she can work on the whole forehand shape without running.',
  steps: [
    {at: {M: [0, 1], C: [1.7, 2]}, t: 'Stop sign, sideways to the coach', d: 'Melody turns and holds the stop-sign ready position.'},
    {at: {M: [0, 1], C: [1.7, 2]}, ball: [[1.5, 2], [.8, 1.6]], drop: 1, t: 'Coach drops the ball', d: 'Drop it by hand to her forehand side, an arm and a racquet away.'},
    {at: {M: [0, 1], C: [1.7, 2]}, ball: [[.8, 1.6], [-1.5, 15]], t: 'Brush up', d: 'Swing up the back of the ball.'},
    {at: {M: [0, 1], C: [1.7, 2]}, t: 'Racquet on the shoulder', d: 'Finish on the shoulder and hold it there with the left hand.'}],
  watch: ['Racquet up before the ball drops', 'Arm extends before it crosses to the shoulder', 'Left hand holds the finish'],
  reps: '3 sets of 8. Count only the ones with a held finish.',
  next: ['Coach checks the stop sign, then drops', 'Drop a little farther away, so she takes one small step'] },
{ id: 'left-arm-ladder', src: 'coach', shot: 'Backhand', name: 'Left-arm topspin ladder',
  sum: 'Use this when the backhand has no topspin. Start close with the left arm only, then move back and add the right arm.',
  steps: [
    {at: {M: [-1.5, 8.6], C: [-1, 13.4]}, t: 'Start close, on the left side', d: 'Right arm bends behind her back. Left arm only holds the racquet.'},
    {at: {M: [-1.5, 8.6], C: [-1, 13.4]}, ball: [[-1.9, 9], [-1, 15.2]], t: 'Left arm brushes up', d: 'Make enough topspin to lift the ball over the net.'},
    {move: {M: [[-1.5, 8.6], [-1.5, 5]]}, at: {C: [-1, 13.4]}, t: 'Move back slowly', d: 'Go back only while the ball still spins and clears the net.'},
    {move: {M: [[-1.5, 5], [-1.5, .4]]}, at: {C: [-1, 13.4]}, t: 'Add the right arm back', d: 'Same brush with two hands. The left arm still does the work.'}],
  watch: ['Ball goes up and then dips', 'Left arm extends', 'Head stays still'],
  reps: '5 good ones at each spot before moving back. If the spin goes, move forward again.',
  next: ['Two-handed from the baseline with a gentle feed', 'Add the right-foot step'] },
{ id: 'turn-run-recover', src: 'coach', shot: 'Both sides', name: 'Turn, run, hit, shuffle back',
  sum: 'Turn, run to the ball, hit, then shuffle back to the middle. One side only at first, then mix them.',
  variants: [
    {n: 'Forehand only', steps: side(1)},
    {n: 'Backhand only', steps: side(-1)},
    {n: 'Mix up', steps: [...side(1), ...side(-1)]}],
  watch: ['The turn comes before the first step', 'First step is small', 'Racquet stays quiet on the run', 'Back to the middle every time'],
  reps: '6 balls each side, rest, then 8 mixed.',
  next: ['Coach hides which side is next', 'Feed a little wider'] },
{ id: 'step-back-defense', src: 'coach', shot: 'Defense', name: 'Step back and hit up',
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
{ id: 'freeze', src: 'added', shot: 'Ready', name: 'Turn and freeze',
  sum: 'No ball at first. Reward the ready position by itself, since it matters more than the hit.',
  steps: [
    {at: {M: [0, .6], C: [0, 6]}, t: 'Ready', d: 'Melody faces the coach, both hands on the racquet.'},
    {at: {M: [0, .6], C: [0, 6]}, t: 'Coach points left or right', d: 'She turns at once with the racquet up.'},
    {at: {M: [0, .6], C: [0, 6]}, t: 'Freeze for three', d: 'Forehand: stop sign. Backhand: racquet at the back.'}],
  watch: ['Racquet stays up on the turn', 'Chest is sideways'],
  reps: '10 turns as a warm-up.', next: ['Let her be the coach and check yours', 'Toss a ball after the freeze'] },
{ id: 'fence-c', src: 'added', shot: 'Forehand', name: 'Fence check',
  sum: 'The back fence tells her when the takeback is too long, so the C stays on her side.',
  steps: [
    {at: {M: [0, -1.4]}, fence: 1, t: 'Stand just in front of the fence', d: 'Turn sideways, with about one racquet length behind her.'},
    {at: {M: [0, -1.4]}, fence: 1, t: 'Up, then down on the side', d: 'Make the C slowly without touching the fence.'},
    {at: {M: [0, -1.4], C: [1.7, -.3]}, fence: 1, ball: [[.9, -.8], [-1, 15.2]], t: 'Now with a dropped ball', d: 'Same C, then brush up and finish on the shoulder.'}],
  watch: ['No racquet on the fence', 'Racquet stays on the right side of the body', 'Face stays closed'],
  reps: '8 slow swings, then 8 dropped balls.', next: ['Step away from the fence and keep the same C'] },
{ id: 'stop-then-hit', src: 'added', shot: 'Backhand', name: 'Stop, then hit',
  sum: 'She must be still before the ball is tossed, so the feet are always set.',
  steps: [
    {move: {M: [[0, .5], [-2, 1]]}, at: {C: [-2, 5]}, t: 'Turn and take small steps', d: 'Racquet at the back, quiet.'},
    {at: {M: [-2, 1], C: [-2, 5]}, t: 'Right foot in, and stop', d: 'Closed stance, chest sideways. The coach waits for a full stop.'},
    {at: {M: [-2, 1], C: [-2, 5]}, ball: [[-2, 4.8], [-2.6, 1.6]], t: 'Coach tosses', d: 'An easy underhand toss.'},
    {at: {M: [-2, 1], C: [-2, 5]}, ball: [[-2.6, 1.6], [1, 15.2]], t: 'Hit, then bring up the leg', d: 'Contact first. The leg comes up after.'}],
  watch: ['Feet do not move at contact', 'Head stays still', 'Leg comes up after the hit'],
  reps: '3 sets of 6.', next: ['Toss a little sooner each set'] },
{ id: 'catch-space', src: 'added', shot: 'Footwork', name: 'Catch with space',
  sum: 'No racquet. Catching the ball out to the side teaches how far away to stand.',
  steps: [
    {at: {M: [0, .5], C: [.8, 6]}, ball: [[.8, 5.8], [2.7, 1.3]], t: 'Coach tosses to the side', d: 'One easy bounce.'},
    {move: {M: [[0, .5], [1.6, .8]]}, at: {C: [.8, 6]}, t: 'Turn and small steps', d: 'Get beside the ball, not on top of it.'},
    {at: {M: [1.6, .8], C: [.8, 6]}, t: 'Catch with the arm out', d: 'Chest sideways, arm long. If the elbow is squeezed in, she is too close.'}],
  watch: ['Arm is long at the catch', 'Chest stays sideways'],
  reps: '8 catches each side.', next: ['Same feeds with the racquet'] }
];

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
{ date: 'Tuesday, 12/22/2026', parts: [
  ['Both sides', ['Sometimes the body gets too close to the ball and needs to stay back a little. Chest keeps facing sideways.']],
  ['Forehand', ['Racquet goes up first and then down on the side, to help reinforce the C shape on the side.']]]},
{ date: 'Friday, 12/18/2026', parts: [
  ['Forehand', ['Grip: one-finger gap to the bottom of the racquet.']],
  ['Backhand', ['Contact the ball before moving the foot up. Keep the stance closed, then bring up the leg.']]]},
{ date: 'Thursday, 12/10/2026', parts: [
  ['Forehand', ['Racquet stays on the right side of the body as much as possible. Taking it back too much encourages opening up the racquet. Staying on one side encourages a big C shape and closes the racquet face.']]]},
{ date: 'Starting notes', parts: [
  ['General', ['When turning, keep the racquet up.', 'Forehand after the turn: have a stop-sign ready position.', 'Let the hand go through first, push the ball, keep the same angle (racquet face closed).', 'Ready position is more important than hitting the ball.']],
  ['Forehand', ['Practice drill: hand-drop the ball. Melody does the stop-sign ready position facing the coach sideways, brushes up and finishes the racquet on the shoulder, held with the left hand.', 'Extend the arm more before going across to the shoulder side.']],
  ['Backhand', ['Right hand continental grip. Use the left hand to push and brush up on the ball.', 'If not seeing topspin, go forward to the left, right arm bent behind the back and left arm only, then brush up to create topspin to get over the net. Then slowly move backwards and add the right arm back.', 'Step the right foot forward to help with the body weight transfer.', 'Feet must set before contact. Focus on the arm extension.', 'Keep the head still, to keep the racquet face closed more.', 'After the unit turn, run with the racquet at the back. Don\'t move it up and down.', 'Need stability on the backhand. When more stable, the chest stays sideways more: stop, then hit the ball.', 'The first step cannot be too big. Start with small steps first.', 'Extend the left arm more.']],
  ['Drills', ['Turn, run to the ball, hit, then shuffle back to the middle to recover. Forehand or backhand only, then mix up.', 'Throw to the back, go back one step or two and hit up on the ball for defense.']]]}
];

/* Swing positions, drawn from the side with the net on the right and her chest toward the viewer.
   back/front = [shoulder, elbow, hand] of the back and front arm. r = middle of the racquet head. */
const SWINGS = {
forehand: { net: 'right', frames: [
  {t: 'Racquet up', d: 'Turn with both hands on the racquet.', neck: [150,100], hip: [150,168], back: [[130,110],[112,138],[134,122]], front: [[170,110],[180,138],[142,104]], r: [126,52], feet: [[116,250],[184,250]], knees: [[122,208],[178,208]]},
  {t: 'Stop sign', d: 'Racquet tall on her own side, chest sideways.', neck: [150,100], hip: [150,168], back: [[130,110],[100,132],[90,100]], front: [[170,110],[198,118],[226,110]], r: [84,40], feet: [[110,250],[190,250]], knees: [[118,208],[182,208]]},
  {t: 'Down the side', d: 'The racquet draws a big C. Not too far back.', neck: [150,104], hip: [150,174], back: [[130,114],[106,146],[92,178]], front: [[170,114],[198,122],[224,118]], r: [58,216], feet: [[108,250],[194,250]], knees: [[112,210],[188,212]]},
  {t: 'Push and brush up', d: 'Hand goes through first, face stays closed.', neck: [156,102], hip: [156,170], back: [[140,112],[166,146],[200,152]], front: [[174,112],[194,132],[178,116]], r: [252,146], ball: [264,140], feet: [[112,250],[194,250]], knees: [[126,210],[190,210]]},
  {t: 'Reach', d: 'Extend the arm before it goes across.', neck: [160,100], hip: [158,168], back: [[148,110],[190,120],[226,106]], front: [[174,110],[192,130],[180,112]], r: [262,62], feet: [[118,248],[194,250]], knees: [[132,210],[190,210]]},
  {t: 'On the shoulder', d: 'Left hand holds the racquet at the finish.', neck: [160,100], hip: [160,168], back: [[150,110],[198,112],[184,86]], front: [[174,112],[200,128],[172,80]], r: [122,58], feet: [[126,246],[194,250]], knees: [[138,208],[190,210]]}]},
backhand: { net: 'left', frames: [
  {t: 'Unit turn', d: 'Racquet goes to the back, chest sideways.', neck: [150,100], hip: [150,168], back: [[130,110],[104,138],[108,146]], front: [[170,110],[152,142],[120,150]], r: [72,104], feet: [[126,250],[174,250]], knees: [[126,208],[176,208]]},
  {t: 'Small steps', d: 'Run with the racquet quiet at the back.', neck: [154,100], hip: [152,168], back: [[134,110],[106,138],[110,146]], front: [[174,110],[156,142],[122,150]], r: [74,104], feet: [[112,240],[182,250]], knees: [[136,206],[178,206]]},
  {t: 'Right foot in, stop', d: 'Stance closed. Feet set before contact.', neck: [152,104], hip: [152,174], back: [[132,114],[106,150],[104,176]], front: [[172,114],[150,156],[116,180]], r: [58,208], feet: [[108,250],[204,250]], knees: [[114,210],[194,212]]},
  {t: 'Left hand brushes up', d: 'Head still. The foot stays down through contact.', neck: [156,102], hip: [156,172], back: [[142,112],[164,148],[196,154]], front: [[176,112],[186,142],[208,156]], r: [252,148], ball: [264,142], feet: [[110,250],[204,250]], knees: [[122,210],[196,212]]},
  {t: 'Extend the left arm', d: 'Reach out toward the net.', neck: [160,100], hip: [158,170], back: [[148,110],[188,120],[222,110]], front: [[176,110],[206,132],[232,114]], r: [262,66], feet: [[112,250],[204,250]], knees: [[126,210],[196,212]]},
  {t: 'Then the leg comes up', d: 'Bring up the leg only after the hit.', neck: [166,100], hip: [168,168], back: [[154,110],[196,108],[186,82]], front: [[178,112],[212,118],[194,86]], r: [130,60], feet: [[176,236],[204,250]], knees: [[176,202],[196,210]]}]}
};
