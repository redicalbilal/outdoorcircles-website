// =====================================================================
//  OUTDOOR CIRCLES — VIDEO LIST
//  This is the only file you need to change to post a new video.
//
//  To add a video:
//    1. Upload it to YouTube as usual.
//    2. Copy one block below (from {  to  },) and paste it at the TOP.
//    3. Change the link, live time, title, place, month and a line about it.
//
//  "live" is when the video goes public on YouTube, Toronto time
//  (-05:00 in winter, -04:00 in summer). The site sorts by it: the newest live
//  video or Short shows as "Latest video" on the home page and first in the list.
//  A video with a future "live" time stays hidden until then.
//  Give a full video and its Short the same time; the full video, listed first,
//  is then the one shown as "Latest video".
//
//  "cats" lists the menus the video shows under: "Hike", "Camp", "Cook", "Explore"
//  A video can be in more than one, for example cats: ["Hike", "Cook"]
//  Every new YouTube video AND its Short go in, each as its own block,
//  with the same "cats" as the YouTube playlists (Hike, Camp, Cook, Explore).
//  Full videos go at the top; Shorts go at the top of the Shorts group.
//  "thumb" is optional. Leave it out and the YouTube thumbnail is used.
// =====================================================================

window.VIDEOS = [
  {
    youtube: "https://youtu.be/NbGHdlydOt0",
    live: "2027-01-01T09:00:00-05:00",
    title: "Area 8 Lake, Milton: visitor guide",
    place: "Area 8 Lake, Milton, Ontario",
    month: "January 2027",
    cats: ["Hike"],
    about: "Green water, easy trails, a lookout and tea on the dock in Milton, Ontario. The park is closed in winter, and opens again in the new season."
  },
  {
    youtube: "https://youtu.be/aegddx7FpF0",
    live: "2026-12-31T09:00:00-05:00",
    title: "Toronto's Winter Village 🎄 Lights, Food and Nearly 200 Years of History | Distillery District",
    place: "Distillery District, Toronto, Ontario",
    month: "December 2026",
    cats: ["Explore"],
    about: "Lights, live music, wooden cabins and nearly 200 years of history in Toronto's Distillery District. On until January 3, 2027."
  },
  {
    youtube: "https://youtu.be/kD1g_ou4yhE",
    live: "2026-12-29T16:00:00-05:00",
    title: "Webster's Falls, Christie Lake & Tew's Falls: 17 km Boxing Day Hike 🎁 Hamilton, Canada",
    place: "Webster's Falls, Christie Lake and Tew's Falls, Hamilton, Ontario",
    month: "December 2026",
    cats: ["Hike"],
    about: "Everyone else went shopping on Boxing Day. We went hiking: 17 km, 2 waterfalls, 1 lake and 1 chai."
  },
  {
    youtube: "https://youtu.be/VTSsfvROvhA",
    live: "2026-12-28T18:59:00-05:00",
    title: "First Snow of the Season at 2 Waterfalls ❄️ | Dundas Valley Winter Hike",
    place: "Dundas Valley, Hamilton, Ontario",
    month: "December 2026",
    cats: ["Hike", "Cook"],
    about: "The full first-snow hike: 10.9 km with five friends past the 1855 Hermitage ruins, Canterbury Falls and Sherman Falls, hot chai beside the falls, two new furry friends and the old railway at the Trail Centre."
  },
  {
    youtube: "https://youtu.be/rq7Vk2evCrE",
    live: "2026-12-19T19:12:00-05:00",
    title: "First Snow of the Season at Dundas Valley ❄️ Tea Break at Sherman Falls",
    place: "Dundas Valley, Hamilton, Ontario",
    month: "December 2026",
    cats: ["Hike", "Cook"],
    about: "Five hikers, 10.9 km and the season's first snowfall in Dundas Valley, with a tea break at Sherman Falls. Watch the full hike video too."
  },
  {
    youtube: "https://youtu.be/bxZ-76cSReg",
    live: "2026-12-18T21:24:00-05:00",
    title: "Was It Worth 12 km? Hot Tea at a Waterfall",
    place: "Britton Tract to Hilton Falls, Ontario",
    month: "December 2026",
    cats: ["Hike", "Cook"],
    about: "A 12.3 km winter hike past two waterfalls and a wide, still reservoir, with hot tea poured beside Hilton Falls."
  },
  {
    youtube: "https://youtu.be/ukMTsxDlDWw",
    live: "2026-12-15T07:50:00-05:00",
    title: "Look Twice! Crystal Water at Hilton Falls",
    place: "Hilton Falls, Ontario",
    month: "December 2026",
    cats: ["Hike"],
    about: "Stop for a second look at the crystal-clear water along the trail at Hilton Falls."
  },
  {
    youtube: "https://youtu.be/KSziGl7H8a8",
    live: "2026-12-08T23:01:00-05:00",
    title: "Tea Break After a 10 km Mountain Hike",
    place: "Hilton Winter Fall, Ontario",
    month: "December 2026",
    cats: ["Hike", "Cook"],
    about: "Ten kilometres of trail, then a pot of hot tea poured beside the falls while the woods go quiet for winter.",
    thumb: "assets/thumb_teabreak.jpg"
  },
  {
    youtube: "https://youtu.be/Njm3fGXS8rE",
    live: "2026-12-07T18:00:00-05:00",
    title: "Sunrise After the Rain",
    place: "Hilton Falls, Ontario",
    month: "December 2026",
    cats: ["Hike"],
    about: "It rained all Saturday morning. Then the clouds broke and the sun came pouring through the bare trees onto a trail of fallen leaves.",
    thumb: "assets/thumb_hiltonfalls.jpg"
  },
  {
    youtube: "https://youtu.be/U58R5Os_nls",
    live: "2026-12-04T19:19:00-05:00",
    title: "Salmon Run at the Dam",
    place: "Ontario",
    month: "December 2026",
    cats: ["Explore"],
    about: "Every autumn the salmon come home. The shallows below the spillway were packed with fish pushing upstream to spawn.",
    thumb: "assets/thumb_salmonrun.jpg"
  },
  {
    youtube: "https://youtube.com/shorts/PFHGFDbgUhM",
    live: "2027-01-01T09:00:00-05:00",
    title: "Area 8 Lake, Milton: Green Water and Easy Trails 💚 Visitor Guide",
    place: "Area 8 Lake, Milton, Ontario",
    month: "YouTube Short",
    cats: ["Hike"],
    about: "The short version: green water, easy trails, a lookout and tea on the dock at Area 8 Lake."
  },
  {
    youtube: "https://youtube.com/shorts/MKvsSrXMvLE",
    live: "2026-12-30T16:00:00-05:00",
    title: "We Walked 14 km to Tew's Falls 💧 Hamilton's Tallest Waterfall",
    place: "Tew's Falls, Hamilton, Ontario",
    month: "YouTube Short",
    cats: ["Hike"],
    about: "We could have driven. We walked 14 km instead: where the water comes from, how the 41-metre falls were born, and a cup of tea."
  },
  {
    youtube: "https://youtube.com/shorts/f3sFvVbywmQ",
    live: "2026-12-29T16:00:00-05:00",
    title: "17 km Boxing Day Hike: 2 Waterfalls, 1 Lake, 1 Chai 🎁 Hamilton, Canada",
    place: "Webster's Falls, Christie Lake and Tew's Falls, Hamilton, Ontario",
    month: "YouTube Short",
    cats: ["Hike"],
    about: "Our 17 km Boxing Day hike in under three minutes: 2 waterfalls, 1 lake and 1 chai."
  },
  {
    youtube: "https://youtube.com/shorts/jfiK36ZwTso",
    live: "2026-12-28T09:00:00-05:00",
    title: "Webster's Falls: Just Listen",
    place: "Webster's Falls, Hamilton, Ontario",
    month: "YouTube Short",
    cats: ["Hike"],
    about: "Sound on: one minute with a 22-metre waterfall that is very bad at whispering, from our Boxing Day hike."
  },
  {
    youtube: "https://youtube.com/shorts/OWblfcF6e_4",
    live: "2026-12-19T08:00:00-05:00",
    title: "Was It Worth 12 km? Hot Tea at a Waterfall",
    place: "Britton Tract to Hilton Falls, Ontario",
    month: "YouTube Short",
    cats: ["Hike", "Cook"],
    about: "The short version: a 12 km winter hike and hot tea beside Hilton Falls."
  },
  {
    youtube: "https://youtube.com/shorts/qY7IfK8rcao",
    live: "2026-12-15T07:50:00-05:00",
    title: "Look Twice! Crystal Water at Hilton Falls",
    place: "Hilton Falls, Ontario",
    month: "YouTube Short",
    cats: ["Hike"],
    about: "The short version: crystal-clear water at Hilton Falls."
  },
  {
    youtube: "https://youtube.com/shorts/kfNRFJRkYpU",
    live: "2026-12-08T23:02:00-05:00",
    title: "Tea Where Hilton Winter Fall Meets the Reservoir",
    place: "Hilton Winter Fall, Ontario",
    month: "YouTube Short",
    cats: ["Hike", "Cook"],
    about: "The short version: hot tea poured where the winter fall meets the reservoir."
  },
  {
    youtube: "https://youtube.com/shorts/-k1WkXnSdnQ",
    live: "2026-12-07T18:00:00-05:00",
    title: "It Rained All Morning, Then This",
    place: "Hilton Falls, Ontario",
    month: "YouTube Short",
    cats: ["Hike"],
    about: "The short version: sunrise breaking through after a rainy morning at Hilton Falls."
  },
  {
    youtube: "https://youtube.com/shorts/474THo4guBQ",
    live: "2026-12-04T19:22:00-05:00",
    title: "Salmon Everywhere Below the Dam",
    place: "Port Hope, Ontario",
    month: "YouTube Short",
    cats: ["Explore"],
    about: "The short version: the shallows below the dam packed with salmon heading upstream."
  },
  {
    youtube: "https://youtube.com/shorts/puQ7pSSnv8I",
    live: "2026-11-29T15:38:00-05:00",
    title: "Hiking on a Rainy Morning",
    place: "Ontario",
    month: "YouTube Short",
    cats: ["Hike"],
    about: "A quick walk through the woods while the rain comes down."
  },
  {
    youtube: "https://youtube.com/shorts/RkC1w-6ZqVU",
    live: "2026-11-29T20:32:00-05:00",
    title: "Fall Leaves on the Trail",
    place: "Ontario",
    month: "November 29, 2026",
    cats: ["Hike"],
    about: "A late-November trail covered in fallen leaves."
  },
  {
    youtube: "https://youtube.com/shorts/pINi0UeXXmA",
    live: "2026-12-01T19:04:00-05:00",
    title: "Area 8 Lake at Kelso",
    place: "Kelso Conservation Area, Milton",
    month: "YouTube Short",
    cats: ["Explore"],
    about: "Grey skies, calm water, clear head."
  }
];
