BIRDWATCH
=========
It starts as a bird photo safari: twenty kinds of bird, requests to fill, seed to lure them in.
The walk ends in an open field. A storm comes over, lightning puts you on the ground, and you wake after dark.
A birder called Hale vanished here in October. He worked out what keeps them away. Find his tapes,
play them from the mast, and last until sunrise. A full walk is about 40 to 50 minutes.

TO PLAY       Double-click Play.bat   (or Game\Windows\Birdwatch.exe)
STREAM        Main menu, Stream to a friend   (or double-click "Stream to a friend.bat")
              A window shows a link and a password. Your friend opens the link in Chrome or Edge
              and plays a game of their own. Press Q in that window to stop.
CONTROLS      W A S D walk    Mouse look    Shift run    Space jump    Ctrl crouch
              Right mouse raise camera / aim    Left mouse shoot    Wheel zoom
              Left mouse with the camera down throws seed (before the storm only)
              1 camera  2 flare gun  3 bear spray    R reload  F torch  H first aid  E use  Esc pause
              4 handguns  5 shotgun and automatics  6 rifles   (press again for the next one)   Right mouse aims
              G plays birdsong from Hale's recorder, once you have found it
              Guns kill cryptids where they stand; aim for the head. Birds can never be hurt: they fly away from the noise.
              Any key can be changed: Main menu, Controls.

TO CHANGE THE GAME'S BALANCE
              Edit Content\Data\Tuning.json, then run Package.bat. No code needed.

ONE-CLICK SCRIPTS
  Play.bat      starts the game
  Test.bat      automatic checks          -> Logs\tests.txt
  Build.bat     compiles the code         -> Logs\build_status.txt
  Assets.bat    rebuilds models, materials and sounds (only what changed)
  Package.bat   makes the finished game in the Game folder
  Bots.bat      100 automatic players     -> Logs\bots.txt
  Speed.bat     frame rate in the busiest fight, at every picture quality
  Shots.bat     photographs every screen  -> Shots folder
  Everything.bat   build, import, test, package, pictures, 100 games and speed, one after another (about 30 minutes)

WHERE THINGS ARE (Source\Birdwatch)
  BWPlayer, BWPlayerTools     the player; camera, flare gun, spray, guns, torch
  BWCryptid, BWCryptidAnim    the creatures: thinking; moving
  BWBird                      the birds
  BWItems                     pickups and burning flares
  BWGameMode, BWStory         rules and saving; the story, encounters, music mood
  BWKnockout, BWStorm         the storm, the lightning strike and waking up; wind, rain and lightning
  BWObjectives, BWGameItems   goals and markers; items and birds in the world
  BWNotes                     the pages Hale left behind
  BWPhotos                    scoring photographs and keeping the album
  BWWorld, BWWorldProps       the valley; buildings, gate and truck
  BWSky                       sun, moon, fog, picture grading
  BWMenu, BWMenuPages,        menu input; what is on each page; how it is drawn
  BWMenuPaint, BWKeys         and the player's own choice of keys
  BWHud, BWPen                in-game display; the shared drawing style
  BWAudio, BWFx               sound; sparks, smoke and dust
  BWSave, BWTuning, BWScore   settings and saves; balance numbers; scoring
  BWBot, BWBotPlay,           automatic player and its report; how it plays;
  BWBotShots, BWTests         pictures and timing; automatic checks
  Tools\gen                   the scripts that made every model, texture and sound
