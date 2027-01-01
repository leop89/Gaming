// Downloads the free models and recordings used in Birdwatch: polyhaven.com (CC0), nps.gov and Wikimedia Commons (public domain or CC0 only). Run by "Get free models.bat".
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.dirname(__dirname), out = path.join(root, 'FreeModels', 'PolyHaven'), rep = path.join(root, 'Logs', 'free.txt');
const H = { 'User-Agent': 'BirdwatchGame/1.0' }, OK = /^https:\/\/[a-z0-9.-]*polyhaven\.(com|org)\//;
// from their Pine Forest set, and one camera. Everything else on the site is left alone.
const MODELS = { fir_tree_01: '2k', fir_sapling: '2k', fir_sapling_medium: '2k', pine_sapling_small: '2k', pine_sapling_medium: '2k', fern_02: '2k', grass_medium_01: '2k', tree_stump_01: '2k', dead_tree_trunk: '2k', pine_roots: '2k', dry_branches_medium_01: '2k', rock_moss_set_01: '2k', rock_moss_set_02: '2k', Camera_01: '4k',
  // for the cabin, the camp, the mast and the guns
  barrel_stove: '2k', vintage_day_bed: '2k', WoodenTable_01: '2k', painted_wooden_cabinet: '2k', painted_wooden_shelves: '2k', portable_generator: '2k', service_pistol: '2k', bolt_action_rifle_7_62: '2k', vintage_radio_transceiver: '2k', wooden_picnic_table: '2k', stone_fire_pit: '2k', old_military_crate: '2k', wooden_barrels_01: '2k', grass_medium_02: '2k', grass_bermuda_01: '2k',
  WoodenChair_01: '1k', wooden_stool_01: '1k', book_encyclopedia_set_01: '1k', vintage_oil_lamp: '1k', Lantern_01: '1k', pot_enamel_01: '1k', russian_food_cans_01: '1k', metal_toolbox: '1k', clipboard: '1k', wall_clock: '1k', wooden_axe_03: '1k', rubber_boots: '1k', medical_box: '1k', ammo_box: '1k', metal_jerrycan_green: '1k', vintage_binocular: '1k', cassette_player: '1k', modified_thermos: '1k', wooden_crate_01: '1k', power_box_01: '1k', caged_hanging_light: '1k', vintage_suitcase: '1k' };
const SURFACES = { forest_leaves_04: '4k', forest_ground_04: '4k', pine_bark: '4k', moss_01: '4k', old_planks_02: '2k', dark_wooden_planks: '2k', corrugated_iron_02: '2k', green_metal_rust: '2k' };
const LIMIT = 700e6, ALL = 3.4e9; // a single model, and everything together
const lines = [], say = (s) => { console.log(s); lines.push(s); fs.mkdirSync(path.dirname(rep), { recursive: true }); fs.writeFileSync(rep, lines.join('\r\n') + '\r\n'); };
const json = async (u) => { const r = await fetch(u, { headers: H }); if (!r.ok) throw new Error(r.status + ' ' + u); return r.json(); };
async function save(f, file) {
  if (!OK.test(f.url)) throw new Error('not from Poly Haven: ' + f.url);
  if (fs.existsSync(file) && fs.statSync(file).size === f.size) return;
  const r = await fetch(f.url, { headers: H }); if (!r.ok) throw new Error(r.status + ' ' + f.url);
  const b = Buffer.from(await r.arrayBuffer());
  if (f.md5 && crypto.createHash('md5').update(b).digest('hex') !== f.md5) throw new Error('damaged download: ' + f.url);
  fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, b);
}
const inside = (dir, p) => { const q = path.resolve(dir, p); if (!q.startsWith(path.resolve(dir) + path.sep)) throw new Error('bad path ' + p); return q; };
(async () => {
  let total = 0;
  for (const [id, res] of Object.entries(MODELS)) try {
    const F = await json('https://api.polyhaven.com/files/' + id), k = ['gltf', 'fbx'].find((x) => F[x] && F[x][res]); if (!k) { say(`MISSING ${id}: ${Object.keys(F)}`); continue; }
    const m = F[k][res][k], inc = Object.entries(m.include || {}), size = m.size + inc.reduce((a, x) => a + x[1].size, 0);
    if (size > LIMIT || total + size > ALL) { say(`TOO BIG ${id} ${k} ${Math.round(size / 1e6)} MB, left out`); continue; }
    const dir = path.join(out, id); await save(m, inside(dir, path.basename(new URL(m.url).pathname))); for (const [n, x] of inc) await save(x, inside(dir, n));
    for (const n of Object.keys(F).filter((x) => /alpha/i.test(x))) { const x = F[n][res] && (F[n][res].png || F[n][res].jpg); if (x) { await save(x, path.join(dir, 'textures', path.basename(new URL(x.url).pathname))); total += x.size; say(`   mask ${id} ${n} ${path.basename(x.url)} ${Math.round(x.size / 1e3)} kB`); } }
    say(`   maps ${id}: ${Object.keys(F)}`);
    total += size; say(`ok ${id} ${k} ${res} ${Math.round(size / 1e6)} MB  ${[path.basename(m.url), ...inc.map((x) => x[0])].join(' ')}`);
  } catch (e) { say(`FAIL ${id}: ${e.message}`); }
  for (const [id, res] of Object.entries(SURFACES)) try {
    const F = await json('https://api.polyhaven.com/files/' + id);
    for (const n of ['Diffuse', 'nor_dx', 'arm']) { const x = F[n] && F[n][res] && (F[n][res].jpg || F[n][res].png); if (!x) { say(`MISSING ${id} ${n}: ${Object.keys(F)}`); continue; } await save(x, path.join(out, id, path.basename(new URL(x.url).pathname))); total += x.size; }
    say(`ok ${id} surface ${res}`);
  } catch (e) { say(`FAIL ${id}: ${e.message}`); }
  // birds, weather and the forest itself, recorded by the US National Park Service (public domain)
  const NPS = ['https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-AMCRROMO6242015CubLakeTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-AMROROMO6222016EastInlet.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-AMROROMO5182016HollowellParkTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-AMROROMO5302017UpperBeaverMeadows.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-BASW2ROMO5302017CubLakeTrailhead.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-BASWROMO5302017CubLakeTrailhead.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-CHSPROMO6152015CowCreekTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-GHJUROMO6222015GemLakeTrail1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-DEJUROMO5252016BlackCanyonTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-HAWOROMO5302017UpperBeaverMeadows.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-HAWOROMO5292017CubLakeTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-HAWOROMO6102015FernLakeTrail1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-MALLROMO672017BierstadtLake.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-MOBLROMO5252016TwinOwl.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-MOBLROMO5232017UppearBeaverMeadows.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-MOCHROMO6242015CubLakeTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-MOCHROMO5252016GemLake.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-MOCHROMO6102015FernLakeTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-NOFLROMO06292015MorainePark.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-PISIROMO6222015BridalVeilFallsTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-PISI2ROMO6222015BridalVeilFallsTrail1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-PISIROMO6102015FernLakeTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-CAFIROMO06292015MorainePark.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-CAFI5ROMO662017HollowellPark.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-RWBB2ROMO6242015CubLakeTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-RWBBROMO5182016MorainePark.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-SOSP4ROMO662017HollowellPark.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-SOSPROMO6242015CubLakeTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-STJA2ROMO662017HollowellPark.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-STJAROMO662017HollowellPark.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-STJAROMO5312017AlluvialFan.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-TRSWROMO5192016AlluvialFan.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-WETA2ROMO6222015BridalVeilFallsTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-WETAROMO5302017BeaverPonds.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-WETA3ROMO6222015BridalVeilFallsTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-HETHROMO672017BierstadtLake.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-HETHROMO612016AllensParkTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-HETHROMO6102015FernLakeTrail.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-BHGR3ROMO5312017AlluvialFan.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-BHGR2ROMO5312017AlluvialFan.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-CORAROMO5312016PineridgeCampsite1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-CORAROMO6242015MoraineParkCampground.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-DawnAmbientROMO6816BigMeadowsFinal1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-MoraineWetlandAmbientROMO51816Final1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-DawnAmbientROMO6916SunValleyTrailFinal1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-FinchLakeAmbientROMO62016Final1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-MoraineParkAmbient51916Final1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-StreamAmbientROMO52516BlackCanyonTrailFinal1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-ForestAmbientNearLawnLakeROMO52616Final1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-TundraAmbientROMO6916MedicineBowTrailFinal1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-WindAmbientGemLakeROMO52516Final1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-ThunderstormROMO662017HollowellPark1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-ThunderstormAmbientROMO52616BlackCanyonTrail1.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-ThunderstormAmbientROMO6716SunriseSite2Final.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-ThunderstormAmbientROMO6716SunriseSiteFinalwav.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-CoyotesHowlingROMO5302017MorainePark.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-20170923ROMOMoraineParkExerpt-CoyoteBarkElkBugle.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-20170923ROMOMoraineParkExerpt-ElkBark.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-20170923ROMOMorainParkExerpt-ElkBushBugle.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-20170923ROMOMorainParkExerpt-ElkGlug.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-20170923ROMOMoraineParkExerpt-ElkMews.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-20170923ROMOMoraineParkExerpt-ElkGlugBugleMew.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-DawnElkRutROMOMorainePark09232017.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-RedSquirrelROMO662017HollowellPark.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/romo-MoraineParkWesternchorusfrogsROMO51916Final.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/nri/avElement/nri-SpottedOwlYOSE.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/nri/avElement/nri-Cricket.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/nri/avElement/nri-RainDEPO.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/nri/avElement/nri-Thunder.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/nri/avElement/nri-WolfDENA.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/nri/avElement/nri-ElkBuglingGRSA.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/nri/avElement/nri-CoyotesMOJA.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/nri/avElement/nri-StreamMUWO.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/nri/avElement/nri-RockslideYOSE.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/yell-YELLWEME20150425ms.mp3',
    'https://www.nps.gov/nps-audiovideo/legacy/mp3/imr/avElement/yell-YELLDawnChorus.mp3'];
  let heard = 0; const nap = (ms) => new Promise((r) => setTimeout(r, ms));
  for (const u of NPS) try {
    const file = path.join(root, 'FreeModels', 'Sounds', 'NPS', u.split('/').pop()); if (fs.existsSync(file)) { heard += fs.statSync(file).size; continue; }
    const big = +((await fetch(u, { method: 'HEAD', headers: H })).headers.get('content-length') || 0); if (heard + big > 330e6 || big > 14e6) { say('ENOUGH sound, left out ' + u); continue; }
    const r = await fetch(u, { headers: H }); if (!r.ok) throw new Error(r.status); const b = Buffer.from(await r.arrayBuffer()); heard += b.length;
    fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, b); say(`ok NPS ${path.basename(file)} ${Math.round(b.length / 1e3)} kB`); await nap(400);
  } catch (e) { say(`FAIL NPS ${u}: ${e.message}`); }
  // the few birds and engines the Park Service does not have, from Wikimedia Commons: only files marked public domain or CC0, at most two for each
  const COMMONS = { Cardinal: 'Northern Cardinal', Goldfinch: 'American Goldfinch', Heron: 'Great Blue Heron', Oriole: 'Baltimore Oriole', Waxwing: 'Cedar Waxwing', Bunting: 'Indigo Bunting', Owl: 'Great Horned Owl' };
  const ask = async (q) => json('https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=30&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiextmetadatafilter=LicenseShortName|Artist&gsrsearch=' + encodeURIComponent(q + ' filetype:audio'));
  for (const [k, q] of Object.entries(COMMONS)) try {
    let J = await ask(q); for (let t = 0; t < 3 && J.error; t++) { await nap(25000); J = await ask(q); } if (!J.query) say(`?? ${k} ${JSON.stringify(J).slice(0, 300)}`); const P = Object.values(((J).query || {}).pages || {}).sort((a, b) => a.index - b.index); let n = 0; await nap(5000);
    for (const p of P) {
      const f = (p.imageinfo || [])[0]; if (!f) continue; const m = f.extmetadata || {}, lic = (m.LicenseShortName || {}).value || '?', who = ((m.Artist || {}).value || '').replace(/<[^>]+>/g, '').trim().slice(0, 60);
      const free = /^(public domain|cc0|pd)/i.test(lic); say(`${free ? 'free' : 'no  '} ${k} | ${p.title} | ${lic} | ${who} | ${Math.round(f.size / 1e3)} kB`);
      if (!free || n >= 2 || f.size > 6e6 || !/^https:\/\/upload\.wikimedia\.org\//.test(f.url)) continue;
      const file = path.join(root, 'FreeModels', 'Sounds', 'Commons', `${k}_${n}${path.extname(new URL(f.url).pathname)}`); n++; if (fs.existsSync(file)) continue;
      const r = await fetch(f.url, { headers: { 'User-Agent': 'BirdwatchGame/1.0 (personal hobby game)' } }); if (!r.ok) throw new Error(r.status + ' file'); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.from(await r.arrayBuffer())); say(`ok ${path.basename(file)} = ${p.title}`); await nap(5000);
    }
  } catch (e) { say(`FAIL ${k}: ${e.message}`); }
  // the same files in two parcels, for the workshop that shapes them
  const walk = (d) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((x) => x.isDirectory() ? walk(path.join(d, x.name)) : [path.join(d, x.name)]) : [];
  const parcel = (name, files) => { const fd = fs.openSync(path.join(root, 'Logs', name), 'w'), h = Buffer.from(JSON.stringify(files.map((x) => [path.relative(path.join(root, 'FreeModels'), x), fs.statSync(x).size]))); const n = Buffer.alloc(4); n.writeUInt32LE(h.length); fs.writeSync(fd, n); fs.writeSync(fd, h); for (const x of files) fs.writeSync(fd, fs.readFileSync(x)); fs.closeSync(fd); say(`parcel ${name} ${files.length} files`); };
  const old = new Set(Object.keys(MODELS).slice(0, 14)); parcel('props.bin', Object.keys(MODELS).filter((x) => !old.has(x)).concat(['old_planks_02', 'dark_wooden_planks', 'corrugated_iron_02', 'green_metal_rust']).flatMap((x) => walk(path.join(out, x)))); parcel('sounds.bin', [...walk(path.join(root, 'FreeModels', 'Sounds', 'NPS')), ...walk(path.join(root, 'FreeModels', 'Sounds', 'Commons'))]);
  say(`DONE ${Math.round(total / 1e6)} MB`);
})();
