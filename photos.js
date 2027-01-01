// =====================================================================
//  OUTDOOR CIRCLES — PHOTO GALLERY
//  This is the only file you need to change to add a photo post.
//
//  To add a photo:
//    1. Put the image in the "photos" folder (the 4x5 version if there is
//       one, otherwise the 16x9). Keep it under about 1600 px on the long side.
//    2. Copy one block below (from {  to  },) and paste it at the TOP.
//    3. Change the title, live time, date, category, place, caption and image.
//
//  "live" is when the post goes out on social media, Toronto time
//  (-05:00 in winter, -04:00 in summer). The photo stays hidden on the
//  website until that moment, so scheduled posts can be added early.
//  "cat" is one of: "Hike", "Camp", "Cook", "Explore"
//  Newest goes first.
//
//  The newest live photo is also the big picture at the top of the front page.
//  Computers show only a wide strip of a tall photo. "focus" (optional) picks
//  which strip: "0%" is the top, "100%" the bottom, and "40%" is used without it.
// =====================================================================

window.PHOTOS = [
  {
    title: "Happy New Year 2027",
    live: "2026-12-31T23:45:00-05:00",
    date: "January 1, 2027",
    cat: "Explore",
    place: "Niagara Falls, Ontario",
    caption: "Happy New Year from OutdoorCircles! 🎆 Thank you for every hike, every cup of tea and every kind comment. In 2027, let's live a life with nature. 🌿 Where should we go first? 👇",
    image: "photos/HappyNewYear2027_4x5.jpg",
    focus: "25%"
  },
  {
    title: "Horseshoe Falls, Pink & Blue",
    live: "2027-01-02T02:00:00-05:00",
    date: "January 2, 2027",
    cat: "Explore",
    place: "Niagara Falls, Ontario",
    caption: "The same falls, two colours, one evening 💗💙 Pink and white at 5:25 PM, deep blue before midnight. Which colour is your favourite? 👇",
    image: "photos/Niagara_Compare_09_Hotel-View-Pink-and-Blue.jpg",
    focus: "50%"
  },
  {
    title: "Horseshoe Falls, In the Mist & at the Brink",
    live: "2027-01-01T22:00:00-05:00",
    date: "January 1, 2027",
    cat: "Explore",
    place: "Niagara Falls, Ontario",
    caption: "Two minutes, two views 💦 The Horseshoe Falls inside the mist cloud, and right at the brink where the water drops. Would you stand this close? 👇",
    image: "photos/Niagara_Compare_08_Mist-and-Brink.jpg",
    focus: "50%"
  },
  {
    title: "Niagara Hotel View, Night & Sunrise",
    live: "2027-01-01T18:00:00-05:00",
    date: "January 1, 2027",
    cat: "Explore",
    place: "Niagara Falls, Ontario",
    caption: "Same window, about 8 hours apart 🏨 The Horseshoe Falls glowing red at night, then the sun coming up over the river.",
    image: "photos/Niagara_Compare_07_Hotel-View-Night-and-Sunrise.jpg",
    focus: "50%"
  },
  {
    title: "Niagara Falls, An Hour Apart",
    live: "2027-01-01T14:00:00-05:00",
    date: "January 1, 2027",
    cat: "Explore",
    place: "Niagara Falls, Ontario",
    caption: "Same falls, an hour apart ☀️💧 Golden sunrise at 8:10, then white mist and blue sky by 9:03. Which morning do you pick? 👇",
    image: "photos/Niagara_Compare_06_An-Hour-Apart.jpg",
    focus: "50%"
  },
  {
    title: "American Falls, Day & Night",
    live: "2027-01-01T10:00:00-05:00",
    date: "January 1, 2027",
    cat: "Explore",
    place: "Niagara Falls, Ontario",
    caption: "The American Falls, day and night 🇺🇸🌊 Turquoise water by day, red, white and blue after dark, seen from the Canadian side.",
    image: "photos/Niagara_Compare_05_American-Falls-Day-and-Night.jpg",
    focus: "50%"
  },
  {
    title: "Horseshoe Falls Gorge, Day & Night",
    live: "2027-01-01T06:00:00-05:00",
    date: "January 1, 2027",
    cat: "Explore",
    place: "Niagara Falls, Ontario",
    caption: "Same spot on the gorge wall, day and night 🌊🌈 Blue water at noon, rainbow lights after dark. Which one wins? 👇",
    image: "photos/Niagara_Compare_04_Gorge-Day-and-Night.jpg",
    focus: "50%"
  },
  {
    title: "Fireworks over the American Falls",
    live: "2027-01-01T02:00:00-05:00",
    date: "January 1, 2027",
    cat: "Explore",
    place: "Niagara Falls, Ontario",
    caption: "Happy New Year from OutdoorCircles! 🎆 Fireworks over the American Falls, white then red, from our Niagara trip this week. May 2027 bring you more trails, more tea outdoors and more nights like this. Where should we explore first this year? 👇",
    image: "photos/Niagara_Compare_03_Fireworks-4-Minutes-Apart.jpg",
    focus: "50%"
  },
  {
    title: "Niagara Falls, Evening Lights & Sunrise",
    live: "2026-12-31T22:00:00-05:00",
    date: "December 31, 2026",
    cat: "Explore",
    place: "Niagara Falls, Ontario",
    caption: "Same view, about 15 hours apart ❤️🤍🌅 The Horseshoe Falls lit up red and white in the evening, then gold at sunrise the next morning. Happy New Year's Eve! Which do you pick? 👇",
    image: "photos/Niagara_Compare_02_Evening-Lights-and-Sunrise.jpg",
    focus: "50%"
  },
  {
    title: "Niagara Falls, 22 Seconds Apart",
    live: "2026-12-31T18:00:00-05:00",
    date: "December 31, 2026",
    cat: "Explore",
    place: "Niagara Falls, Ontario",
    caption: "Same spot, 22 seconds apart ⏱️ First the mist swallowed the sun, then the sun broke through over the Horseshoe Falls. Which one do you like more, top or bottom? 👇",
    image: "photos/Niagara_Compare_01_22-Seconds-Apart.jpg",
    focus: "50%"
  },
  {
    title: "Niagara Falls, Sun over the Horseshoe",
    live: "2026-12-30T08:21:00-05:00",
    date: "December 30, 2026",
    cat: "Explore",
    place: "Horseshoe Falls, Niagara Falls, Ontario",
    caption: "Niagara Falls, day and night ☀️🌙 Golden sun over the Horseshoe Falls and the mist rising from the river. Have you seen the falls in winter? 👇",
    image: "photos/Niagara_SunOverHorseshoe_4x5.jpg",
    focus: "45%"
  },
  {
    title: "Niagara Falls, Lit Up at Night",
    live: "2026-12-30T08:20:00-05:00",
    date: "December 30, 2026",
    cat: "Explore",
    place: "Horseshoe Falls, Niagara Falls, Ontario",
    caption: "The Horseshoe Falls lit up in red and white last night 🌙❤️🤍 Same view, a few hours apart.",
    image: "photos/Niagara_NightLights_4x5.jpg",
    focus: "55%"
  },
  {
    title: "Lone Tree by the Tracks",
    live: "2027-01-02T08:00:00-05:00",
    date: "January 2, 2027",
    cat: "Hike",
    place: "Dundas Valley Trail Centre, Hamilton, Ontario",
    caption: "One tree, a snowy field and the old tracks: a calm start to the first weekend of 2027 🌳❄️ Where will you hike first this year? 👇",
    image: "photos/LoneTreeByTheTracks_4x5.jpg"
  },
  {
    title: "Below Sherman Falls",
    live: "2026-12-31T08:00:00-05:00",
    date: "December 31, 2026",
    cat: "Hike",
    place: "Sherman Falls, Dundas Valley, Ancaster (Hamilton), Ontario",
    caption: "The creek below Sherman Falls on the last morning of the year 💧❄️ Snowy boulders, mossy cliffs and the falls in the corner. What was your best hike of the year? 👇",
    image: "photos/BelowShermanFalls_4x5.jpg"
  },
  {
    title: "Dark Creek, Snowy Logs",
    live: "2026-12-30T18:00:00-05:00",
    date: "December 30, 2026",
    cat: "Hike",
    place: "Dundas Valley Conservation Area, Hamilton, Ontario",
    caption: "A dark, still creek with snow-covered logs 🌊❄️ That quiet only the first snow brings. Do you like winter hikes? 👇",
    image: "photos/DarkCreekSnowyLogs_4x5.jpg"
  },
  {
    title: "The Trail Centre Station",
    live: "2026-12-30T08:00:00-05:00",
    date: "December 30, 2026",
    cat: "Hike",
    place: "Dundas Valley Trail Centre, Hamilton, Ontario",
    caption: "The old-style station at the Dundas Valley Trail Centre with snow on the roof 🚉❄️ The perfect start (and finish) for a winter loop. Where do you start your favourite hike? 👇",
    image: "photos/TheTrailCentreStation_4x5.jpg",
    focus: "72%"
  },
  {
    title: "Tall Pines, First Snow",
    live: "2026-12-29T18:00:00-05:00",
    date: "December 29, 2026",
    cat: "Hike",
    place: "Dundas Valley Conservation Area, Hamilton, Ontario",
    caption: "Tall pines lining the trail on a snowy afternoon 🌲❄️ The kind of trail you never want to end. Tag your hiking crew 👇",
    image: "photos/TallPinesFirstSnow_4x5.jpg"
  },
  {
    title: "Canterbury Falls Through the Trees",
    live: "2026-12-29T08:00:00-05:00",
    date: "December 29, 2026",
    cat: "Hike",
    place: "Canterbury Falls, Dundas Valley, Ancaster (Hamilton), Ontario",
    caption: "Canterbury Falls peeking through the trees after the first snow 💧❄️ A small falls with a big view from the footbridge. Which Hamilton waterfall is your favourite? 👇",
    image: "photos/CanterburyFallsThroughTheTrees_4x5.jpg",
    focus: "46%"
  },
  {
    title: "A Bench in Fresh Snow",
    live: "2026-12-28T18:00:00-05:00",
    date: "December 28, 2026",
    cat: "Hike",
    place: "Dundas Valley Conservation Area, Hamilton, Ontario",
    caption: "A quiet bench by the creek, waiting in the fresh snow ❄️🪵 Sometimes the best part of a hike is the pause. Who would you sit here with? 👇",
    image: "photos/ABenchInFreshSnow_4x5.jpg",
    focus: "62%"
  },
  {
    title: "Hermitage Ruins in the Snow",
    live: "2026-12-28T08:00:00-05:00",
    date: "December 28, 2026",
    cat: "Hike",
    place: "The Hermitage ruins, Dundas Valley, Ancaster (Hamilton), Ontario",
    caption: "The old Hermitage ruins under a light snow 🏚️❄️ Stone walls, empty windows and a lot of history in the middle of the forest. Have you explored these ruins? 👇",
    image: "photos/HermitageRuinsInTheSnow_4x5.jpg"
  },
  {
    title: "Snow on the Boardwalk",
    live: "2026-12-27T18:00:00-05:00",
    date: "December 27, 2026",
    cat: "Hike",
    place: "Dundas Valley Conservation Area, Hamilton, Ontario",
    caption: "A dusting of snow on the boardwalk over the creek ❄️🌲 Quiet trail, cold air, happy legs. Boardwalk or dirt trail, which do you prefer? 👇",
    image: "photos/SnowOnTheBoardwalk_4x5.jpg"
  },
  {
    title: "Sherman Falls in First Snow",
    live: "2026-12-27T08:00:00-05:00",
    date: "December 27, 2026",
    cat: "Hike",
    place: "Sherman Falls, Dundas Valley, Ancaster (Hamilton), Ontario",
    caption: "Sherman Falls dressed in the first snow of the season ❄️💧 Snow on every ledge and the water still roaring. Have you seen this one in winter? 👇",
    image: "photos/ShermanFallsInFirstSnow_4x5.jpg"
  },
  {
    title: "Moss and Long Shadows",
    live: "2026-12-26T08:00:00-05:00",
    date: "December 26, 2026",
    cat: "Hike",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Happy Boxing Day! 🍂🌲 Mossy rocks, fallen leaves and long morning shadows. The best way to walk off yesterday's feast. Who's heading outside today? 👇",
    image: "photos/MossAndLongShadows_4x5.jpg"
  },
  {
    title: "Creek Above the Falls",
    live: "2026-12-25T18:00:00-05:00",
    date: "December 25, 2026",
    cat: "Explore",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "The creek spreading over the rocks just above the falls 💧🪨 Calm here, and a few steps later it drops over the edge. Calm water or crashing falls? 👇",
    image: "photos/CreekAboveTheFalls_4x5.jpg"
  },
  {
    title: "Stairs to the Lookout",
    live: "2026-12-25T08:00:00-05:00",
    date: "December 25, 2026",
    cat: "Hike",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Merry Christmas from the trail! 🎄🌲 Wooden stairs dropping down through the cedars to the lookout. Wishing you and your family a peaceful day ❤️",
    image: "photos/StairsToTheLookout_4x5.jpg"
  },
  {
    title: "Tiny Planet Creek",
    live: "2026-12-24T18:00:00-05:00",
    date: "December 24, 2026",
    cat: "Explore",
    place: "Ontario forest creek",
    caption: "Our little creek-side planet 🌍💧 A 360 view of the stream, the footbridge and the trees, all wrapped into one. Would you live on this planet? 👇",
    image: "photos/TinyPlanetCreek_4x5.jpg"
  },
  {
    title: "Tall Pines, Quiet Path",
    live: "2026-12-24T08:00:00-05:00",
    date: "December 24, 2026",
    cat: "Hike",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Christmas Eve morning in the pines 🌲🎄 Tall trunks, soft needles underfoot and total quiet. Who's squeezing in a walk before the festivities? 👇",
    image: "photos/TallPinesQuietPath_4x5.jpg"
  },
  {
    title: "Cedars on the Rock",
    live: "2026-12-23T18:00:00-05:00",
    date: "December 23, 2026",
    cat: "Explore",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Old cedars growing right out of the escarpment rock 🌲🪨 Twisted trunks, cracked stone slabs and a lookout just beyond. How old do you think these trees are? 👇",
    image: "photos/CedarsOnTheRock_4x5.jpg"
  },
  {
    title: "Into the Evergreens",
    live: "2026-12-23T08:00:00-05:00",
    date: "December 23, 2026",
    cat: "Hike",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "The trail bends and the evergreens take over 🌲🥾 A little bit of green in the middle of winter. Where does this trail lead? Guess 👇",
    image: "photos/IntoTheEvergreens_4x5.jpg"
  },
  {
    title: "Blue Creek Through the Reeds",
    live: "2026-12-22T18:00:00-05:00",
    date: "December 22, 2026",
    cat: "Explore",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "A blue creek winding between red brush and golden reeds 💙🍂 The colours out here in December surprised us. Would you follow this creek? 👇",
    image: "photos/BlueCreekThroughTheReeds_4x5.jpg"
  },
  {
    title: "First Light on the Trail",
    live: "2026-12-22T08:00:00-05:00",
    date: "December 22, 2026",
    cat: "Hike",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Good morning from the trail ☀️🌲 Sun just over the trees and the boardwalk waiting up ahead. Early bird or sleep in? 👇",
    image: "photos/FirstLightOnTheTrail_4x5.jpg"
  },
  {
    title: "Sun Star on the Trail",
    live: "2026-12-21T18:00:00-05:00",
    date: "December 21, 2026",
    cat: "Hike",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Late sun bursting through the bare trees ☀️🍂 Long shadows across the trail and that quiet winter light. Where do you like to watch the sun go down? 👇",
    image: "photos/SunStarOnTheTrail_4x5.jpg"
  },
  {
    title: "First Snow at Dundas Valley",
    live: "2026-12-19T18:00:00-05:00",
    date: "December 19, 2026",
    cat: "Hike",
    place: "Dundas Valley Conservation Area, Hamilton, Ontario",
    caption: "First snow of the season ❄️ Five of us on the trail at Dundas Valley: 10.9 km, 249 m of climb at -3.6°C.",
    image: "photos/DundasValleyFirstSnow_4x5.jpg"
  },
  {
    title: "Sherman Falls in the First Snow",
    live: "2026-12-19T18:00:00-05:00",
    date: "December 19, 2026",
    cat: "Hike",
    place: "Dundas Valley Conservation Area, Hamilton, Ontario",
    caption: "Sherman Falls dusted with the season's first snow 💧❄️",
    image: "photos/ShermanFallsFirstSnow_4x5.jpg"
  },
  {
    title: "Tea Break at Sherman Falls",
    live: "2026-12-19T18:00:00-05:00",
    date: "December 19, 2026",
    cat: "Hike",
    place: "Dundas Valley Conservation Area, Hamilton, Ontario",
    caption: "Tea break at Sherman Falls ☕ The best way to warm up on a -3.6°C morning.",
    image: "photos/TeaBreakShermanFalls_4x5.jpg"
  },
  {
    title: "Hilton Falls and the Old Stone Arch",
    live: "2026-12-21T08:00:00-05:00",
    date: "December 21, 2026",
    cat: "Explore",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Hilton Falls from above 💧🌲 The falls dropping into the gorge, with the old mill's stone arch hiding just out of frame. Have you been to Hilton Falls? 👇",
    image: "photos/HiltonFallsStoneArch_4x5.jpg"
  },
  {
    title: "Creek From the Footbridge",
    live: "2026-12-20T18:00:00-05:00",
    date: "December 20, 2026",
    cat: "Explore",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Looking down from the footbridge 🌊🌿 Calm water, mossy rocks and the sky reflected in the creek. Would you stop here for a break? 👇",
    image: "photos/CreekFromTheFootbridge_4x5.jpg"
  },
  {
    title: "Reaching for the Sky",
    live: "2026-12-20T08:00:00-05:00",
    date: "December 20, 2026",
    cat: "Hike",
    place: "Ontario forest trail",
    caption: "Tall trees, blue sky and not a sound but the wind 🌳💙 Sometimes the best view on the hike is straight up. What's the most peaceful trail you know? 👇",
    image: "photos/ReachingForTheSky_4x5.jpg"
  },
  {
    title: "Whitewater Through the Rocks",
    live: "2026-12-19T18:00:00-05:00",
    date: "December 19, 2026",
    cat: "Explore",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Whitewater squeezing through the rock gorge 💦🪨 You could hear it long before you could see it. Waterfalls or quiet lakes? 👇",
    image: "photos/WhitewaterThroughTheRocks_4x5.jpg"
  },
  {
    title: "Sunlight Below the Falls",
    live: "2026-12-19T08:00:00-05:00",
    date: "December 19, 2026",
    cat: "Hike",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Below the falls, the sun breaks through the cedars and the creek keeps on running ☀️💧 A slow Saturday-morning kind of view. Where's your favourite spot to slow down on the trail? 👇",
    image: "photos/SunlightBelowTheFalls_4x5.jpg"
  },
  {
    title: "Leaf-Covered Cedar Trail",
    live: "2026-12-18T18:00:00-05:00",
    date: "December 18, 2026",
    cat: "Hike",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "A carpet of leaves under the cedars 🍂🌲 Blue blaze on the tree, soft trail underfoot, weekend loading. Where are you hiking this weekend? 👇",
    image: "photos/LeafCoveredCedarTrail_4x5.jpg"
  },
  {
    title: "Boardwalk Through the Marsh",
    live: "2026-12-18T08:00:00-05:00",
    date: "December 18, 2026",
    cat: "Hike",
    place: "Ontario marsh trail",
    caption: "A zig-zag boardwalk through the marsh 🪵🌾 Frosty grass, morning light and the trail leading on. Left or right at the bend? 👇",
    image: "photos/BoardwalkThroughTheMarsh_4x5.jpg"
  },
  {
    title: "Long Shadows",
    live: "2026-12-17T18:00:00-05:00",
    date: "December 17, 2026",
    cat: "Hike",
    place: "Ontario forest trail",
    caption: "Long shadows, crunchy leaves and the crew up ahead 🍂☀️ Late-afternoon light makes every trail feel endless. What's your favourite time of day to hike? 👇",
    image: "photos/LongShadows_4x5.jpg"
  },
  {
    title: "Out of the Cedar Tunnel",
    live: "2026-12-17T08:00:00-05:00",
    date: "December 17, 2026",
    cat: "Hike",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Stepping out of the cedar tunnel into the light 🌲🥾 The crew waiting at the bend, ready for the next stretch. Who's your go-to trail buddy? Tag them 👇",
    image: "photos/OutOfTheCedarTunnel_4x5.jpg"
  },
  {
    title: "Golden Hour by the Creek",
    live: "2026-12-16T18:00:00-05:00",
    date: "December 16, 2026",
    cat: "Explore",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "That warm low sun over the creek 🌅🍂 Bare trees, red brush and the sound of water. Winter golden hour hits different. Morning person or golden-hour person? 👇",
    image: "photos/GoldenHourByTheCreek_4x5.jpg"
  },
  {
    title: "Look Up",
    live: "2026-12-16T00:00:00-05:00",
    date: "December 16, 2026",
    cat: "Explore",
    place: "Ontario pine forest trail",
    caption: "A reminder for the middle of the week: look up 🌲☀️ Tall pines, winter sun breaking through and a whole sky above the trail. When was the last time you stopped and looked up? 👇",
    image: "photos/LookUp_4x5.jpg"
  },
  {
    title: "Blue Sky Over the Reservoir",
    live: "2026-12-15T18:00:00-05:00",
    date: "December 15, 2026",
    cat: "Explore",
    place: "Hilton Falls Reservoir, Milton, Ontario",
    caption: "Not a cloud in the sky and water like a mirror 💙 We crossed the dam at the Hilton Falls reservoir and had to stop. The hills on both sides reflected perfectly in the still water. Morning walk or sunset walk by the water? 👇",
    image: "photos/BlueSkyReservoir_4x5.jpg"
  },
  {
    title: "Follow the Blue Blaze",
    live: "2026-12-15T12:00:00-05:00",
    date: "December 15, 2026",
    cat: "Hike",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Lunch-break daydream: a quiet gravel trail, low winter sun and a blue blaze pointing the way 🔵🌲 No map needed today. Just follow the markers. Would you go left into the woods or keep straight? 👇",
    image: "photos/FollowTheBlueBlaze_4x5.jpg"
  },
  {
    title: "Made It to the Falls",
    live: "2026-12-15T08:00:00-05:00",
    date: "December 15, 2026",
    cat: "Hike",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "The moment the trail opens up and there it is 💧🥾 Hilton Falls, the old stone arch and the crew taking it all in. Every step of the hike was worth this view. Who do you always hike with? Tag them 👇",
    image: "photos/MadeItToTheFalls_4x5.jpg"
  },
  {
    title: "The Leaning Birch",
    live: "2026-12-15T00:00:00-05:00",
    date: "December 15, 2026",
    cat: "Hike",
    place: "Ontario cedar forest trail",
    caption: "This birch leaned all the way over the creek and kept on growing 🌳💧 Cedars, moss and a stream running underneath. Nature always finds a way. What's the most unusual tree you've passed on a hike? 👇",
    image: "photos/LeaningBirch_4x5.jpg"
  },
  {
    title: "Bare Woods, Big Sky",
    live: "2026-12-14T18:48:00-05:00",
    date: "December 14, 2026",
    cat: "Explore",
    place: "Ontario wetland forest trail",
    caption: "When the leaves are down, the sky comes through 🌤️🍂 Tall bare trees, a carpet of leaves and big clouds above. Late-season woods have their own kind of beauty. Do you hike more in summer or late fall? 👇",
    image: "photos/BareWoodsBigSky_4x5.jpg"
  },
  {
    title: "One Plank at a Time",
    live: "2026-12-14T12:00:00-05:00",
    date: "December 14, 2026",
    cat: "Hike",
    place: "Ontario forest creek boardwalk",
    caption: "One plank at a time 🥾🌿 An old wooden boardwalk over a clear spring creek. Watch your step, enjoy the view below your boots. Boardwalk or stepping stones? 👇",
    image: "photos/PlankBoardwalk_4x5.jpg"
  },
  {
    title: "Salmon in the Shallows",
    live: "2026-12-14T08:00:00-05:00",
    date: "December 14, 2026",
    cat: "Explore",
    place: "Ganaraska River, Port Hope, Ontario",
    caption: "Count the fins 🐟🐟🐟 Just downstream of the dam, the shallows were packed with salmon resting before their next push upriver. Dorsal fins breaking the surface everywhere you looked. How many can you spot? 👇",
    image: "photos/SalmonShallows_4x5.jpg"
  },
  {
    title: "Where Winter Fall Meets the Reservoir",
    live: "2026-12-13T18:00:00-05:00",
    date: "December 13, 2026",
    cat: "Explore",
    place: "Hilton Winter Fall and Hilton Reservoir, Ontario",
    caption: "Where Hilton Winter Fall tumbles down to meet the reservoir 💧🌲 Bare trees, blue sky, cold rushing water. December in Ontario has its own kind of beauty. Would you hike here in winter? ❄️ Yes / 🔥 Wait for spring 👇",
    image: "photos/WinterFallReservoir_4x5.jpg"
  },
  {
    title: "The Cedar Bridge",
    live: "2026-12-13T08:00:00-05:00",
    date: "December 13, 2026",
    cat: "Hike",
    place: "Ontario cedar forest trail",
    caption: "Sunday morning plan: cross the bridge, follow the creek, see where it goes 🌲🌉 Cedars, moss and a quiet stream. This is how we like to start the day. What's your Sunday trail? 👇",
    image: "photos/CedarBridge_4x5.jpg"
  },
  {
    title: "Crystal Clear",
    live: "2026-12-12T18:00:00-05:00",
    date: "December 12, 2026",
    cat: "Hike",
    place: "Ontario forest creek",
    caption: "So clear you can count the leaves on the bottom 🍂💧 We crossed this little creek on a boardwalk and couldn't stop looking down. Fresh green watercress, moss and autumn leaves under glass-clear water. Would you dip your hand in? 👇",
    image: "photos/CrystalClearCreek_16x9.jpg"
  },
  {
    title: "Tea for the Whole Circle",
    live: "2026-12-12T16:30:00-05:00",
    date: "December 12, 2026",
    cat: "Cook",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Thermos, cups and snacks lined up on the rail at Hilton Falls ☕ Every Saturday we hike, then we pour the tea. Come join the circle!",
    image: "photos/HiltonFallsTea_TeaForTheCircle_4x5.jpg"
  },
  {
    title: "Worth Every Step",
    live: "2026-12-12T16:30:00-05:00",
    date: "December 12, 2026",
    cat: "Cook",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "A hot cup of tea right in front of Hilton Falls after a near-zero Saturday morning hike ☕🌲",
    image: "photos/HiltonFallsTea_WorthEveryStep_4x5.jpg"
  },
  {
    title: "Tea at Hilton Falls",
    live: "2026-12-12T16:30:00-05:00",
    date: "December 12, 2026",
    cat: "Cook",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Is there a better place for tea after an intense Saturday hike? ☕ It was close to zero this morning, so the thermos came out the moment we reached Hilton Falls. Hot tea, a cold rock and the waterfall right in front of us. Worth every step. 🥾 We hike every Saturday morning, and everyone is welcome. Comment \"I'm in\" 👇 or tag the friend who always brings the snacks.",
    image: "photos/HiltonFallsTea_4x5.jpg"
  },
  {
    title: "Where the Salmon Run",
    live: "2026-12-12T08:00:00-05:00",
    date: "December 12, 2026",
    cat: "Explore",
    place: "Corbett's Dam, Ganaraska River, Port Hope, Ontario",
    caption: "Every autumn, salmon fight their way up this river to the place they were born 🐟💦 Look closely at the water below the spillway. Those dark shapes are salmon waiting for their moment to jump. Have you ever seen a salmon run in person? 👇",
    image: "photos/SalmonRunDam_4x5.jpg"
  },
  {
    title: "Tea With a View",
    live: "2026-12-11T18:00:00-05:00",
    date: "December 11, 2026",
    cat: "Cook",
    place: "Hilton Winter Fall, Ontario",
    caption: "10 km of hiking, one flat rock and a flask of hot tea ☕🍂 No rush, no phones, just two friends and the sound of Hilton Winter Fall. The best part of the hike? The break. Tea or coffee on the trail? Tell us 👇",
    image: "photos/TeaWithAView_4x5.jpg"
  },
  {
    title: "Flooded Forest, Blue Sky",
    live: "2026-12-11T08:00:00-05:00",
    date: "December 11, 2026",
    cat: "Explore",
    place: "Ontario wetland trail",
    caption: "Good morning from the wetlands 🌤️💧 The trail ran out where the forest flooded, so we stopped and just looked. Bare trees standing in the water, big clouds overhead, total quiet. What's the most peaceful view you've found on a walk? 👇",
    image: "photos/FloodedForest_4x5.jpg"
  },
  {
    title: "Golden Hour Trail",
    live: "2026-12-10T18:00:00-05:00",
    date: "December 10, 2026",
    cat: "Hike",
    place: "Hilton Falls Conservation Area, Milton, Ontario",
    caption: "Golden hour on the trail ☀️🍂 After a rainy morning at Hilton Falls, the sun broke through the bare trees and lit up a path of fallen leaves with long golden shadows. Moments like this are why we keep walking. Where's your favourite place to catch the light? Tell us below 👇",
    image: "photos/GoldenHourTrail_4x5.jpg"
  }
];
