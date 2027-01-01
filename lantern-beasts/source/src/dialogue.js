// Everything anybody says. Each clip is recorded in src/audio/voice/<who>_<key>.mp3 by tools/voices.py.
// vs_<rival>: said to that rival before the fight. mirror: said to yourself. hit: mid-beating. low: nearly dead.
// form1, form2: changing shape. beam: letting go of the big one. dazed: beaten and waiting. fin: starting the finisher.
// g_*: grunts, recorded from the same throats and never captioned.
// end: over the remains. win: a win without a finisher.
export const LINES = {
  quillow: {
    vs_vesper: 'I have pulled wings off smaller things than you.', vs_brackjaw: 'Big body. Big hole to dig.', vs_skirl: 'Nine graves, bird? I will fold you into the tenth.', vs_tallowmane: 'You burned my forest. I kept every splinter.', vs_harrow: 'Get off my mountain, old man. Or stay here in pieces.', mirror: 'Only one of us walks out of these woods.',
    hit1: 'Stay down!', hit2: 'I can do this all night.', low: 'You think this hurts me?', form1: 'Now I stop being gentle.', form2: 'Every root on this mountain is mine!', beam: 'Choke on it!', dazed: 'Go on, then. Do it.', fin: 'I already picked your spot.', end: 'Something finally grew on that grave.', win1: 'Another name for my back.', win2: 'Leave the rest for the crows.' },
  vesper: {
    vs_quillow: 'All those needles, and such soft meat underneath.', vs_brackjaw: 'You will feed me for a month.', vs_skirl: 'Do hold still, little bird. It only hurts for a while.', vs_tallowmane: 'You smell like something already cooked.', vs_harrow: 'So many lanterns. I will put out every one.', mirror: 'How rude. I was wearing that face.',
    hit1: 'Shh. Shh. Do not struggle.', hit2: 'I can hear your heart giving up.', low: 'You will pay for that. Slowly.', form1: 'Let me show you what eats in the dark.', form2: 'There is no morning for you!', beam: 'Be silent!', dazed: 'You would not dare.', fin: 'Supper time.', end: 'Nobody hears you in there.', win1: 'Delicious.', win2: 'And I was only getting started.' },
  brackjaw: {
    vs_quillow: 'Little pincushion. I will stamp you flat.', vs_vesper: 'Moths break easy.', vs_skirl: 'Skinny legs. I like the sound they make.', vs_tallowmane: 'Burn all you want. You will still drown.', vs_harrow: 'They chained me for you, old king. I ate the chain.', mirror: 'One harbour. One monster.',
    hit1: 'Break!', hit2: 'Is that all your bones can take?', low: 'I am still standing. Run.', form1: 'You made me angry. Good.', form2: 'The whole sea is coming for you!', beam: 'Drown!', dazed: 'Finish it, coward.', fin: 'Down you go.', end: 'The harbour takes everyone down.', win1: 'Too small, too soft.', win2: 'Scrape that off my dock.' },
  skirl: {
    vs_quillow: 'You fight like a hedge. I am here to trim it.', vs_vesper: 'I have cut finer silk than yours.', vs_brackjaw: 'The bigger they are, the more slices I get.', vs_tallowmane: 'You talk of fire. I will be done before the spark.', vs_harrow: 'Your head is heavy, grandfather. Allow me.', mirror: 'A cheap copy. I will grade your mistakes.',
    hit1: 'Too slow. Too slow!', hit2: 'Look at you. Falling apart already.', low: 'A scratch. I have buried men for less.', form1: 'Very well. I will draw the blade.', form2: 'Count them. You will not reach nine.', beam: 'Cut!', dazed: 'Make it clean.', fin: 'Do not blink.', end: 'Not even worth burying.', win1: 'You were dead when you bowed.', win2: 'Somebody fetch a broom.' },
  tallowmane: {
    vs_quillow: 'Dry wood. My favourite.', vs_vesper: 'Come closer to the flame, little moth.', vs_brackjaw: 'All that fat. You will burn for days.', vs_skirl: 'Feathers go up so beautifully.', vs_harrow: 'I will melt you down, and light the village with it.', mirror: 'Two candles. One match.',
    hit1: 'Burn! Burn!', hit2: 'I love that smell.', low: 'I have been on fire before. I liked it.', form1: 'Hotter. Hotter!', form2: 'I will burn the sky down with you in it!', beam: 'To ashes!', dazed: 'Ha. You cannot put me out.', fin: 'Any last screams?', end: 'Screaming only feeds the flame.', win1: 'Ashes do not talk back.', win2: 'Who is next on the fire?' },
  harrow: {
    vs_quillow: 'I planted that forest over the last of your kind.', vs_vesper: 'Crawl back into the dark, before I become it.', vs_brackjaw: 'I put you on that chain. I will use it again.', vs_skirl: 'Nine graves. I have filled nine hundred.', vs_tallowmane: 'Your little fire will look pretty on my antlers.', mirror: 'There can be only one king of the dead.',
    hit1: 'Kneel.', hit2: 'I have broken better than you.', low: 'You dare make me bleed light?', form1: 'Enough. Look at me. Look!', form2: 'I am the last thing you will ever see!', beam: 'Be nothing!', dazed: 'Impossible.', fin: 'Give me your light.', end: 'One more for the antlers.', win1: 'Hang it with the others.', win2: 'The mountain is still hungry.' },
  caller: { ready: 'Ready.', go: 'Tear them apart!', end: 'End it!', mercy: 'Mercy.', time: 'Time!', ko: 'Destroyed.', brutal: 'Utterly broken.', quillow: 'Quillow.', vesper: 'Vesper.', brackjaw: 'Brackjaw.', skirl: 'Skirl.', tallowmane: 'Tallowmane.', harrow: 'Old Harrow.' },
};
// Wordless sounds: two strikes, two hurts, one roar for each beast
export const GRUNTS = { g_hit1: 'Hah!', g_hit2: 'Hyah!', g_hurt1: 'Ugh!', g_hurt2: 'Argh!', g_roar: 'Raaaah!' };
