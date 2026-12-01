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
      verse: "When the world feels loud and wide,\nMay love be waiting by your side.\nAnd in each new beginning, may you see\nHow very proud you make me.",
    },
    {
      title: "For every next chapter",
      verse: "May every road meet open skies,\nMay every dream keep growing wide.\nAnd wherever tomorrow leads you,\nMy heart will always cheer you on.",
    },
    {
      title: "Today, and all the days after",
      verse: "Today the world applauds your name,\nTomorrow brings a page anew.\nThrough every page and every change,\nMy favourite story still is you.",
    },
  ] satisfies PoemEntry[],
  memories: [
    { title: "The day we met", date: "Add a date, if you like", caption: "Add your memory here.", image: "/images/forever/03-study-notes.webp", imageAlt: "Temporary study-themed placeholder; replace with a photo from the day you met" },
    { title: "Our first conversation", date: "Add a date, if you like", caption: "Add your memory here.", image: "/images/forever/04-cafe-table.webp", imageAlt: "Temporary café placeholder; replace with a photo from your first conversation" },
    { title: "When you became special", date: "Add a date, if you like", caption: "Add your memory here.", image: "/images/forever/05-cap-tassel.webp", imageAlt: "Temporary graduation detail; replace with a photo from this moment" },
    { title: "Our favourite adventure", date: "Add a date, if you like", caption: "Add your memory here.", image: "/images/forever/06-hill-path.webp", imageAlt: "Temporary landscape placeholder; replace with a photo from your adventure" },
    { title: "The memory that still makes us laugh", date: "Add a date, if you like", caption: "Add your memory here.", image: "/images/forever/07-city-lights.webp", imageAlt: "Temporary city image; replace with a photo from a funny memory" },
    { title: "A moment we made it through together", date: "Add a date, if you like", caption: "Add your memory here.", image: "/images/forever/08-evening-rose.webp", imageAlt: "Temporary evening still life; replace with a photo from this chapter" },
    { title: "A photograph we both love", date: "Add a date, if you like", caption: "Add your memory here.", image: "/images/forever/09-gown-chair.webp", imageAlt: "Temporary gown still life; replace with a favourite photograph" },
    { title: "Today — your day", date: "4 December 2026", caption: "The world celebrates your achievement. I celebrate you.", image: "/images/forever/10-garden-rose.webp", imageAlt: "Temporary rose image; replace with a graduation day photograph" },
  ] satisfies MemoryEntry[],
  gallery: [
    { stage: "First year", caption: "A first-year moment", image: "/images/forever/03-study-notes.webp", imageAlt: "Temporary generated placeholder for Brenda's first-year photo; replace with her real image" },
    { stage: "First year", caption: "The beginning of her journey", image: "/images/forever/04-cafe-table.webp", imageAlt: "Temporary generated placeholder for Brenda's first-year photo; replace with her real image" },
    { stage: "First year", caption: "One step at a time", image: "/images/forever/13-library.webp", imageAlt: "Temporary generated placeholder for Brenda's first-year photo; replace with her real image" },
    { stage: "First year", caption: "A place for her own memory", image: "/images/forever/06-hill-path.webp", imageAlt: "Temporary generated placeholder for Brenda's first-year photo; replace with her real image" },
    { stage: "The journey", caption: "Learning along the way", image: "/images/forever/07-city-lights.webp", imageAlt: "Temporary generated placeholder from Brenda's journey; replace with her real image" },
    { stage: "The journey", caption: "A chapter in her story", image: "/images/forever/08-evening-rose.webp", imageAlt: "Temporary generated placeholder from Brenda's journey; replace with her real image" },
    { stage: "The journey", caption: "Still becoming", image: "/images/forever/09-gown-chair.webp", imageAlt: "Temporary generated placeholder from Brenda's journey; replace with her real image" },
    { stage: "The journey", caption: "Keep a memory here", image: "/images/forever/02-diploma-hands.webp", imageAlt: "Temporary generated placeholder from Brenda's journey; replace with her real image" },
    { stage: "The final stretch", caption: "Almost at the finish line", image: "/images/forever/05-cap-tassel.webp", imageAlt: "Temporary generated placeholder for Brenda's final stretch; replace with her real image" },
    { stage: "The final stretch", caption: "A season of growth", image: "/images/forever/10-garden-rose.webp", imageAlt: "Temporary generated placeholder for Brenda's final stretch; replace with her real image" },
    { stage: "The final stretch", caption: "A moment before the milestone", image: "/images/forever/11-open-letter.webp", imageAlt: "Temporary generated placeholder for Brenda's final stretch; replace with her real image" },
    { stage: "Graduation day", caption: "Her day to shine", image: "/images/forever/01-portrait-placeholder.webp", imageAlt: "Temporary generated portrait of a fictional graduate; replace with Brenda's graduation photo" },
    { stage: "Graduation day", caption: "The day she earned it", image: "/images/forever/12-bouquet.webp", imageAlt: "Temporary generated placeholder for Brenda's graduation day; replace with her real image" },
    { stage: "Graduation day", caption: "A new chapter begins", image: "/images/forever/14-tassel-detail.webp", imageAlt: "Temporary generated placeholder for Brenda's graduation day; replace with her real image" },
    { stage: "Graduation day", caption: "A photograph to add here", image: "/images/forever/15-sunrise.webp", imageAlt: "Temporary generated placeholder for Brenda's graduation day; replace with her real image" },
  ] satisfies GalleryEntry[],
  loveLetter: `My Dearest Brenda,\n\nI honestly don't know if words will ever be enough to express how proud I am of you.\n\nToday, I want you to pause for a moment and appreciate the woman you have become.\n\nYour journey, your determination and everything you have worked for deserve to be celebrated.\n\nI hope you never underestimate yourself. I hope you never forget how capable, beautiful, intelligent and extraordinary you are.\n\nI want to see you win. I want to see you grow. I want to see you chase every dream that lives inside your heart.\n\nAs you step into your future as an Emergency Medical Technician, I hope you carry this with you: you are worthy of all the good you give to the world.\n\nThe world may celebrate your qualification, but my heart will always celebrate the person you are—your warmth, your bright spirit, and the way you make my life feel more beautiful.\n\nThrough every new beginning and every winding road, I will be proud of you, believe in you, and love you with all my heart.\n\nAnd through every chapter, I hope you always remember that there is someone who believes in you, admires you and is genuinely proud to call you his love.\n\nThank you for being part of my story.\n\nThank you for the memories, the laughter, the little moments and everything that makes our journey ours.\n\nIf I could give you one thing, it would be the ability to see yourself through my eyes, even for a moment. Perhaps then you would understand just how special you are to me.\n\nCongratulations, my beautiful graduate.\n\nToday is yours. Own it. Enjoy it. Celebrate it.\n\nAnd never stop becoming everything you dream of being.\n\nForever proud of you.\n\nWith all my love.\n\n— Yours, always.`,
  finaleMessage: "Today, you graduated. Tomorrow, you conquer another dream. And I hope I get to be there, cheering you on through it all.",
  secretMessage: "Add a private message, nickname or inside joke here. Meaning of “Bindi”: add the personal meaning here when ready.",
  musicUrl: "",
} as const;

export const portraitImage = "/images/forever/01-portrait-placeholder.webp";
export const aboutImage = "/images/forever/02-diploma-hands.webp";
