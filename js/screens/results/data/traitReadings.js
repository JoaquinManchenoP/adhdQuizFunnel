/* ============================================================
   12 character traits: text readings under the gauges
   One reading per trait per level. Each trait's score comes from ONE
   question (state.js's TRAIT_QUESTIONS) with 5 answers, so:
     low      = Never / Rarely      (0%, 25%)
     moderate = Sometimes           (50%)
     high     = Often / Very Often  (75%, 100%)
   Each reading only restates what that answer says, then gives one
   practical step. Nothing here claims more than the single question
   measured. "High" always means the person answered the question
   "Often"/"Very Often", even for positively worded questions
   (selfCompassion, resilience, overwhelm), matching the gauges.
   Type-agnostic: the questions are the same for every result type.
   ============================================================ */

export const TRAIT_READINGS = {
  hyperfocus: {
    high: "Once you get interested in something, it's easy to lose track of everything else. Messages go unanswered, lunch gets forgotten, and suddenly hours have passed. The tricky part is knowing when to stop. Try setting an alarm before you start and leaving it somewhere you have to get up to turn it off.",
    moderate: "Some things pull you in completely, while others are easy to put down. Most of the time you can step away when you need to, but not always. Notice which tasks tend to swallow your time, and save them for moments when nothing else is due.",
    low: "You can usually step away from what you're doing without much of a struggle, which makes switching between tasks easier. The flip side is that long stretches of deep focus don't always happen on their own. For work that needs it, block out a set time in advance rather than waiting to get absorbed.",
  },
  curiosity: {
    high: "One small question can easily turn into a long search. You might look up one thing and, an hour later, find yourself somewhere completely different. That's how you pick up a lot of knowledge, but it can also eat into your day. When it happens mid-task, write the next question down and come back to it later.",
    moderate: "Sometimes a quick search is all you need. Other times, one question leads to another, and before you know it, you've spent an hour researching something completely unrelated. Keep a running list of those side questions so you can come back to them once you've finished what you started.",
    low: "Your quick searches usually stay quick, so research rarely takes over your time. You find what you need and get back to what you were doing. When a topic does deserve a deeper look, give it its own time slot so it doesn't get squeezed out.",
  },
  creative: {
    high: "You often notice connections between ideas that other people see as unrelated. It can lead to original solutions, but others may not always follow your thinking right away. When you share an idea, explain how you got from one point to the next, not just where you ended up.",
    moderate: "Every now and then you spot a link between ideas that others miss. Those moments can be valuable, but they're also easy to forget. Get into the habit of writing them down as soon as they come to you, so you can return to them later.",
    low: "You tend to focus on what's right in front of you rather than connecting ideas from completely different areas. That's not necessarily a bad thing, but it can make finding a fresh approach harder sometimes. When you're stuck, try looking at how people in other fields tackle similar problems. You might find strategies worth using yourself.",
  },
  interest: {
    high: "You're much more likely to get things done when they're interesting or when you have an immediate deadline. The less exciting but equally important tasks get pushed back until they become urgent. Try giving yourself an earlier deadline and asking someone to check in on your progress.",
    moderate: "Interest or urgency helps you get started, but you can sometimes manage without them. Dull tasks are harder, though not impossible. Keep them short, and try to do them at the times of day when you've managed to get started before.",
    low: "You can usually get started on a task because it matters, without needing it to be exciting or urgent. That makes it easier to stay on top of the less interesting parts of life. Make the most of it by putting your most important task first in your day.",
  },
  sensitivity: {
    high: "Even a small bit of criticism can stay with you for hours. It can be hard to shake off, even when you know it wasn't meant harshly. Before you reply or decide what it means, give it time to settle, and ask yourself what you'd tell a friend who got the same comment.",
    moderate: "Sometimes criticism stays with you for a while, and other times it passes quickly. When it does linger, try writing down exactly what was said. Seeing it on paper often makes it easier to judge fairly and decide what's actually worth taking on board.",
    low: "Criticism can affect you, but it doesn't get under your skin for long. You're usually able to take what's useful from it and move on without dwelling on it. Just remember that other people might take feedback differently, so a little extra thought about how you deliver it can go a long way.",
  },
  selfCompassion: {
    high: "You're generally kind to yourself when things don't go as you planned. Rather than getting stuck on a mistake, you're able to move forward and give it another try. That's a real strength. Just make sure you also take a moment to understand what went wrong so you can avoid making the same mistake again.",
    moderate: "Some days you're kind to yourself after a mistake, and other days you're much harder on yourself. It can help to notice what's different on the tougher days, such as how tired you were or who saw the mistake. Knowing that makes it easier to catch yourself next time.",
    low: "When things go wrong, you tend to be hard on yourself. A small mistake can feel much bigger than it really is. Next time, try describing what went wrong in one plain sentence, then name one thing you'll do differently, and leave it there.",
  },
  resilience: {
    high: "You usually bounce back quickly after a bad week. Setbacks don't tend to keep you down for long, and you're soon back into your usual rhythm. Pay attention to what helps you recover, so you can use it on purpose when a harder week comes along.",
    moderate: "Some setbacks are easy to bounce back from, while others take a little longer. You might feel ready to get back on track after a bad week, or find yourself needing more time than expected. Instead of trying to pick up everything at once, start with one familiar routine and build from there.",
    low: "After a bad week, it can take you a while to get back on track. Trying to catch up on everything at once often makes it harder. Instead, start with one small routine and add the rest back gradually once that one feels steady again.",
  },
  masking: {
    high: "You often put a lot of effort into looking like you have everything under control. Other people may not see how much energy that takes, but you feel it. Try to find at least one person or place where you can drop the act, and plan some rest after days when you can't.",
    moderate: "Sometimes you put effort into looking like you have it all together, and sometimes you don't. Notice where you tend to do it most, and ask yourself whether it's really needed there. Letting go of it in even one place can free up some energy.",
    low: "You don't spend much energy pretending to be someone you're not or trying to make everything look easy. That can save a lot of mental energy. If something isn't working for you, you're afraid to speak up and ask for an adjustment rather than forcing yourself to fit into a system that doesn't work.",
  },
  overwhelm: {
    high: "You can usually handle a lot going on at once without feeling completely overwhelmed. Noise, notifications, and competing tasks don't tend to throw you off too much. Still, being able to handle distractions doesn't mean you always benefit from them. Try setting aside some uninterrupted time each day for tasks that need your full attention.",
    moderate: "Some days you can juggle a lot at once, and other days it all gets too much. Noise, messages and competing tasks can tip you over without much warning. Cut down the input before it builds up by silencing notifications and closing extra tabs when you start something demanding.",
    low: "When noise, messages and tasks pile up at the same time, it's easy to shut down. Too much input at once makes it hard to think clearly. Before you start something important, reduce what's coming at you: put on headphones, turn off notifications, and keep just one task on the screen.",
  },
  innerRestlessness: {
    high: "Even when you look calm on the outside, your mind is often racing. Thoughts jump from one thing to the next, which can make it hard to settle. Try writing those thoughts down to get them out of your head, and give your body something to do, like walking during phone calls.",
    moderate: "Sometimes your mind races even when you look calm, and other times it's quiet. When the busy moments come, a quick list of everything on your mind can clear enough space to get back to what you were doing.",
    low: "You tend to feel as calm on the inside as you appear on the outside. Your mind isn't constantly jumping from one idea to another, which can make it easier to enjoy the little things in life. You don't have too much trouble sticking to one thing for a long period of time.",
  },
  structure: {
    high: "Having a routine makes a big difference to how your day goes. Lists, reminders and alarms help you stay on top of things, while days without much structure can quickly become less productive.",
    moderate: "Some days you need lists and reminders to stay on track, and other days you manage fine without them. Keep one simple system set up anyway, so it's ready to go on the days you need it.",
    low: "You rarely need lists, alarms or routines to get through your day. You tend to keep track of things in your head without much trouble. Still, it's worth using reminders for fixed dates like bills and appointments, where missing just one can cost you.",
  },
  bigPicture: {
    high: "You're quick to see the big idea, but the smaller details can slip past you. You might grasp the overall plan right away and then miss a step along the way. Before you hand anything in, go through a short checklist of the details you usually overlook.",
    moderate: "You can usually see how things work together, but you overlook smaller details. For tasks where accuracy matters, try reviewing and checking specifically for smaller details you might have missed.",
    low: "Seeing the big idea but missing the details doesn't really describe you. You tend to pay attention to the smaller parts as well as the whole. That makes you a good final check on work where details matter, whether it's yours or someone else's.",
  },
};

// Gauge score (0-100) -> reading level. Scores come in steps of 25.
export function traitLevel(score) {
  if (score < 40) return 'low';
  if (score <= 60) return 'moderate';
  return 'high';
}
export const TRAIT_LEVEL_LABELS = { low: 'Low', moderate: 'Moderate', high: 'High' };

// One line icon per trait (24x24 viewBox, drawn with stroke), shown in a
// tinted tile next to each reading.
export const TRAIT_ICONS = {
  hyperfocus: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  curiosity: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  creative: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  interest: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  sensitivity: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  selfCompassion: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
  resilience: '<path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9"/><path d="M18.5 3v4.2h-4.2M5.5 21v-4.2h4.2"/>',
  masking: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  overwhelm: '<path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5"/>',
  innerRestlessness: '<path d="M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  structure: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="m3.5 6 1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17"/>',
  bigPicture: '<path d="m3 19 6-9 4 6 3-4 5 7z"/><circle cx="16.5" cy="6" r="2"/>',
};
