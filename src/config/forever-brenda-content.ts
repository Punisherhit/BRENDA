export type MemoryEntry = {
  title: string;
  date: string;
  caption: string;
  image: string;
  imageAlt: string;
};

export type GalleryEntry = {
  stage: string;
  caption: string;
  image: string;
  imageAlt: string;
};

export type PoemEntry = {
  title: string;
  verse: string;
};
const photos = {
  portraitSky: "/images/brenda-portrait-sky.webp",
  yellowTop: "/images/brenda-yellow-top.webp",
  outdoorSelfie: "/images/brenda-outdoor-selfie.webp",
  blueStudio: "/images/brenda-blue-studio.webp",
  redStudio: "/images/brenda-red-studio.webp",
  redTop: "/images/brenda-red-top.webp",
  campus: "/images/brenda-campus.webp",
  graduationGrove: "/images/brenda-graduation-grove.png",
  graduationPortrait: "/images/brenda-graduation-portrait.png",
  graduationTassel: "/images/brenda-graduation-tassel.png",
  wa0020: "/images/brenda-wa0020.jpg",
  wa0021: "/images/brenda-wa0021.jpg",
  wa0022: "/images/brenda-wa0022.jpg",
  wa0026: "/images/brenda-wa0026.jpg",
} as const;

export const siteContent = {
  name: "FOREVER BRENDA",
  recipient: "Brenda Njeru",
  date: "4 December 2026",
  qualification: "Diploma in Emergency Medical Technician",
  opening: {
    headline: "For the girl who makes my world beautiful.",
    subtitle: "A little surprise, made with all my love.",
    button: "Open your surprise",
  },
  graduationMessage: `Today, I celebrate more than a qualification. I celebrate the determination, courage, sacrifices and beautiful strength that brought you here.\n\nI know that the journey was not always easy. But you kept going. You showed up, you learned, you grew and you made it.\n\nI'm so incredibly proud of you, Brenda.\n\nThe world is gaining an Emergency Medical Technician. I get to love the remarkable woman behind that achievement.\n\nCongratulations, my love.`,
  appreciation: [
    "Your strength inspires me.",
    "Your determination makes me proud.",
    "Your smile makes ordinary days extraordinary.",
    "Your dreams deserve every opportunity in the world.",
    "You deserve to be celebrated, today and every day.",
  ],
  poems: [
    {
      title: "A softer kind of brave",
      verse:
        "When the world feels loud and wide,\nMay love be waiting by your side.\nAnd in each new beginning, may you see\nHow very proud you make me.",
    },
    {
      title: "For every next chapter",
      verse:
        "May every road meet open skies,\nMay every dream keep growing wide.\nAnd wherever tomorrow leads you,\nMy heart will always cheer you on.",
    },
    {
      title: "Today, and all the days after",
      verse:
        "Today the world applauds your name,\nTomorrow brings a page anew.\nThrough every page and every change,\nMy favourite story still is you.",
    },
  ] satisfies PoemEntry[],
  memories: [
    {
      title: "The day we met",
      date: "Where our story began",
      caption:
        "I didn't know it yet, but that day in your Arsenal shirt became the beginning of my favourite story.",
      image: "/images/our-story-day-we-met-arsenal.jpeg",
      imageAlt: "Brenda sitting outdoors in her Arsenal shirt on the day we met",
    },
    {
      title: "Our first sunset",
      date: "One of our sunsets together",
      caption:
        "The sky was beautiful, but sharing that quiet evening with you made it unforgettable.",
      image: "/images/our-story-sunset-01.jpeg",
      imageAlt: "A deep blue and amber sunset over the distant trees",
    },
    {
      title: "A sky full of gold",
      date: "One of our sunsets together",
      caption:
        "We watched the evening colours stretch across the sky, and I wished that moment would last.",
      image: "/images/our-story-sunset-02.jpeg",
      imageAlt: "A plane crossing a glowing sunset above the trees",
    },
    {
      title: "The sun found its way home",
      date: "One of our sunsets together",
      caption: "Every sunset with you feels like the world giving us a little more time together.",
      image: "/images/our-story-sunset-03.jpeg",
      imageAlt: "The setting sun glowing above palm trees",
    },
    {
      title: "Golden hour with you",
      date: "One of our sunsets together",
      caption:
        "The clouds caught the last light, and I got to share the view with my favourite person.",
      image: "/images/our-story-sunset-04.jpeg",
      imageAlt: "Golden evening light glowing beneath dramatic clouds",
    },
    {
      title: "You in the evening light",
      date: "One of our sunsets together",
      caption: "That warm light looked lovely on you. I can still picture the way you smiled.",
      image: "/images/our-story-sunset-05.jpeg",
      imageAlt: "Brenda in a light top, pictured in warm evening light",
    },
    {
      title: "Our little patch of paradise",
      date: "One of our sunsets together",
      caption: "Warm sand, our feet side by side, and nowhere else I would rather be.",
      image: "/images/our-story-sunset-06.jpeg",
      imageAlt: "Our feet resting together on sunlit beach sand",
    },
    {
      title: "Staying until the last light",
      date: "One of our sunsets together",
      caption: "We stayed to watch the sun go down, and left with another memory I hold close.",
      image: "/images/our-story-sunset-07.jpeg",
      imageAlt: "The sun setting over a dark tree line",
    },
    {
      title: "You and the sunset",
      date: "One of our sunsets together",
      caption: "The water, the fading light, and you beside me made everything feel just right.",
      image: "/images/our-story-sunset-08.jpeg",
      imageAlt: "Brenda standing by the water in the glow of the setting sun",
    },
    {
      title: "A sunset beneath the trees",
      date: "One of our sunsets together",
      caption:
        "The sun slipped through the branches while I quietly wished the evening could stay.",
      image: "/images/our-story-sunset-09.jpeg",
      imageAlt: "The setting sun shining through a broad tree",
    },
    {
      title: "Your silhouette in the glow",
      date: "One of our sunsets together",
      caption: "Some of my favourite views are the ones I get to share with you.",
      image: "/images/our-story-sunset-10.jpeg",
      imageAlt: "Brenda's silhouette standing on the beach in the sunset",
    },
    {
      title: "One more beautiful evening",
      date: "One of our sunsets together",
      caption: "A quiet sky, a fading sun, and the happiness of being there together.",
      image: "/images/our-story-sunset-11.jpeg",
      imageAlt: "A soft sunset sinking behind the trees",
    },
  ] satisfies MemoryEntry[],
  gallery: [
    {
      stage: "Her journey",
      caption: "A smile that brightens everything",
      image: photos.portraitSky,
      imageAlt: "Brenda smiling in a close-up portrait against a blue sky",
    },
    {
      stage: "Her journey",
      caption: "A little sunshine",
      image: photos.yellowTop,
      imageAlt: "Brenda in a yellow top in sunlight",
    },
    {
      stage: "Her journey",
      caption: "Under open skies",
      image: photos.outdoorSelfie,
      imageAlt: "Brenda in a dark top outdoors under a blue sky",
    },
    {
      stage: "Her journey",
      caption: "Beautiful in blue",
      image: photos.blueStudio,
      imageAlt: "Brenda in a light-blue outfit in a studio portrait",
    },
    {
      stage: "Her journey",
      caption: "Radiant in red",
      image: photos.redStudio,
      imageAlt: "Brenda in a white dress in a red studio portrait",
    },
    {
      stage: "Her journey",
      caption: "Her own kind of glow",
      image: photos.redTop,
      imageAlt: "Brenda in a red top in a sunlit portrait",
    },
    {
      stage: "Her journey",
      caption: "A moment on campus",
      image: photos.campus,
      imageAlt: "Brenda in a light-blue dress outdoors near a campus building",
    },
    {
      stage: "Her journey",
      caption: "A walk among the trees",
      image: photos.graduationGrove,
      imageAlt: "Brenda in a maroon graduation gown and cap, standing in a green grove",
    },
    {
      stage: "Her journey",
      caption: "A portrait of determination",
      image: photos.graduationPortrait,
      imageAlt: "Brenda wearing a maroon graduation gown, stole, and cap",
    },
    {
      stage: "Her journey",
      caption: "The tassel and the gown",
      image: photos.graduationTassel,
      imageAlt: "Brenda in a maroon graduation gown and cap with a tassel",
    },
    {
      stage: "Her journey",
      caption: "A bright pop of pink",
      image: photos.wa0020,
      imageAlt: "Brenda in a pink top with blue braids",
    },
    {
      stage: "Her journey",
      caption: "A playful little moment",
      image: photos.wa0021,
      imageAlt: "Brenda smiling in a selfie with long braids",
    },
    {
      stage: "Her journey",
      caption: "A soft smile in the light",
      image: photos.wa0022,
      imageAlt: "Brenda in a light-colored top beside a window",
    },
    {
      stage: "Her journey",
      caption: "A little sunshine outdoors",
      image: photos.wa0026,
      imageAlt: "Brenda smiling outdoors in a patterned top",
    },
    {
      stage: "Her journey",
      caption: "A little sunshine just for you",
      image: "/images/her-journey-wa0006.jpg",
      imageAlt: "Brenda enjoying the golden sunlight outdoors",
    },
    {
      stage: "Her journey",
      caption: "You make every moment beautiful",
      image: "/images/her-journey-wa0007.jpg",
      imageAlt: "Brenda posing playfully outdoors in a black dress",
    },
    {
      stage: "Her journey",
      caption: "A beauty that brightens every room",
      image: "/images/her-journey-wa0009.jpg",
      imageAlt: "Brenda in a pink outfit by a balcony",
    },
    {
      stage: "Her journey",
      caption: "Soft skies, lovely you",
      image: "/images/her-journey-wa0011.jpg",
      imageAlt: "Brenda standing by a green garden in a blue dress and dark coat",
    },
    {
      stage: "Her journey",
      caption: "Elegance in every step",
      image: "/images/her-journey-wa0012.jpg",
      imageAlt: "Brenda smiling in a black dress and coat",
    },
    {
      stage: "Her journey",
      caption: "My favourite face",
      image: "/images/her-journey-wa0013.jpg",
      imageAlt: "A close-up portrait of Brenda smiling",
    },
  ] satisfies GalleryEntry[],
  loveLetter: `My Dearest Brenda,\n\nI honestly don't know if words will ever be enough to express how proud I am of you.\n\nToday, I want you to pause for a moment and appreciate the woman you have become.\n\nYour journey, your determination and everything you have worked for deserve to be celebrated.\n\nI hope you never underestimate yourself. I hope you never forget how capable, beautiful, intelligent and extraordinary you are.\n\nI want to see you win. I want to see you grow. I want to see you chase every dream that lives inside your heart.\n\nAs you step into your future as an Emergency Medical Technician, I hope you carry this with you: you are worthy of all the good you give to the world.\n\nThe world may celebrate your qualification, but my heart will always celebrate the person you are—your warmth, your bright spirit, and the way you make my life feel more beautiful.\n\nThrough every new beginning and every winding road, I will be proud of you, believe in you, and love you with all my heart.\n\nAnd through every chapter, I hope you always remember that there is someone who believes in you, admires you and is genuinely proud to call you his love.\n\nThank you for being part of my story.\n\nThank you for the memories, the laughter, the little moments and everything that makes our journey ours.\n\nIf I could give you one thing, it would be the ability to see yourself through my eyes, even for a moment. Perhaps then you would understand just how special you are to me.\n\nCongratulations, my beautiful graduate.\n\nToday is yours. Own it. Enjoy it. Celebrate it.\n\nAnd never stop becoming everything you dream of being.\n\nForever proud of you.\n\nWith all my love.\n\n— Yours, always.`,
  finaleMessage:
    "Today, you graduated. Tomorrow, you conquer another dream. And I hope I get to be there, cheering you on through it all.",
  secretMessage:
    "Brenda, you are my favourite hello, my safest place, and the person I want beside me through every chapter. I will keep choosing you, cheering for you, and loving you with all that I am�today, tomorrow, and always. You have my whole heart.",
} as const;

export const portraitImage = photos.portraitSky;
export const aboutImage = photos.blueStudio;
