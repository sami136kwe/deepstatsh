/**
 * Starter books for local development: `npm run seed:demo`.
 *
 * A book has numbered ideas. Each idea is an original short story that puts you
 * inside the idea, then "what to remember", then one action. The characters are
 * invented and every sentence is written for this app: the ideas are inspired by
 * the book, they do not quote it and they do not replace reading it.
 *
 * English only for now; French versions are added later (the app falls back to
 * English when a book has no French yet).
 */

export type IdeaVersion = { title: string; story: string; body: string; action_step: string };

export type IdeaSeed = {
  position: number;
  difficulty: 1 | 2 | 3;
  en: IdeaVersion;
};

export type BookSeed = {
  slug: string;
  title: string;
  author: string;
  published_year: number;
  info_link: string;
  is_public_domain: boolean;
  is_featured: boolean;
  /** Slugs of main categories (topics). The first one is used as the idea category. */
  topics: string[];
  summary: { en: string };
  ideas: IdeaSeed[];
};

export const DEMO_BOOKS: BookSeed[] = [
  {
    slug: "the-power-of-now",
    title: "The Power of Now",
    author: "Eckhart Tolle",
    published_year: 1997,
    info_link: "https://openlibrary.org/search?q=the+power+of+now+eckhart+tolle",
    is_public_domain: false,
    is_featured: true,
    topics: ["mentalite-developpement", "psychologie"],
    summary: {
      en: "A guide to stepping out of the constant commentary in your head and into the only moment where life actually happens: this one. Eighteen short stories walk through how thoughts, time, old emotion and the body shape everyday stress, and what shifts when you stop feeding them.",
    },
    ideas: [
      {
        position: 1,
        difficulty: 1,
        en: {
          title: `Who is doing the thinking?`,
          story: `Priya has been standing on the platform at Gare Centrale for ten minutes, and her train is late again. The departure board might as well be blank. Her mind is back in a meeting room three days ago, replaying what her manager said about her report. The answer she should have given, the calm, perfectly worded one, plays first. Then comes what she will say next Monday, and then a harsher version for good measure. Her shoulders are tight, and her jaw aches. Halfway through the third version, a thought cuts in: "Look at you, doing it again." Silence, for a second. She is no longer inside the argument but standing beside it, watching it run like a radio nobody switched on. The train finally rolls in, and she notices that she has been clenching her coffee cup so hard that it has dented.`,
          body: `The moment you notice a thought, you are no longer completely inside it. Whatever is noticing is not the thinking itself, and that small gap is where you get a choice back.`,
          action_step: `When you catch yourself replaying something today, silently say "I'm thinking about..." and watch the thought for ten seconds.`,
        },
      },
      {
        position: 2,
        difficulty: 1,
        en: {
          title: `The only appointment you can keep`,
          story: `Tomás eats lunch at his desk every day, and every day his mind is already on the afternoon. Today it is a budget review at two, a call at three and a pile of emails he has promised himself to clear. He reaches for his sandwich and finds only crumbs and a wrapper. He cannot remember a single bite. It unsettles him more than he expected, because this is not the first time. The next day, he tries something different. He puts his phone face down, looks out of the window at the street and eats slowly, on purpose. The tomato is sharper than he remembered. The bread is still slightly warm from the café downstairs, and somewhere outside a delivery truck is beeping. It is the same sandwich, and for once he is actually there.`,
          body: `Your life only ever happens now. The past is a memory and the future is a picture, and you can only visit either of them from this moment. Coming back to it is a skill you can train.`,
          action_step: `Pick one routine today, like washing dishes or walking to the station, and do it paying full attention to what you see, hear and feel.`,
        },
      },
      {
        position: 3,
        difficulty: 2,
        en: {
          title: `An old hurt with its own appetite`,
          story: `Whenever her sister mentions the family house, Lena feels a heavy mood rush in, far bigger than the conversation deserves. It happened again on Sunday, during their weekly call. Her sister only asked whether they should repaint the porch, and within a minute Lena was bringing up a quarrel from fifteen years ago. She snapped, picked at the old grievance and ended the call drained and ashamed. This time, something shifts. Halfway through a sentence, she stops. "The old weight is here," she thinks, and she lets it sit in her chest without adding a single complaint. It rises, trembles a little and seems to look for something to hold on to. She gives it nothing. After a few slow breaths, it loosens its grip, and she hears her sister asking, gently, if she is still there.`,
          body: `Some reactions are bigger than the moment because they carry old pain, and that pain grows when you feed it with replays and complaints. Watching it instead often lets it loosen. If a feeling stays overwhelming, talk to someone you trust or a professional.`,
          action_step: `Next time a reaction feels bigger than the situation, name it ("the old weight is here") and watch it for one minute before you speak.`,
        },
      },
      {
        position: 4,
        difficulty: 2,
        en: {
          title: `Your résumé is not you`,
          story: `After the layoff, Marcus dreads one question above all others: "So, what do you do?" For eleven years, the answer came easily, and people nodded with respect. On Saturday, at a friend's housewarming party, he opens his mouth and finds nothing there. A woman holding a plate of olives waits politely. He ends up talking about the sourdough he has been learning to bake and the podcast about birds that he cannot stop recommending. She laughs, tells him about her failed attempt at growing tomatoes, and they spend half an hour comparing disasters. It is warmer than any conversation he had at work in years. Walking home under the streetlights, he realizes that nobody asked for his title the whole evening, and that he did not miss it once.`,
          body: `When your sense of self is stitched to a job title, a status or a strong opinion, losing any of them feels like losing yourself. You are the awareness that stands behind those labels, not the labels.`,
          action_step: `Introduce yourself today without your job title or any role. Say one thing you are curious about instead.`,
        },
      },
      {
        position: 5,
        difficulty: 2,
        en: {
          title: `Stop arguing with Tuesday`,
          story: `Aiko's flight is cancelled, and she spends twenty minutes at the airport counter explaining how unfair this is. She has a client dinner tomorrow, she says, and she booked this ticket weeks ago. The agent nods patiently and keeps typing. Behind her, the line is growing, and her voice is getting higher. Eventually Aiko takes a breath and says it out loud, to nobody in particular: "Okay. It's cancelled." Her shoulders drop. Something in her chest, which had been braced against reality, lets go. She asks the agent what her real options are, books the first morning flight and a hotel near the airport, and sends a short, calm message to her client. By dinner she has a plan, a decent pasta and far more energy than the arguing would have left her.`,
          body: `Accepting the moment is not approving of it or giving up. It stops the fight with something that has already happened, so your energy goes into the part you can still change.`,
          action_step: `Name one thing you are resisting today, say "this is how it is right now", then write one action you can take about it.`,
        },
      },
      {
        position: 6,
        difficulty: 1,
        en: {
          title: `Come back through your hands`,
          story: `Ten minutes before his presentation, Jonas feels his heart pounding while his mind races through everything that could go wrong. The slides might freeze. He might forget the opening line. Half the board will be sitting in that room. In the corridor, he plants both feet on the floor and turns his attention to his hands. They are cold, slightly tingling and heavier than he expected. The paper of his notes presses between his fingers, and a faint pulse beats in his thumb. A slow breath fills his chest and leaves again. The racing thoughts do not vanish, but they stop steering him. When the door opens and someone calls his name, he walks into the room steady, with his hands still warm from being noticed.`,
          body: `Your body is always in the present moment. Feeling your hands, your feet or your breath pulls attention out of the thinking and back into now, which is often the quickest way to settle.`,
          action_step: `Before your next stressful moment, spend thirty seconds feeling your hands: their temperature, any tingling, their weight.`,
        },
      },
      {
        position: 7,
        difficulty: 2,
        en: {
          title: `The problem that lives in tomorrow`,
          story: `At midnight, Sofia is wide awake, listing everything that could go wrong at Thursday's meeting: the client cancels, the slides fail, her voice shakes in front of everyone. Each scenario leads to a worse one, and her heart is racing as if the meeting were happening right now. Then she asks herself a plain question: "What is wrong right now, in this room?" She looks around. The bed is warm. The house is quiet, except for the hum of the fridge downstairs. Her phone is charging, and the window is slightly open to the cool night air. Nothing at all is wrong at this exact moment. The fear belongs to Thursday, and Thursday is not here yet. She turns off the light and, for the first time that night, her breathing slows.`,
          body: `Worry usually lives in the future and regret in the past. Asking what is wrong right now often gives an honest answer of "nothing", and when something is wrong, it shrinks into a next small step.`,
          action_step: `When you start worrying today, ask "What is wrong in this exact moment?" and write the answer in one line.`,
        },
      },
      {
        position: 8,
        difficulty: 3,
        en: {
          title: `The pause between two thoughts`,
          story: `Daniel sits on a bench in the park with his coffee going cold, trying to do nothing. It is harder than it sounds. A thought about email appears, then one about the weekend, then one about whether he is doing this correctly. Each fades in turn. Before the next one arrives, there is a tiny stretch where nothing is said inside his head, only the sound of a bird and the weight of the cup in his hands. It lasts a second. He tries to hold on to it, and loses it at once, so he stops trying and simply sits there. A few moments later, it returns by itself, softer than before. He does not catch it this time. He lets it come and go, and he feels strangely rested.`,
          body: `Between two thoughts there is a small gap of plain awareness. You cannot force it, but you can notice it, and noticing it tends to make it easier to find again.`,
          action_step: `Sit for two minutes with no goal except to watch for the quiet moment between two thoughts.`,
        },
      },
      {
        position: 9,
        difficulty: 2,
        en: {
          title: `The pain you carry from before`,
          story: `On Friday evening, Chen opens the door to his flat and feels a wave of heaviness. Nothing has happened. The kitchen is quiet and the lights are warm. Still, his chest tightens, and a familiar mood settles in, the same one he felt as a boy when his parents argued downstairs. He realizes that the old hurt has been living in him for years. It wakes up when he is tired, and it feeds on his thoughts about the past. This time, he does not follow the story. He sits on the sofa, feels the heaviness in his body and simply stays with it. After a few minutes, it softens and moves on.`,
          body: `Old emotional pain can stay in the body and wake up at random moments. When you feel it and do not feed it with stories, it loses strength.`,
          action_step: `Next time a heavy mood comes without a reason, stay with the feeling in your body for two minutes.`,
        },
      },
      {
        position: 10,
        difficulty: 2,
        en: {
          title: `Clock time and the time that hurts`,
          story: `Leila checks her watch while she waits for a meeting. Clock time is useful, and she needs it to arrive on time. Then she notices a second kind of time in her head. She is replaying a mistake from last month and fearing the next one. That kind of time does not help her at all. It only adds weight to a simple day. She decides to use the clock for appointments and to drop the rest. When the meeting begins, she is present, listening to every word, with nothing else on her mind.`,
          body: `You need clock time to plan your day. The time you spend living in old regrets and future fears only adds stress.`,
          action_step: `Use your calendar for plans today and notice each time your mind wanders into regret or worry.`,
        },
      },
      {
        position: 11,
        difficulty: 2,
        en: {
          title: `Waiting is a state of mind`,
          story: `The queue at the post office is long, and Omar feels his irritation grow. Somewhere else, he thinks, he would be doing something more useful. Then it dawns on him that he is not waiting for the clerk. What he wants is a better moment than this one. That habit follows him everywhere, in traffic, in lifts and on Monday mornings. So he tries something else. The floor tiles, the light from the window and the people around him all get his attention. The line moves at the same speed, but he no longer feels trapped inside it.`,
          body: `Impatience comes from wanting to be somewhere else. When you give your attention to the place you are in, waiting becomes lighter.`,
          action_step: `The next time you wait in a line, look closely at your surroundings instead of at your watch.`,
        },
      },
      {
        position: 12,
        difficulty: 2,
        en: {
          title: `The body as a doorway`,
          story: `Mina cannot sleep, and her thoughts run in circles. She stops following them and moves her attention into her hands. She feels a faint buzzing, a warmth and a slight pulse. Then she lets that feeling spread to her arms and her chest. It is as if her body is alive from the inside, humming quietly. The thoughts grow thin and distant. She does not fall asleep at once, but she feels calm, and she stays with that feeling until morning light touches the curtain.`,
          body: `Feeling the inside of your body anchors your attention in the present. It is a simple way to quiet a busy mind.`,
          action_step: `Close your eyes for one minute and feel the life inside your hands and feet.`,
        },
      },
      {
        position: 13,
        difficulty: 2,
        en: {
          title: `Love and the old pain in couples`,
          story: `Ana and Tom argue about a forgotten errand, and the argument grows far bigger than the errand. Each sees the other as the problem. Later, she realizes that her anger came from an old fear of being ignored. He admits that his silence came from an old fear of being blamed. Neither fear belonged to the other. They agree to name it aloud next time. When the pain-body wakes in either of them, they say so, and the evening stays gentle.`,
          body: `Many fights in close relationships come from old pain, not from the present moment. When both of you can name it, the argument loses its fuel.`,
          action_step: `When you feel an argument rising, say out loud, I think my old pain is speaking, and pause.`,
        },
      },
      {
        position: 14,
        difficulty: 3,
        en: {
          title: `Between happiness and unhappiness`,
          story: `Eli is thrilled by a promotion, and he feels certain that happiness has arrived. Two weeks later, the thrill has faded, and new worries have taken its place. He sees the pattern: joy and sadness swing like a pendulum, and each one needs the other. Underneath both, he discovers a steady calm that does not depend on events. It is quiet and always available. He stops chasing highs and fearing lows. He starts to rest in that deeper stillness, whatever the day brings.`,
          body: `Happiness that depends on events comes and goes. A calm presence underneath it stays when events change.`,
          action_step: `Next time you feel a strong high or low, notice the quiet space beneath it for ten seconds.`,
        },
      },
      {
        position: 15,
        difficulty: 3,
        en: {
          title: `Surrender is not giving up`,
          story: `A diagnosis hits Marta hard, and she fights the news with anger and fear. Then she tries something different. She accepts that this is what the present holds, and she asks what she can do within it. She books a second opinion and asks her family for help. The illness is not gone, but her energy is no longer wasted on arguing with it. She finds a surprising calm and a clearer mind. Surrender gave her strength for action, not an excuse to stop.`,
          body: `Surrender means accepting the present moment so that you can act without fighting reality. It frees energy for what you can do.`,
          action_step: `Name one situation you are resisting and write the next small action you can take within it.`,
        },
      },
      {
        position: 16,
        difficulty: 3,
        en: {
          title: `Work as presence`,
          story: `Raj dreads his Monday tasks, and they feel heavy. A colleague tells him a simple rule. Do each task as if you chose it. If you cannot, change it or leave it. Raj picks one report and gives it full attention for an hour. The work becomes almost enjoyable. Later, he sees which tasks truly drain him and talks to his manager. He had been carrying resentment about things he could simply change or accept.`,
          body: `You can do a task fully, change it or leave it. Resisting it while doing it drains your energy.`,
          action_step: `Choose one task today and do it with full attention, as if you had chosen it yourself.`,
        },
      },
      {
        position: 17,
        difficulty: 3,
        en: {
          title: `Silence and space`,
          story: `On a bus full of noise, Hana decides to listen beneath the sounds. First she hears the engine, voices and music. Then she notices the silence in between, the space that holds all the noise. It is always there. She had never listened to it before. For the rest of the ride, she rests her attention in that space. She steps off the bus feeling clear and lighter, as if she had slept.`,
          body: `Silence and space are always present beneath noise and activity. Resting attention there gives deep rest.`,
          action_step: `Listen for the silence between sounds for one minute today, wherever you are.`,
        },
      },
      {
        position: 18,
        difficulty: 3,
        en: {
          title: `The one who is aware`,
          story: `Late at night, Nico reviews the day and feels a stream of thoughts, moods and sensations. He asks himself a plain question: who is aware of all this? The thoughts pass, the moods change and the body ages. Yet the awareness that sees them stays the same, as it did when he was a child. He does not find an answer in words. He sits for a while in that quiet knowing. It feels like coming home.`,
          body: `Everything you experience changes, but the awareness that notices it stays. You can rest in that awareness at any time.`,
          action_step: `Before sleep, ask yourself who is aware of this moment, and rest in the quiet for one minute.`,
        },
      },
    ],
  },
];
