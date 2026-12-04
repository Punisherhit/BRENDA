import brendaBlueStudio from "@/assets/brenda-blue-studio.webp.asset.json";
import brendaCampus from "@/assets/brenda-campus.webp.asset.json";
import brendaGraduationGrove from "@/assets/brenda-graduation-grove.png.asset.json";
import brendaGraduationPortrait from "@/assets/brenda-graduation-portrait.png.asset.json";
import brendaGraduationTassel from "@/assets/brenda-graduation-tassel.png.asset.json";
import brendaOutdoorSelfie from "@/assets/brenda-outdoor-selfie.webp.asset.json";
import brendaPortraitSky from "@/assets/brenda-portrait-sky.webp.asset.json";
import brendaRedStudio from "@/assets/brenda-red-studio.webp.asset.json";
import brendaRedTop from "@/assets/brenda-red-top.webp.asset.json";
import brendaYellowTop from "@/assets/brenda-yellow-top.webp.asset.json";
import brendaWa0020 from "@/assets/brenda-wa0020.jpg.asset.json";
import brendaWa0021 from "@/assets/brenda-wa0021.jpg.asset.json";
import brendaWa0022 from "@/assets/brenda-wa0022.jpg.asset.json";
import brendaWa0026 from "@/assets/brenda-wa0026.jpg.asset.json";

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
  portraitSky: brendaPortraitSky.url,
  yellowTop: brendaYellowTop.url,
  outdoorSelfie: brendaOutdoorSelfie.url,
  blueStudio: brendaBlueStudio.url,
  redStudio: brendaRedStudio.url,
  redTop: brendaRedTop.url,
  campus: brendaCampus.url,
  graduationGrove: brendaGraduationGrove.url,
  graduationPortrait: brendaGraduationPortrait.url,
  graduationTassel: brendaGraduationTassel.url,
  wa0020: brendaWa0020.url,
  wa0021: brendaWa0021.url,
  wa0022: brendaWa0022.url,
  wa0026: brendaWa0026.url,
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
    { title: "The day we met", date: "Add a date, if you like", caption: "Add your memory here.", image: photos.portraitSky, imageAlt: "Brenda smiling in a close-up portrait against a blue sky" },
    { title: "Our first conversation", date: "Add a date, if you like", caption: "Add your memory here.", image: photos.yellowTop, imageAlt: "Brenda in a yellow top in sunlight" },
    { title: "When you became special", date: "Add a date, if you like", caption: "Add your memory here.", image: photos.outdoorSelfie, imageAlt: "Brenda in a dark top outdoors under a blue sky" },
    { title: "Our favourite adventure", date: "Add a date, if you like", caption: "Add your memory here.", image: photos.blueStudio, imageAlt: "Brenda in a light-blue outfit in a studio portrait" },
    { title: "The memory that still makes us laugh", date: "Add a date, if you like", caption: "Add your memory here.", image: photos.redStudio, imageAlt: "Brenda in a white dress in a red studio portrait" },
    { title: "A moment we made it through together", date: "Add a date, if you like", caption: "Add your memory here.", image: photos.redTop, imageAlt: "Brenda in a red top in a sunlit portrait" },
    { title: "A photograph we both love", date: "Add a date, if you like", caption: "Add your memory here.", image: photos.campus, imageAlt: "Brenda in a light-blue dress outdoors near a campus building" },
    { title: "Today — your day", date: "4 December 2026", caption: "The world celebrates your achievement. I celebrate you.", image: photos.portraitSky, imageAlt: "Brenda smiling in a close-up portrait against a blue sky" },
  ] satisfies MemoryEntry[],
  gallery: [
    { stage: "Her journey", caption: "A smile that brightens everything", image: photos.portraitSky, imageAlt: "Brenda smiling in a close-up portrait against a blue sky" },
    { stage: "Her journey", caption: "A little sunshine", image: photos.yellowTop, imageAlt: "Brenda in a yellow top in sunlight" },
    { stage: "Her journey", caption: "Under open skies", image: photos.outdoorSelfie, imageAlt: "Brenda in a dark top outdoors under a blue sky" },
    { stage: "Her journey", caption: "Beautiful in blue", image: photos.blueStudio, imageAlt: "Brenda in a light-blue outfit in a studio portrait" },
    { stage: "Her journey", caption: "Radiant in red", image: photos.redStudio, imageAlt: "Brenda in a white dress in a red studio portrait" },
    { stage: "Her journey", caption: "Her own kind of glow", image: photos.redTop, imageAlt: "Brenda in a red top in a sunlit portrait" },
    { stage: "Her journey", caption: "A moment on campus", image: photos.campus, imageAlt: "Brenda in a light-blue dress outdoors near a campus building" },
    { stage: "Her journey", caption: "A walk among the trees", image: photos.graduationGrove, imageAlt: "Brenda in a maroon graduation gown and cap, standing in a green grove" },
    { stage: "Her journey", caption: "A portrait of determination", image: photos.graduationPortrait, imageAlt: "Brenda wearing a maroon graduation gown, stole, and cap" },
    { stage: "Her journey", caption: "The tassel and the gown", image: photos.graduationTassel, imageAlt: "Brenda in a maroon graduation gown and cap with a tassel" },
    { stage: "Her journey", caption: "A bright pop of pink", image: photos.wa0020, imageAlt: "Brenda in a pink top with blue braids" },
    { stage: "Her journey", caption: "A playful little moment", image: photos.wa0021, imageAlt: "Brenda smiling in a selfie with long braids" },
    { stage: "Her journey", caption: "A soft smile in the light", image: photos.wa0022, imageAlt: "Brenda in a light-colored top beside a window" },
    { stage: "Her journey", caption: "A little sunshine outdoors", image: photos.wa0026, imageAlt: "Brenda smiling outdoors in a patterned top" },
  ] satisfies GalleryEntry[],
  loveLetter: `My Dearest Brenda,\n\nI honestly don't know if words will ever be enough to express how proud I am of you.\n\nToday, I want you to pause for a moment and appreciate the woman you have become.\n\nYour journey, your determination and everything you have worked for deserve to be celebrated.\n\nI hope you never underestimate yourself. I hope you never forget how capable, beautiful, intelligent and extraordinary you are.\n\nI want to see you win. I want to see you grow. I want to see you chase every dream that lives inside your heart.\n\nAs you step into your future as an Emergency Medical Technician, I hope you carry this with you: you are worthy of all the good you give to the world.\n\nThe world may celebrate your qualification, but my heart will always celebrate the person you are—your warmth, your bright spirit, and the way you make my life feel more beautiful.\n\nThrough every new beginning and every winding road, I will be proud of you, believe in you, and love you with all my heart.\n\nAnd through every chapter, I hope you always remember that there is someone who believes in you, admires you and is genuinely proud to call you his love.\n\nThank you for being part of my story.\n\nThank you for the memories, the laughter, the little moments and everything that makes our journey ours.\n\nIf I could give you one thing, it would be the ability to see yourself through my eyes, even for a moment. Perhaps then you would understand just how special you are to me.\n\nCongratulations, my beautiful graduate.\n\nToday is yours. Own it. Enjoy it. Celebrate it.\n\nAnd never stop becoming everything you dream of being.\n\nForever proud of you.\n\nWith all my love.\n\n— Yours, always.`,
  finaleMessage: "Today, you graduated. Tomorrow, you conquer another dream. And I hope I get to be there, cheering you on through it all.",
  secretMessage: "Add a private message, nickname or inside joke here. Meaning of “Bindi”: add the personal meaning here when ready.",
  musicUrl: "",
} as const;

export const portraitImage = photos.portraitSky;
export const aboutImage = photos.blueStudio;
