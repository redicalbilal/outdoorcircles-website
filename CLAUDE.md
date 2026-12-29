# OutdoorCircles website: rules for Claude

## Video categories (must match YouTube playlists)
Every OutdoorCircles video sits in the same categories on the website and on YouTube.

| Category | YouTube playlist |
|---|---|
| Hike | https://www.youtube.com/playlist?list=PLCZ_ChQLe_s0 |
| Camp | https://www.youtube.com/playlist?list=PLeo0xFmci3r8 |
| Cook | https://www.youtube.com/playlist?list=PLQQmpexDT8-8 |
| Explore | https://www.youtube.com/playlist?list=PLASbSzMZFpXA |

How to pick:
- **Hike**: any trail walk or hike, even when the highlight is tea or food on the way.
- **Cook**: tea, food or a meal made outdoors (add Hike too if it happened on a hike).
- **Explore**: wildlife, rivers, lakes and places, when the video is not about the hike itself.
- **Camp**: overnight camping.
- A video can be in more than one category.

For every new upload:
1. In YouTube Studio, add the full video **and** its Short to the matching playlist(s).
2. Add both to `videos.js` as separate blocks with the same `cats`.
   Full videos go at the top; Shorts go at the top of the Shorts group (`month: "YouTube Short"`).
   Every block needs `live`: the time it goes public on YouTube, in Toronto time. The front page's
   "Latest video" and the list order come from `live`, and a future `live` keeps the video hidden until then.
   Give a full video and its Short the same `live` so the full video is the "Latest video".
   If a video is taken down and uploaded again, put it back here with the new link.
3. Check that every video on the channel (Videos and Shorts tabs) appears in `videos.js` and in a playlist.
