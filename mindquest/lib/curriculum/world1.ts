import type { World, Lesson } from "./types";

// World 1: Understanding Your Mind
// Framework: Psychoeducation. Foundational mental health literacy.
// Each lesson: 2-3 exercises + real-life application. Difficulty drives XP.
// NOTE: This content is educational only. Not reviewed by a Clinical Advisory Board.

const lessons: Lesson[] = [
  {
    id: "w1-l1",
    worldId: "w1",
    index: 1,
    title: "Welcome to Your Mind",
    intro:
      "Mental health is something everyone has — like physical health. Today we'll start by understanding what it actually means.",
    difficulty: 1,
    exercises: [
      {
        kind: "mc",
        prompt: "Which statement about mental health is most accurate?",
        options: [
          "Mental health only matters when you are diagnosed with something.",
          "Mental health is something every person has, and it changes over time.",
          "Mental health is the same as being happy all the time.",
          "Mental health is fixed — you either have it or you don't.",
        ],
        correctIndex: 1,
        feedback:
          "Mental health exists on a spectrum and shifts day to day, just like physical health.",
      },
      {
        kind: "reframe",
        prompt:
          "Rewrite this thought into something kinder and more accurate.",
        unhelpfulThought: "I shouldn't feel anxious. Something is wrong with me.",
        template: "Feeling anxious sometimes is ____. It doesn't mean ____.",
        acceptableAnswers: ["normal", "human", "okay", "common"],
        example:
          "Feeling anxious sometimes is normal. It doesn't mean something is broken in me.",
      },
    ],
    realLifeApplication:
      "Today, when you notice an emotion, just name it silently: 'this is stress', 'this is calm'. Nothing more.",
  },

  {
    id: "w1-l2",
    worldId: "w1",
    index: 2,
    title: "Emotions 101",
    intro:
      "Most emotions can be sorted into a few families. Naming them clearly is the first skill of emotional regulation.",
    difficulty: 1,
    exercises: [
      {
        kind: "dragdrop",
        prompt: "Sort each feeling into the right family.",
        buckets: [
          { id: "joy", label: "Joy" },
          { id: "fear", label: "Fear" },
          { id: "sad", label: "Sadness" },
          { id: "anger", label: "Anger" },
        ],
        items: [
          { id: "i1", label: "Excited", bucketId: "joy" },
          { id: "i2", label: "Anxious", bucketId: "fear" },
          { id: "i3", label: "Lonely", bucketId: "sad" },
          { id: "i4", label: "Frustrated", bucketId: "anger" },
          { id: "i5", label: "Content", bucketId: "joy" },
          { id: "i6", label: "Worried", bucketId: "fear" },
          { id: "i7", label: "Disappointed", bucketId: "sad" },
          { id: "i8", label: "Irritated", bucketId: "anger" },
        ],
      },
      {
        kind: "mc",
        prompt: "Why does naming an emotion help?",
        options: [
          "It makes the emotion disappear immediately.",
          "It creates a small gap between you and the feeling so you can choose how to respond.",
          "It proves the emotion is irrational.",
          "It hides the emotion from others.",
        ],
        correctIndex: 1,
        feedback:
          "Research calls this 'affect labeling' — naming reduces emotional intensity.",
      },
    ],
    realLifeApplication:
      "Three times today, pause and finish this sentence in your head: 'Right now I'm feeling ____.'",
  },

  {
    id: "w1-l3",
    worldId: "w1",
    index: 3,
    title: "The Mind-Body Link",
    intro:
      "Emotions live in your body too. Tight shoulders, shallow breath, a racing heart — these are emotional signals as much as physical ones.",
    difficulty: 1,
    exercises: [
      {
        kind: "mc",
        prompt: "Which physical sensation is commonly linked with anxiety?",
        options: [
          "Heavy limbs and slow thoughts.",
          "Tight chest, shallow breathing, racing heart.",
          "Warmth and steady breath.",
          "Numbness in the toes only.",
        ],
        correctIndex: 1,
        feedback:
          "Anxiety often activates the sympathetic nervous system — chest tightness and shallow breath are classic signs.",
      },
      {
        kind: "breathing",
        prompt:
          "Try a short calming breath. Inhale 4, exhale 6. Slower exhales nudge your body toward 'rest and digest'.",
        inhale: 4,
        hold: 0,
        exhale: 6,
        holdEmpty: 0,
        cycles: 5,
      },
    ],
    realLifeApplication:
      "When you next feel stressed, place one hand on your chest. Notice three breaths. That's the whole exercise.",
  },

  {
    id: "w1-l4",
    worldId: "w1",
    index: 4,
    title: "Thoughts vs. Facts",
    intro:
      "Your mind produces thousands of thoughts a day. Some are accurate. Many are not. Learning the difference is a superpower.",
    difficulty: 2,
    exercises: [
      {
        kind: "mc",
        prompt: "Which of these is a thought (an interpretation), not a fact?",
        options: [
          "My friend hasn't replied to my text in two days.",
          "They must be angry with me.",
          "The weather is rainy today.",
          "I had cereal for breakfast.",
        ],
        correctIndex: 1,
        feedback:
          "The first option is observable; the second is a story your mind invented to explain it.",
      },
      {
        kind: "reframe",
        prompt:
          "Rewrite this thought as a more neutral observation. What's the verifiable fact?",
        unhelpfulThought: "My boss didn't smile at me, so I must be in trouble.",
        template: "What I actually observed: ____. A different explanation could be: ____.",
        acceptableAnswers: ["didn", "smile", "busy", "tired", "distracted", "preoccupied"],
        example:
          "What I observed: my boss didn't smile. A different explanation: she might be tired or focused on something.",
      },
    ],
    realLifeApplication:
      "Pick one stressful thought today. Ask: 'What did I actually see, hear, or do?' Separate the fact from the story.",
  },

  {
    id: "w1-l5",
    worldId: "w1",
    index: 5,
    title: "Box Breathing",
    intro:
      "Box breathing is used by Navy SEALs and ER nurses. Four equal sides: in, hold, out, hold. Simple, portable, effective.",
    difficulty: 2,
    exercises: [
      {
        kind: "breathing",
        prompt: "Three rounds of 4-4-4-4 box breathing.",
        inhale: 4,
        hold: 4,
        exhale: 4,
        holdEmpty: 4,
        cycles: 3,
      },
      {
        kind: "mc",
        prompt: "Why does box breathing help in a stressful moment?",
        options: [
          "It distracts you so you forget the problem.",
          "It slows your breath and gives the nervous system a steady rhythm to follow.",
          "It releases adrenaline.",
          "It works only if you do it for thirty minutes.",
        ],
        correctIndex: 1,
        feedback:
          "A slow, steady rhythm signals safety to your nervous system within a minute or two.",
      },
    ],
    realLifeApplication:
      "Next time you feel a spike of stress (a tough email, a hard call), do one round of 4-4-4-4 before responding.",
  },

  {
    id: "w1-l6",
    worldId: "w1",
    index: 6,
    title: "Grounding: 5-4-3-2-1",
    intro:
      "When your mind is spinning, your senses can be an anchor. The 5-4-3-2-1 technique brings you back into the present in under a minute.",
    difficulty: 2,
    exercises: [
      {
        kind: "dragdrop",
        prompt:
          "Match each grounding step to the right sense.",
        buckets: [
          { id: "see", label: "See (5)" },
          { id: "touch", label: "Touch (4)" },
          { id: "hear", label: "Hear (3)" },
          { id: "smell", label: "Smell (2)" },
          { id: "taste", label: "Taste (1)" },
        ],
        items: [
          { id: "g1", label: "A book on the shelf", bucketId: "see" },
          { id: "g2", label: "The fabric of your sleeve", bucketId: "touch" },
          { id: "g3", label: "A bird outside", bucketId: "hear" },
          { id: "g4", label: "Fresh coffee", bucketId: "smell" },
          { id: "g5", label: "Mint gum", bucketId: "taste" },
        ],
      },
      {
        kind: "audio",
        prompt:
          "Press play and follow Sage's voice through one round of 5-4-3-2-1.",
        audioSrc: "/audio/meditation-placeholder.wav",
        durationSec: 90,
        reflectionPrompt:
          "After the exercise, what's one thing you noticed that you hadn't a minute ago?",
      },
    ],
    realLifeApplication:
      "Next time your thoughts feel loud, name 5 things you see, 4 you can touch, 3 you hear. Stop there if that's enough.",
  },

  {
    id: "w1-l7",
    worldId: "w1",
    index: 7,
    title: "Naming Hard Feelings",
    intro:
      "Some emotions are harder to sit with than others. Naming them gently — without judgment — is the start of letting them move through.",
    difficulty: 2,
    sensitive: true,
    contentWarning:
      "This lesson briefly discusses grief, loss, and difficult emotions. If today is not the day for this, you can come back any time.",
    exercises: [
      {
        kind: "mc",
        prompt: "Which response to grief is most supported by research?",
        options: [
          "Suppress it until it goes away on its own.",
          "Allow yourself to feel it in waves, without forcing a timeline.",
          "Replace sadness with positive thinking immediately.",
          "Avoid anything that reminds you of the loss permanently.",
        ],
        correctIndex: 1,
        feedback:
          "Grief moves in waves. Trying to suppress or rush it tends to prolong it.",
      },
      {
        kind: "reframe",
        prompt: "Rewrite this thought with more self-compassion.",
        unhelpfulThought: "I should be over this by now.",
        template:
          "Grief doesn't follow a ____. It's okay if I still feel this; I can be patient with ____.",
        acceptableAnswers: ["schedule", "timeline", "myself", "me"],
        example:
          "Grief doesn't follow a schedule. It's okay if I still feel this; I can be patient with myself.",
      },
    ],
    realLifeApplication:
      "If a hard feeling shows up today, try saying to yourself: 'This is here right now. I can be with it for one breath.'",
  },

  {
    id: "w1-l8",
    worldId: "w1",
    index: 8,
    title: "Self-Talk Snapshot",
    intro:
      "The voice in your head is talking all day. Noticing what it says — and how it says it — is the start of changing the relationship.",
    difficulty: 2,
    exercises: [
      {
        kind: "reframe",
        prompt:
          "Soften this inner-critic line into something you'd say to a friend.",
        unhelpfulThought: "I'm so stupid for forgetting that.",
        template: "Forgetting one thing doesn't make me ____. A friend would say: ____.",
        acceptableAnswers: ["stupid", "dumb", "broken", "everyone", "happens"],
        example:
          "Forgetting one thing doesn't make me stupid. A friend would say: it happens to everyone.",
      },
      {
        kind: "reframe",
        prompt: "Try this one too.",
        unhelpfulThought: "Everyone else has it together except me.",
        template:
          "I'm comparing my ____ to other people's ____. Most people feel this way sometimes.",
        acceptableAnswers: ["inside", "insides", "outside", "outsides", "highlights"],
        example:
          "I'm comparing my insides to other people's outsides. Most people feel this way sometimes.",
      },
    ],
    realLifeApplication:
      "Once today, catch a thought aimed at yourself. Ask: 'Would I say this to someone I love?' If not, try a kinder version.",
  },

  {
    id: "w1-l9",
    worldId: "w1",
    index: 9,
    title: "The Stress Response",
    intro:
      "Your body has an ancient alarm system: fight, flight, or freeze. Knowing which one you tend toward is the first step to working with it.",
    difficulty: 2,
    exercises: [
      {
        kind: "mc",
        prompt: "Which is a 'freeze' response to stress?",
        options: [
          "Snapping at a coworker.",
          "Going for a long run to burn off energy.",
          "Feeling stuck, unable to make any decision.",
          "Calling a friend to vent.",
        ],
        correctIndex: 2,
        feedback:
          "Freeze shows up as numbness, dissociation, or being unable to act — a third nervous-system response alongside fight and flight.",
      },
      {
        kind: "breathing",
        prompt:
          "A 4-7-8 breath helps signal safety. Inhale 4, hold 7, exhale 8.",
        inhale: 4,
        hold: 7,
        exhale: 8,
        holdEmpty: 0,
        cycles: 3,
      },
    ],
    realLifeApplication:
      "Notice today: when you feel stress, do you tend to push harder (fight), avoid (flight), or shut down (freeze)? No judgment — just notice.",
  },

  {
    id: "w1-l10",
    worldId: "w1",
    index: 10,
    title: "Building a Daily Habit",
    intro:
      "Mental fitness, like physical fitness, comes from small daily reps — not occasional heroics. Let's design yours.",
    difficulty: 2,
    exercises: [
      {
        kind: "mc",
        prompt: "Which strategy makes a new habit most likely to stick?",
        options: [
          "Set an ambitious daily goal that requires major willpower.",
          "Attach the new habit to an existing routine and start tiny.",
          "Wait until you feel highly motivated.",
          "Tell no one about it.",
        ],
        correctIndex: 1,
        feedback:
          "'Habit stacking' (after I [existing habit], I will [new habit]) plus a tiny first step is the most reliable formula.",
      },
      {
        kind: "reframe",
        prompt: "Design a habit stack for your MindQuest practice.",
        unhelpfulThought: "I'll do a lesson 'whenever I have time'.",
        template: "After I ____, I'll open MindQuest for ____ minutes.",
        acceptableAnswers: ["brush", "coffee", "lunch", "dinner", "wake", "morning", "shower", "5", "3", "two", "three", "five"],
        example: "After I pour my morning coffee, I'll open MindQuest for 5 minutes.",
      },
    ],
    realLifeApplication:
      "Set your daily reminder (or update it) to the moment in your routine where this lesson plan fits naturally.",
  },

  {
    id: "w1-l11",
    worldId: "w1",
    index: 11,
    title: "Audio: Body Scan",
    intro:
      "A short guided body scan. Nothing to fix, nothing to achieve — just notice. If your mind wanders, that's expected.",
    difficulty: 3,
    exercises: [
      {
        kind: "audio",
        prompt: "Press play. Follow along, or simply rest.",
        audioSrc: "/audio/meditation-placeholder.wav",
        durationSec: 180,
        reflectionPrompt:
          "Where in your body did you notice the most sensation? Anywhere that felt calmer at the end?",
      },
      {
        kind: "mc",
        prompt: "What's the goal of a body scan?",
        options: [
          "To force your body to relax.",
          "To notice what's there, without trying to change it.",
          "To diagnose physical problems.",
          "To stop all thoughts from arising.",
        ],
        correctIndex: 1,
        feedback:
          "Body scans build the skill of non-judgmental awareness. Relaxation is a side effect, not the target.",
      },
    ],
    realLifeApplication:
      "Tonight, take 60 seconds before sleep to scan from head to toes. No goal — just notice.",
  },

  {
    id: "w1-l12",
    worldId: "w1",
    index: 12,
    title: "World 1 Capstone",
    intro:
      "You've covered a lot. Let's tie it together — and you'll earn a Mindfulness Shield for protecting your streak on a hard day.",
    difficulty: 3,
    grantsShield: true,
    exercises: [
      {
        kind: "mc",
        prompt:
          "It's 9pm. You feel a wave of anxiety about tomorrow. Based on what you've learned, what's a reasonable first move?",
        options: [
          "Push the feeling away and force yourself to sleep.",
          "Take a few slow breaths and name what you're feeling.",
          "Spend an hour analyzing every possible thing that could go wrong.",
          "Wait for the feeling to escalate before doing anything.",
        ],
        correctIndex: 1,
        feedback:
          "Slow breath + naming = two of the most well-researched first-line tools for in-the-moment anxiety.",
      },
      {
        kind: "dragdrop",
        prompt: "Match each tool to the situation it helps most with.",
        buckets: [
          { id: "panic", label: "Panic / racing heart" },
          { id: "rumination", label: "Rumination / spiraling thoughts" },
          { id: "selfcrit", label: "Harsh self-talk" },
          { id: "overwhelm", label: "Feeling overwhelmed by feelings" },
        ],
        items: [
          { id: "c1", label: "4-7-8 breath", bucketId: "panic" },
          { id: "c2", label: "Thoughts-vs-facts check", bucketId: "rumination" },
          { id: "c3", label: "'Would I say this to a friend?'", bucketId: "selfcrit" },
          { id: "c4", label: "5-4-3-2-1 grounding", bucketId: "overwhelm" },
        ],
      },
      {
        kind: "reframe",
        prompt:
          "Write a personal motto for your practice — something you'd want to remember on a hard day.",
        unhelpfulThought:
          "I have to feel better right now or this isn't working.",
        template:
          "My job today isn't to feel ____ — it's to ____.",
        acceptableAnswers: [
          "better",
          "great",
          "perfect",
          "show",
          "practice",
          "show up",
          "be kind",
          "try",
          "notice",
        ],
        example:
          "My job today isn't to feel great — it's to show up for five minutes.",
      },
    ],
    realLifeApplication:
      "You've completed World 1. Your Mindfulness Shield is in your inventory — use it on a day when life makes daily practice hard.",
  },
];

export const world1: World = {
  id: "w1",
  title: "Understanding Your Mind",
  framework: "Psychoeducation",
  description:
    "Build a foundation of mental health literacy: emotions, the mind-body link, and your first toolkit.",
  lessons,
};

export const worlds: World[] = [world1];

export function findLesson(lessonId: string): Lesson | null {
  for (const w of worlds) {
    const found = w.lessons.find((l) => l.id === lessonId);
    if (found) return found;
  }
  return null;
}

export function findWorld(worldId: string): World | null {
  return worlds.find((w) => w.id === worldId) ?? null;
}
