# outdoorcircles.com

The Outdoor Circles website, hosted free on GitHub Pages.

## Posting a new video
1. Upload the video to YouTube.
2. Open `videos.js` here on GitHub and click the pencil (Edit) icon.
3. Copy one video block, paste it at the top of the list, and change the link, live time, title, place, month, categories and the line about it.
4. Click **Commit changes**. The site updates in a minute or two.

"Latest video" on the front page is always the video or Short with the newest `live` time that has already passed. A video with a future `live` time (Toronto time) stays hidden until then.

Add the Short too, as its own block. Use the same categories ("cats") as the video's YouTube playlists; see CLAUDE.md.

Or just send the YouTube link to Claude in the OutdoorCircles project and it will add it for you.

## Adding a photo post to the gallery
1. Upload the image to the `photos` folder (the 4x5 version if there is one, otherwise 16x9, about 1600 px on the long side).
2. Open `photos.js`, copy one photo block, paste it at the top of the list, and change the title, live time, date, category, place, caption and image path.
3. Commit. The photo stays hidden on the site until its `live` time (Toronto time), so scheduled posts can be added ahead of time.

The big picture at the top of the front page is always the newest live photo in `photos.js`, so it changes by itself at each post. If the wide crop on a computer cuts off the subject, add `focus: "30%"` (0% top, 100% bottom) to that photo's block.

Social icons: Simple Icons (CC0).
