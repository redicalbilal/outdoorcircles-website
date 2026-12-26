// =====================================================================
//  OUTDOOR CIRCLES — VIDEO LIST
//  This is the only file you need to change to post a new video.
//
//  To add a video:
//    1. Upload it to YouTube as usual.
//    2. Copy one block below (from {  to  },) and paste it at the TOP.
//    3. Change the link, title, place, month and a line about it.
//  The first video in the list shows as "Latest video" on the home page.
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
    youtube: "https://youtu.be/rAm4clnKrf0",
    title: "First Snow of the Season at 2 Waterfalls ❄️ | Dundas Valley Winter Hike",
    place: "Dundas Valley, Hamilton, Ontario",
    month: "December 2026",
    cats: ["Hike", "Cook"],
    about: "The full first-snow hike: 10.9 km with five friends past the 1855 Hermitage ruins, Canterbury Falls and Sherman Falls, hot chai beside the falls, two new furry friends and the old railway at the Trail Centre."
  },
  {
    youtube: "https://youtu.be/rq7Vk2evCrE",
    title: "First Snow of the Season at Dundas Valley ❄️ Tea Break at Sherman Falls",
    place: "Dundas Valley, Hamilton, Ontario",
    month: "December 2026",
    cats: ["Hike", "Cook"],
    about: "Five hikers, 10.9 km and the season's first snowfall in Dundas Valley, with a tea break at Sherman Falls. Watch the full hike video too."
  },
  {
    youtube: "https://youtu.be/bxZ-76cSReg",
    title: "Was It Worth 12 km? Hot Tea at a Waterfall",
    place: "Britton Tract to Hilton Falls, Ontario",
    month: "December 2026",
    cats: ["Hike", "Cook"],
    about: "A 12.3 km winter hike past two waterfalls and a wide, still reservoir, with hot tea poured beside Hilton Falls."
  },
  {
    youtube: "https://youtu.be/ukMTsxDlDWw",
    title: "Look Twice! Crystal Water at Hilton Falls",
    place: "Hilton Falls, Ontario",
    month: "December 2026",
    cats: ["Hike"],
    about: "Stop for a second look at the crystal-clear water along the trail at Hilton Falls."
  },
  {
    youtube: "https://youtu.be/KSziGl7H8a8",
    title: "Tea Break After a 10 km Mountain Hike",
    place: "Hilton Winter Fall, Ontario",
    month: "December 2026",
    cats: ["Hike", "Cook"],
    about: "Ten kilometres of trail, then a pot of hot tea poured beside the falls while the woods go quiet for winter.",
    thumb: "assets/thumb_teabreak.jpg"
  },
  {
    youtube: "https://youtu.be/Njm3fGXS8rE",
    title: "Sunrise After the Rain",
    place: "Hilton Falls, Ontario",
    month: "December 2026",
    cats: ["Hike"],
    about: "It rained all Saturday morning. Then the clouds broke and the sun came pouring through the bare trees onto a trail of fallen leaves.",
    thumb: "assets/thumb_hiltonfalls.jpg"
  },
  {
    youtube: "https://youtu.be/U58R5Os_nls",
    title: "Salmon Run at the Dam",
    place: "Ontario",
    month: "December 2026",
    cats: ["Explore"],
    about: "Every autumn the salmon come home. The shallows below the spillway were packed with fish pushing upstream to spawn.",
    thumb: "assets/thumb_salmonrun.jpg"
  },
  {
    youtube: "https://youtube.com/shorts/OWblfcF6e_4",
    title: "Was It Worth 12 km? Hot Tea at a Waterfall",
    place: "Britton Tract to Hilton Falls, Ontario",
    month: "YouTube Short",
    cats: ["Hike", "Cook"],
    about: "The short version: a 12 km winter hike and hot tea beside Hilton Falls."
  },
  {
    youtube: "https://youtube.com/shorts/qY7IfK8rcao",
    title: "Look Twice! Crystal Water at Hilton Falls",
    place: "Hilton Falls, Ontario",
    month: "YouTube Short",
    cats: ["Hike"],
    about: "The short version: crystal-clear water at Hilton Falls."
  },
  {
    youtube: "https://youtube.com/shorts/kfNRFJRkYpU",
    title: "Tea Where Hilton Winter Fall Meets the Reservoir",
    place: "Hilton Winter Fall, Ontario",
    month: "YouTube Short",
    cats: ["Hike", "Cook"],
    about: "The short version: hot tea poured where the winter fall meets the reservoir."
  },
  {
    youtube: "https://youtube.com/shorts/-k1WkXnSdnQ",
    title: "It Rained All Morning, Then This",
    place: "Hilton Falls, Ontario",
    month: "YouTube Short",
    cats: ["Hike"],
    about: "The short version: sunrise breaking through after a rainy morning at Hilton Falls."
  },
  {
    youtube: "https://youtube.com/shorts/474THo4guBQ",
    title: "Salmon Everywhere Below the Dam",
    place: "Port Hope, Ontario",
    month: "YouTube Short",
    cats: ["Explore"],
    about: "The short version: the shallows below the dam packed with salmon heading upstream."
  },
  {
    youtube: "https://youtube.com/shorts/puQ7pSSnv8I",
    title: "Hiking on a Rainy Morning",
    place: "Ontario",
    month: "YouTube Short",
    cats: ["Hike"],
    about: "A quick walk through the woods while the rain comes down."
  },
  {
    youtube: "https://youtube.com/shorts/RkC1w-6ZqVU",
    title: "Fall Leaves on the Trail",
    place: "Ontario",
    month: "November 29, 2026",
    cats: ["Hike"],
    about: "A late-November trail covered in fallen leaves."
  },
  {
    youtube: "https://youtube.com/shorts/pINi0UeXXmA",
    title: "Area 8 Lake at Kelso",
    place: "Kelso Conservation Area, Milton",
    month: "YouTube Short",
    cats: ["Explore"],
    about: "Grey skies, calm water, clear head."
  }
];
