/* Everything the playbook says lives in this file.
   Tips: a string, or {t: text, d: 'date of the lesson it came from'}.
   Drills: src 'coach' = from the coaches' notes, src 'added' = suggested, built on the coaches' cues.
   cat: which filter the drill appears under. KID holds the words Melody sees for the same drill.
   Court units are metres. x: + is Melody's forehand side. y: 0 is her baseline, 11.9 is the net. */

const NOW = {
  date: '12/22/2026',
  cues: [
    {t: 'Racquet up first, then down on the side', why: 'This builds the C shape on the forehand.', go: 'shot-forehand'},
    {t: 'Leave space to the ball', why: 'Her body sometimes gets too close. Stay back a little.', go: 'shot-footwork'},
    {t: 'Chest stays sideways', why: 'Keep the chest turned while she hits.', go: 'shot-footwork'}
  ],
  /* Practice for this week: drill and minutes. Melody sees the same list as her practice for today. */
  plan: [['split-go', 5], ['fence-c', 5], ['drop-brush', 8], ['catch-space', 5], ['turn-run-recover', 10], ['mini-rally', 7]]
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
  drills: ['freeze', 'split-go', 'copy-cat', 'drop-brush'] },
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
  drills: ['drop-brush', 'fence-c', 'fence-brush', 'cross-target', 'turn-run-recover', 'rope-rally'] },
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
  drills: ['left-arm-ladder', 'stop-then-hit', 'two-hand-throw', 'backhand-home', 'little-feet', 'turn-run-recover'] },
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
  drills: ['turn-run-recover', 'step-back-defense', 'catch-space', 'split-go', 'little-feet', 'figure-eight', 'ball-drops', 'star-run', 'traffic-light'] }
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
{ id: 'freeze', src: 'added', cat: 'Footwork', name: 'Turn and freeze',
  sum: 'No ball at first. Reward the ready position by itself, since it matters more than the hit.',
  steps: [
    {at: {M: [0, .6], C: [0, 6]}, t: 'Ready', d: 'Melody faces the coach, both hands on the racquet.'},
    {at: {M: [0, .6], C: [0, 6]}, t: 'Coach points left or right', d: 'She turns at once with the racquet up.'},
    {at: {M: [0, .6], C: [0, 6]}, t: 'Freeze for three', d: 'Forehand: stop sign. Backhand: racquet at the back.'}],
  watch: ['Racquet stays up on the turn', 'Chest is sideways'],
  reps: '10 turns as a warm-up.', next: ['Let her be the coach and check yours', 'Toss a ball after the freeze'] },
{ id: 'fence-c', src: 'added', cat: 'Forehand', name: 'Fence check',
  sum: 'The back fence tells her when the takeback is too long, so the C stays on her side.',
  steps: [
    {at: {M: [0, -1.4]}, fence: 1, t: 'Stand just in front of the fence', d: 'Turn sideways, with about one racquet length behind her.'},
    {at: {M: [0, -1.4]}, fence: 1, t: 'Up, then down on the side', d: 'Make the C slowly without touching the fence.'},
    {at: {M: [0, -1.4], C: [1.7, -.3]}, fence: 1, ball: [[.9, -.8], [-1, 15.2]], t: 'Now with a dropped ball', d: 'Same C, then brush up and finish on the shoulder.'}],
  watch: ['No racquet on the fence', 'Racquet stays on the right side of the body', 'Face stays closed'],
  reps: '8 slow swings, then 8 dropped balls.', next: ['Step away from the fence and keep the same C'] },
{ id: 'stop-then-hit', src: 'added', cat: 'Backhand', name: 'Stop, then hit',
  sum: 'She must be still before the ball is tossed, so the feet are always set.',
  steps: [
    {move: {M: [[0, .5], [-2, 1]]}, at: {C: [-2, 5]}, t: 'Turn and take small steps', d: 'Racquet at the back, quiet.'},
    {at: {M: [-2, 1], C: [-2, 5]}, t: 'Right foot in, and stop', d: 'Closed stance, chest sideways. The coach waits for a full stop.'},
    {at: {M: [-2, 1], C: [-2, 5]}, ball: [[-2, 4.8], [-2.6, 1.6]], t: 'Coach tosses', d: 'An easy underhand toss.'},
    {at: {M: [-2, 1], C: [-2, 5]}, ball: [[-2.6, 1.6], [1, 15.2]], t: 'Hit, then bring up the leg', d: 'Contact first. The leg comes up after.'}],
  watch: ['Feet do not move at contact', 'Head stays still', 'Leg comes up after the hit'],
  reps: '3 sets of 6.', next: ['Toss a little sooner each set'] },
{ id: 'catch-space', src: 'added', cat: 'Footwork', name: 'Catch with space',
  sum: 'No racquet. Catching the ball out to the side teaches how far away to stand.',
  steps: [
    {at: {M: [0, .5], C: [.8, 6]}, ball: [[.8, 5.8], [2.7, 1.3]], t: 'Coach tosses to the side', d: 'One easy bounce.'},
    {move: {M: [[0, .5], [1.6, .8]]}, at: {C: [.8, 6]}, t: 'Turn and small steps', d: 'Get beside the ball, not on top of it.'},
    {at: {M: [1.6, .8], C: [.8, 6]}, t: 'Catch with the arm out', d: 'Chest sideways, arm long. If the elbow is squeezed in, she is too close.'}],
  watch: ['Arm is long at the catch', 'Chest stays sideways'],
  reps: '8 catches each side.', next: ['Same feeds with the racquet'] },

/* ---------- Footwork ---------- */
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
{ id: 'ball-drops', src: 'added', cat: 'Footwork', name: 'Which ball?',
  sum: 'A reaction game. The coach holds out two balls and drops one. She gets it after one bounce.',
  steps: [
    {at: {M: [0, 2], C: [0, 3.6]}, t: 'Coach holds a ball in each hand', d: 'Arms wide at shoulder height. She waits ready, about one big step back.'},
    {move: {M: [[0, 2], [.7, 2.7]]}, at: {C: [0, 3.6]}, ball: [[.8, 3.6], [.9, 3]], drop: 1, t: 'One ball drops, she goes', d: 'Catch it after one bounce.'},
    {move: {M: [[.7, 2.7], [0, 2]]}, at: {C: [0, 3.6]}, shuffle: 1, t: 'Back to ready', d: 'Next ball only when she is set.'}],
  watch: ['Knees stay bent while she waits', 'She moves her feet instead of reaching'],
  reps: '10 drops, resting halfway.', next: ['Start a step farther away', 'Drop it from lower'] },
{ id: 'star-run', src: 'added', cat: 'Footwork', name: 'Five-ball star run',
  sum: 'Run out, pick up one ball, bring it home. A short version of the spider run.',
  balls: [[4, .2], [4, 5.4], [0, 5.4], [-4, 5.4], [-4, .2]],
  steps: [
    {at: {M: [0, .4]}, t: 'Five balls, one home', d: 'Put a ball at each spot. Home is the middle of the baseline.'},
    {move: {M: [[0, .4], [4, .2], [0, .4]]}, t: 'Corner and home', d: 'Bend the knees to pick it up. Set it down at home, do not throw it.'},
    {move: {M: [[0, .4], [4, 5.4], [0, .4]]}, t: 'Service line and home', d: 'Low when she turns.'},
    {move: {M: [[0, .4], [0, 5.4], [0, .4]]}, t: 'Middle and home', d: 'Then the last two on the other side.'}],
  watch: ['She slows down with small steps before each ball', 'Knees bend, not only the back'],
  reps: '2 or 3 runs with a full rest between them.', next: ['Time it and try to beat her own time'] },
{ id: 'traffic-light', src: 'added', cat: 'Footwork', name: 'Traffic light',
  sum: 'Run on green, tiptoe on yellow, freeze on red. It teaches her to stop under control.',
  steps: [
    {at: {M: [0, .2], C: [2.6, 6]}, t: 'Start on the baseline', d: 'Racquet in the ready position.'},
    {move: {M: [[0, .2], [0, 4]]}, at: {C: [2.6, 6]}, t: 'Green: go', d: 'Run toward the net.'},
    {move: {M: [[0, 4], [0, 6]]}, at: {C: [2.6, 6]}, shuffle: 1, t: 'Yellow: little steps', d: 'Slow down with tiny steps.'},
    {at: {M: [0, 6], C: [2.6, 6]}, t: 'Red: freeze', d: 'Balanced, knees bent, racquet up.'}],
  watch: ['Little steps before the stop', 'No wobble on red'],
  reps: '4 trips to the net.', next: ['On red, call forehand or backhand so she freezes in that turn', 'Go sideways instead of forward'] },
{ id: 'copy-cat', src: 'added', cat: 'Footwork', name: 'Copy cat',
  sum: 'She mirrors everything you do, with no ball. Good for the ready position and the turn.',
  steps: [
    {at: {M: [0, 2], C: [0, 5]}, t: 'Face each other', d: 'Both in the ready position.'},
    {move: {M: [[0, 2], [2, 2]], C: [[0, 5], [2, 5]]}, shuffle: 1, t: 'You shuffle, she shuffles', d: 'She stays right across from you.'},
    {at: {M: [2, 2], C: [2, 5]}, t: 'You turn, she turns', d: 'Racquet up, stop sign or backhand turn.'},
    {move: {M: [[2, 2], [0, 2]], C: [[2, 5], [0, 5]]}, shuffle: 1, t: 'Swap leaders', d: 'Now you copy her.'}],
  watch: ['Racquet up on every turn', 'She stays low'],
  reps: '4 rounds of 30 seconds.', next: ['Add a slow full swing after the turn'] },

/* ---------- Forehand ---------- */
{ id: 'fence-brush', src: 'added', cat: 'Forehand', name: 'Brush up the fence',
  sum: 'Pin a ball against the fence with the strings and roll it up. She feels the brush without needing timing.',
  steps: [
    {at: {M: [0, -1.5]}, fence: 1, t: 'Pin the ball on the fence', d: 'Use the strings, at waist height, with the arm out in front.'},
    {at: {M: [0, -1.5]}, fence: 1, t: 'Roll it straight up', d: 'Swing up slowly. The ball should spin up the fence.'},
    {at: {M: [0, -1.5]}, fence: 1, t: 'Finish on the shoulder', d: 'Left hand catches the racquet.'}],
  watch: ['Racquet face stays closed', 'Racquet goes up, not sideways'],
  reps: '10 slow brushes.', next: ['Turn around and brush a dropped ball', 'Try the backhand with the left hand leading'] },
{ id: 'cross-target', src: 'added', cat: 'Forehand', name: 'Crosscourt target',
  sum: 'Easy feeds to the forehand and a big target crosscourt. She keeps the full shape while aiming.',
  target: [-2.4, 14.2],
  steps: [
    {at: {M: [1.4, .8], C: [.4, 9]}, ball: [[.5, 8.8], [2.3, 1.7]], t: 'Coach tosses to the forehand', d: 'Easy, one bounce, a little away from her.'},
    {at: {M: [1.4, .8], C: [.4, 9]}, ball: [[2.3, 1.7], [-2.4, 14.2]], t: 'Big C, then crosscourt', d: 'High over the net and toward the target.'},
    {move: {M: [[1.4, .8], [0, .4]]}, at: {C: [.4, 9]}, shuffle: 1, t: 'Hold the finish, then shuffle', d: 'Racquet on the shoulder first, then recover.'}],
  watch: ['Good shape counts more than hitting the target', 'She leaves space to the ball'],
  reps: '3 sets of 6.', next: ['Smaller target', 'Start from the middle and move to the ball'] },

/* ---------- Backhand ---------- */
{ id: 'two-hand-throw', src: 'added', cat: 'Backhand', name: 'Two-hand side throw',
  sum: 'Throw a soft, light playground ball like a backhand. It trains the right-foot step and the long arms.',
  steps: [
    {at: {M: [-1, 2], C: [-1, 6.5]}, t: 'Sideways, ball by the back hip', d: 'Both hands on the ball, chest sideways.'},
    {at: {M: [-1, 2], C: [-1, 6.5]}, t: 'Step the right foot in', d: 'Feet set before the throw.'},
    {at: {M: [-1, 2], C: [-1, 6.5]}, ball: [[-1, 2.4], [-1, 6]], t: 'Throw with long arms', d: 'Arms reach out to the coach. The back leg comes up after.'}],
  watch: ['Step first, then throw', 'Head stays still', 'Both arms reach'],
  reps: '2 sets of 8.', next: ['Throw a little higher', 'Same step with the racquet and a tossed ball'] },
{ id: 'backhand-home', src: 'added', cat: 'Backhand', name: 'Toss, hit, home',
  sum: 'One easy backhand from a set, closed stance, then straight back to her home spot.',
  target: [2.4, 14.2],
  steps: [
    {move: {M: [[0, .4], [-1.8, .9]]}, at: {C: [-.4, 9]}, t: 'Turn and small steps', d: 'From home to the backhand side.'},
    {at: {M: [-1.8, .9], C: [-.4, 9]}, ball: [[-.5, 8.8], [-2.6, 1.7]], t: 'Right foot in as the ball comes', d: 'Feet set. Head still.'},
    {at: {M: [-1.8, .9], C: [-.4, 9]}, ball: [[-2.6, 1.7], [2.4, 14.2]], t: 'Brush up, crosscourt', d: 'The left hand does the work. Bring up the leg after.'},
    {move: {M: [[-1.8, .9], [0, .4]]}, at: {C: [-.4, 9]}, shuffle: 1, t: 'Shuffle home', d: 'Ready for the next one.'}],
  watch: ['Feet are set before contact', 'The ball spins', 'Left arm reaches'],
  reps: '3 sets of 6.', next: ['Toss a little wider', 'Mix in a forehand'] },

/* ---------- Rally ---------- */
{ id: 'mini-rally', src: 'added', cat: 'Rally', name: 'Service-box rally',
  sum: 'Rally together inside the service boxes and count the shots. Small court, full swing shape, soft hands.',
  steps: [
    {at: {M: [0, 5.2], C: [0, 14.6]}, ball: [[0, 14.4], [.7, 6]], t: 'Both start at the service line', d: 'One of you drops and hits.'},
    {at: {M: [0, 5.2], C: [0, 14.6]}, ball: [[.7, 6], [0, 14.2]], t: 'Rally softly', d: 'Count out loud together.'},
    {at: {M: [0, 5.2], C: [0, 14.6]}, t: 'Beat the record', d: 'You are a team. When it ends, start again from one.'}],
  watch: ['Ready position between shots', 'She still brushes up, only slower'],
  reps: '5 minutes. Write down the best count.', next: ['Forehands only, then backhands only', 'Aim over a higher net'] },
{ id: 'move-back-rally', src: 'added', cat: 'Rally', name: 'Move-back rally',
  sum: 'Start close. After every 4 shots in a row you both take a step back.',
  steps: [
    {at: {M: [0, 7], C: [0, 14.4]}, ball: [[0, 14.2], [.6, 7.6]], t: 'Start inside the service box', d: 'Rally 4 in a row.'},
    {move: {M: [[0, 7], [0, 4.2]]}, at: {C: [0, 15.2]}, t: 'Step back', d: 'Four more in a row, then back again.'},
    {move: {M: [[0, 4.2], [0, .6]]}, at: {C: [0, 15.2]}, t: 'Work back to the baseline', d: 'Longer swing and more height as the court gets longer.'}],
  watch: ['The ball goes higher as she moves back', 'She does not start to slap at the ball'],
  reps: '3 tries at reaching the baseline.', next: ['One miss means one step forward'] },
{ id: 'rope-rally', src: 'added', cat: 'Rally', name: 'Over the rope',
  sum: 'Tie a string above the net, about as high as a racquet. She hits over it with topspin.',
  rope: 1,
  steps: [
    {at: {M: [0, 1], C: [.5, 9]}, ball: [[.6, 8.8], [.9, 1.9]], t: 'Coach feeds an easy ball', d: 'Stand to the side, out of the way of the hit.'},
    {at: {M: [0, 1], C: [.5, 9]}, ball: [[.9, 1.9], [-1.4, 14.6]], t: 'Brush up and over the string', d: 'High over, then it dips in.'},
    {at: {M: [0, 1], C: [.5, 9]}, t: 'One point over the string and in', d: 'No points under the string, even if it lands in.'}],
  watch: ['Height comes from the brush, not from an open racquet face'],
  reps: 'First to 10 points.', next: ['Backhand only', 'Rally over the string'] },

/* ---------- Serve and net ---------- */
{ id: 'throw-serve', src: 'added', cat: 'Serve and net', name: 'Throw like a serve',
  sum: 'An overhand throw over the net. It builds the serve motion before the racquet is added.',
  steps: [
    {at: {M: [.6, 5.2], C: [3.4, 7]}, t: 'Sideways at the service line', d: 'Left foot in front, ball in the right hand.'},
    {at: {M: [.6, 5.2], C: [3.4, 7]}, t: 'Point up with the left hand', d: 'Right elbow up, like a serve.'},
    {at: {M: [.6, 5.2], C: [3.4, 7]}, ball: [[.8, 5.5], [-2, 14.6]], t: 'Throw up and over', d: 'High over the net into the far box.'}],
  watch: ['She starts sideways', 'She throws up, not down'],
  reps: '10 throws. Stop if her arm is tired.', next: ['Step back toward the baseline', 'Same motion with a racquet and no ball'] },
{ id: 'close-serve', src: 'added', cat: 'Serve and net', name: 'Close-up serve',
  sum: 'Serve from the service line so she can swing up easily. Distance comes later.',
  target: [-2, 14.4],
  steps: [
    {at: {M: [.6, 5.2], C: [3.4, 7]}, t: 'Sideways, racquet up', d: 'Start with the racquet already up by her head.'},
    {at: {M: [.6, 5.2], C: [3.4, 7]}, t: 'Toss a little in front', d: 'Straight arm. Catch it if the toss is not good.'},
    {at: {M: [.6, 5.2], C: [3.4, 7]}, ball: [[.8, 5.5], [-2, 14.4]], t: 'Reach up and hit', d: 'Hit up and over into the diagonal box.'}],
  watch: ['Contact is high, with a long arm', 'She finishes balanced'],
  reps: '10 serves.', next: ['Two steps back after 5 in a row', 'Full motion from the start'] },
{ id: 'catch-volley', src: 'added', cat: 'Serve and net', name: 'Catch, then volley',
  sum: 'Catch easy tosses out in front first, then block them with the racquet. No swing.',
  steps: [
    {at: {M: [0, 9.6], C: [0, 14.4]}, t: 'Ready near the net', d: 'Hands in front, a big step back from the net.'},
    {at: {M: [0, 9.6], C: [0, 14.4]}, ball: [[0, 14.2], [.6, 10.3]], t: 'Catch it in front', d: 'One hand, before it bounces. Step toward the ball.'},
    {at: {M: [0, 9.6], C: [0, 14.4]}, ball: [[.6, 10.3], [0, 14.2]], t: 'Now with the racquet', d: 'Same spot. Block the ball softly back to the coach.'}],
  watch: ['Contact in front of the body', 'Racquet does not go back behind her'],
  reps: '6 catches and 6 volleys each side.', next: ['Mix forehand and backhand volleys', 'Split step before each toss'] }
];

/* What Melody reads for each drill. n = name, s = short lines, x = how many to do (up to 10), solo = she can do it alone. */
const KID = {
  'drop-brush': {n: 'Drop and brush', s: ['Make a stop sign.', 'Brush up the ball.', 'Racquet on your shoulder. Hold it!'], x: 8},
  'left-arm-ladder': {n: 'One-arm hero', s: ['Hide your right arm.', 'Brush up with your left arm.', 'Step back. Now use two hands.'], x: 5},
  'turn-run-recover': {n: 'Run and come home', s: ['Turn first.', 'Run and hit.', 'Shuffle back to the middle.'], x: 8},
  'step-back-defense': {n: 'Sky ball', s: ['Turn and step back.', 'Hit it up to the sky.', 'Come back home.'], x: 6},
  'freeze': {n: 'Turn and freeze', s: ['Look at the pointing hand.', 'Turn. Racquet up!', 'Freeze! Count to 3.'], x: 10},
  'fence-c': {n: 'Do not touch the fence', s: ['Stand by the fence.', 'Make a big C.', 'Can you miss the fence?'], x: 8, solo: 1},
  'stop-then-hit': {n: 'Stop, then hit', s: ['Take little steps.', 'Right foot in. Stop!', 'Now hit.'], x: 6},
  'catch-space': {n: 'Long arm catch', s: ['No racquet!', 'Run next to the ball.', 'Catch it with a long arm.'], x: 8},
  'split-go': {n: 'Hop and go', s: ['Get ready.', 'Do a little hop.', 'Go! Then come home.'], x: 8},
  'little-feet': {n: 'Little feet', s: ['Quick feet in the boxes.', 'Right foot in.', 'Freeze like a statue.'], x: 6, solo: 1},
  'figure-eight': {n: 'Draw an 8', s: ['Look at the net.', 'Shuffle around the cones.', 'Make a big 8 with your feet.'], x: 3, solo: 1},
  'ball-drops': {n: 'Which ball?', s: ['Watch both hands.', 'One ball will drop.', 'Catch it after one bounce!'], x: 10},
  'star-run': {n: 'Star run', s: ['Run to a ball.', 'Bend your knees. Pick it up.', 'Bring it home. Get them all!'], x: 2, solo: 1},
  'traffic-light': {n: 'Traffic light', s: ['Green means run.', 'Yellow means tiny steps.', 'Red means freeze!'], x: 4},
  'copy-cat': {n: 'Copy cat', s: ['Look at your coach.', 'Do the same thing.', 'Then you be the boss!'], x: 4},
  'fence-brush': {n: 'Roll it up', s: ['Press the ball on the fence.', 'Roll it up with your racquet.', 'Racquet on your shoulder.'], x: 10, solo: 1},
  'cross-target': {n: 'Hit the target', s: ['Make a big C.', 'Hit it across the court.', 'Racquet on your shoulder. Hold it!'], x: 6},
  'two-hand-throw': {n: 'Big ball throw', s: ['Turn sideways.', 'Right foot in.', 'Throw with long arms.'], x: 8},
  'backhand-home': {n: 'Hit and go home', s: ['Little steps. Right foot in.', 'Brush up with your left hand.', 'Shuffle home.'], x: 6},
  'mini-rally': {n: 'How many in a row?', s: ['Stand close to the net.', 'Hit it softly, back and forth.', 'Count! Can you beat your best?'], x: 5},
  'move-back-rally': {n: 'Step back rally', s: ['Start close. Hit 4 in a row.', 'Take a step back.', 'Can you get to the back line?'], x: 3},
  'rope-rally': {n: 'Over the string', s: ['See the string?', 'Brush up. Hit over it.', 'Get 10 points!'], x: 10},
  'throw-serve': {n: 'Rocket throw', s: ['Turn sideways.', 'Point to the sky.', 'Throw it up and over!'], x: 10},
  'close-serve': {n: 'Reach up serve', s: ['Turn sideways. Racquet up.', 'Toss the ball up.', 'Reach high and hit!'], x: 10},
  'catch-volley': {n: 'Catch and block', s: ['Hands in front.', 'Catch the ball.', 'Now block it with your racquet.'], x: 6}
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
