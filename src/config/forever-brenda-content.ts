export type MemoryEntry = {
  title: string;
  date: string;
  caption: string;
  image: string;
  imageAlt: string;
};

export type GalleryEntry = {
  caption: string;
  image: string;
  imageAlt: string;
};

export const siteContent = {
  name: "FOREVER BRENDA",
  recipient: "Brenda Njeru",
  date: "4 December 2026",
  qualification: "Diploma in Emergency Response",
  opening: {
    headline: "For the girl who makes my world beautiful.",
    subtitle: "A little surprise, made with all my love.",
    button: "Open your surprise",
  },
  graduationMessage: `Today, I celebrate more than a qualification. I celebrate the determination, courage, sacrifices and beautiful strength that brought you here.\n\nI know that the journey was not always easy. But you kept going. You showed up, you learned, you grew and you made it.\n\nI'm so incredibly proud of you, Brenda.\n\nThe world is gaining a professional. I get to love the remarkable woman behind that achievement.\n\nCongratulations, my love.`,
  appreciation: [
    "Your strength inspires me.",
    "Your determination makes me proud.",
    "Your smile makes ordinary days extraordinary.",
    "Your dreams deserve every opportunity in the world.",
    "You deserve to be celebrated, today and every day.",
  ],
  memories: [
    { title: "The day we met", date: "Add a date, if you like", caption: "Add your memory here.", image: "", imageAlt: "Add a photo from the day we met" },
    { title: "Our first conversation", date: "Add a date, if you like", caption: "Add your memory here.", image: "", imageAlt: "Add a photo that brings the conversation back" },
    { title: "When you became special", date: "Add a date, if you like", caption: "Add your memory here.", image: "", imageAlt: "Add a photo from this moment" },
    { title: "Our favourite adventure", date: "Add a date, if you like", caption: "Add your memory here.", image: "", imageAlt: "Add a photo from your favourite adventure" },
    { title: "The memory that still makes us laugh", date: "Add a date, if you like", caption: "Add your memory here.", image: "", imageAlt: "Add a photo from a funny memory" },
    { title: "A moment we made it through together", date: "Add a date, if you like", caption: "Add your memory here.", image: "", imageAlt: "Add a photo from this chapter" },
    { title: "A photograph we both love", date: "Add a date, if you like", caption: "Add your memory here.", image: "", imageAlt: "Add one of your favourite photographs together" },
    { title: "Today — your day", date: "4 December 2026", caption: "The world celebrates your achievement. I celebrate you.", image: "", imageAlt: "Add a graduation day photograph" },
  ] satisfies MemoryEntry[],
  gallery: [
    { caption: "Add a caption", image: "", imageAlt: "Add a favourite photograph of Brenda" },
    { caption: "Add a caption", image: "", imageAlt: "Add a favourite photograph from your story" },
    { caption: "Add a caption", image: "", imageAlt: "Add a favourite photograph together" },
    { caption: "Add a caption", image: "", imageAlt: "Add another favourite photograph" },
    { caption: "Add a caption", image: "", imageAlt: "Add one more favourite photograph" },
  ] satisfies GalleryEntry[],
  loveLetter: `My Dearest Brenda,\n\nI honestly don't know if words will ever be enough to express how proud I am of you.\n\nToday, I want you to pause for a moment and appreciate the woman you have become.\n\nYour journey, your determination and everything you have worked for deserve to be celebrated.\n\nI hope you never underestimate yourself. I hope you never forget how capable, beautiful, intelligent and extraordinary you are.\n\nI want to see you win. I want to see you grow. I want to see you chase every dream that lives inside your heart.\n\nAnd through every chapter, I hope you always remember that there is someone who believes in you, admires you and is genuinely proud to call you his love.\n\nThank you for being part of my story.\n\nThank you for the memories, the laughter, the little moments and everything that makes our journey ours.\n\nIf I could give you one thing, it would be the ability to see yourself through my eyes, even for a moment. Perhaps then you would understand just how special you are to me.\n\nCongratulations, my beautiful graduate.\n\nToday is yours. Own it. Enjoy it. Celebrate it.\n\nAnd never stop becoming everything you dream of being.\n\nForever proud of you.\n\nWith all my love.\n\n— Yours, always.`,
  finaleMessage: "Today, you graduated. Tomorrow, you conquer another dream. And I hope I get to be there, cheering you on through it all.",
  secretMessage: "Add a private message, nickname or inside joke here. Meaning of “Bindi”: add the personal meaning here when ready.",
  musicUrl: "",
} as const;

export const portraitImage = "";
export const aboutImage = "";
