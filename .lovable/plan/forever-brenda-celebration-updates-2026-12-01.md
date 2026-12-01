# Forever Brenda Celebration Updates

## Outcome
Update Brenda's qualification to Diploma in Emergency Medical Technician, add a first-year-to-graduation photo journey, expand the letter and poems, and make the page transitions feel more romantic.

## Implementation
- Keep dates, qualification, poem text, letter text, gallery stages, captions, and image paths in the existing content configuration.
- Organize the existing temporary images into editable academic stages, clearly labeling them as placeholders and avoiding invented dates or personal events.
- Add several original, personal-but-nonspecific poems and extend the existing letter without replacing its supplied sentiments.
- Add gentle staggered scroll reveals and soft transitions to poems, gallery stages, and letter sections; respect reduced-motion settings.
- Update the page title/description and graduation copy to use the corrected qualification.

## Technical details
Reuse the current TanStack Start route, page component, design tokens, lightbox, and existing image assets. Keep personal content separate from presentation.

## Validation
Update content tests, run the focused tests, verify all gallery images and interactions, and check the page on mobile and desktop.