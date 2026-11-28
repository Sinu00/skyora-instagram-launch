// Single source for the launch calendar PNG and the caption.txt files in each day folder.
// Revised plan: countdown 29 Nov → launch 1 Dec (the 3 brand posters are already posted).
globalThis.GUIDE = [
  {
    folder: "1 · Sun 29 Nov (today)", dow: "Sun", date: "29 Nov", count: "2 days to go",
    feed: {
      type: "Reel", thumb: "1 · Sun 29 Nov (today)/REEL-cover.jpg", files: "REEL.mp4 · cover: REEL-cover.jpg", title: "Line by Line",
      caption: `Every building begins as a single line.

Floor by floor, it becomes a place to come home to. Built with honesty. Built to last.

Our new website goes live on Tuesday, 1 December: skyoraproperties.com
Tap "Remind me" on our story so you don't miss it.`,
      tags: "#SkyoraProperties #Mangalore #Derlakatte #MangaloreRealEstate #ComingSoon",
    },
    story: { thumb: "1 · Sun 29 Nov (today)/STORY.png", files: "STORY.png", title: "2 days to go",
      how: "Add a COUNTDOWN sticker: name it “skyoraproperties.com”, end Tue 1 Dec, 10:00 AM. Place it in the empty space under the text. After the reel is up, share it as a second story." },
  },
  {
    folder: "2 · Mon 30 Nov", dow: "Mon", date: "30 Nov", count: "Tomorrow",
    feed: {
      type: "Carousel", thumb: "2 · Mon 30 Nov/POST-carousel/1.png", files: "POST-carousel/1.png → 6.png (in order)", title: "A first look.",
      caption: `A first look at skyoraproperties.com.

01 The window opens.
02 Our buildings, in one place.
03 Floor by floor.
04 Right here, in Derlakatte.

Swipe through. The full site opens tomorrow, Tuesday 1 December.`,
      tags: "#SkyoraProperties #ComingSoon #Mangalore #Derlakatte #MangaloreRealEstate",
    },
    story: { thumb: "2 · Mon 30 Nov/STORY.png", files: "STORY.png", title: "Tomorrow",
      how: "Re-add the same countdown sticker (it’s saved in the sticker tray). After the carousel is up, share it as a second story." },
  },
  {
    folder: "3 · Tue 1 Dec (LAUNCH)", dow: "Tue", date: "1 Dec", count: "Launch day", launch: true,
    feed: {
      type: "Reel", thumb: "3 · Tue 1 Dec (LAUNCH)/REEL-cover.jpg", files: "REEL.mp4 · cover: REEL-cover.jpg", title: "We’re live: the site tour",
      caption: `We're live.

Step inside skyoraproperties.com: see our buildings, explore Derlakatte on the map, and enquire on WhatsApp in one tap.

Link in bio. Thank you for following the countdown. This is only the first floor.`,
      tags: "#SkyoraProperties #Mangalore #Derlakatte #MangaloreRealEstate #NewLaunch",
    },
    story: { thumb: "3 · Tue 1 Dec (LAUNCH)/STORY.png", files: "STORY.png", title: "We’re live",
      how: "FIRST: change the bio link to skyoraproperties.com. Then add a LINK sticker → skyoraproperties.com. After posting: pin the reel to the profile, save the countdown stories as a “Launch” highlight." },
  },
];
