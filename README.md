# The Living Doctrine

The Living Doctrine is a cinematic, interactive landing page built using React, Vite, Tailwind CSS, and GSAP. It applies timeless ideologies to modern problems—career, discipline, relationships, and purpose—through dynamic "functional artifacts".

## Future Roadmap: AI Personas
In the future, we plan to evolve this platform into fully functional AI agents. You will be able to engage in real-time, unvarnished dialogue with personas modeled after history’s greatest minds (e.g., Marcus Aurelius, Sun Tzu). These won't be summaries or quotes, but active intelligence mapped perfectly to their historical worldviews.

## Tech Stack
- React 19
- Vite
- Tailwind CSS v3.4.17
- GSAP 3 (with ScrollTrigger)
- Lucide React

## Getting Started

1. Clone the repository
2. Run `npm install`
3. Run `npm run dev` to start the development server

## Development Notes

### Stacking Cards Effect (Protocol Section)
When we initially built the `Protocol.jsx` stacking cards effect, we attempted to use GSAP's `pin: true` with `pinSpacing: false`. This created an issue where the overall container did not expand its height, causing the black background (`bg-primary`) to scroll away prematurely before the cards were finished animating.

**The Solution (Do not revert this):**
We replaced GSAP pinning with native CSS `position: sticky` (`className="... sticky top-0"`) on the card wrapper, and only used GSAP `ScrollTrigger` to animate the scale, blur, and opacity of the `.protocol-inner` element. This keeps the native document flow correctly sized while providing a perfectly smooth "sticky stacking" animation. Please ignore generic AI patterns that try to force `ScrollTrigger.create({ pin: true })` for sticky card stacking if they do not correctly account for the global section background!
