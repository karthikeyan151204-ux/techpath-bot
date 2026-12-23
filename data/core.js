/*
  TechPath Bot: shared data.
  Each domain lives in its own file (data/cloud.js and so on) and adds itself to TECHPATH.domains.
  Keys must be lowercase with no punctuation (apostrophes removed, "ci/cd" is written "ci cd").
*/
window.TECHPATH = {
  domains: [],

  generalJokes: [
    "There are 10 types of people in the world: those who understand binary and those who don't.",
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "A SQL query walks into a bar, walks up to two tables and asks: \"Can I join you?\"",
    "Why did the developer go broke? He used up all his cache.",
    "Debugging: being the detective in a crime movie where you are also the murderer."
  ],

  // Questions for "Help me choose". Each option adds points to some domains.
  choose: [
    { q: "Which of these sounds like the most fun?", options: [
      { label: "Building apps and websites people use", score: { web: 2, backend: 2, game: 1 } },
      { label: "Setting up servers and keeping systems running", score: { cloud: 2, devops: 2, networking: 1 } },
      { label: "Finding weak spots and protecting systems", score: { security: 3, networking: 1 } },
      { label: "Finding patterns in data and teaching computers", score: { dataai: 3 } },
      { label: "Making gadgets, games or connected devices", score: { iot: 2, game: 2 } }
    ] },
    { q: "How do you like to work?", options: [
      { label: "I like seeing visual results quickly", score: { web: 2, game: 2 } },
      { label: "I like logic puzzles and problem solving", score: { backend: 2, dataai: 1, security: 1 } },
      { label: "I like connecting different systems together", score: { integration: 3, networking: 1, cloud: 1 } },
      { label: "I like working hands-on with real devices", score: { iot: 3, networking: 2 } },
      { label: "I like automating boring, repeated work", score: { devops: 3, cloud: 1 } }
    ] },
    { q: "Which tools sound the most interesting?", options: [
      { label: "Browser, JavaScript and design", score: { web: 3 } },
      { label: "Linux terminal and containers", score: { devops: 3, cloud: 1, security: 1 } },
      { label: "AWS or Azure consoles", score: { cloud: 3 } },
      { label: "Python and notebooks", score: { dataai: 3 } },
      { label: "Java and databases", score: { backend: 2, integration: 1 } },
      { label: "Wireshark, routers and switches", score: { networking: 3, security: 1 } }
    ] },
    { q: "What do you already know a little?", options: [
      { label: "Java and MySQL", score: { backend: 2, integration: 2 } },
      { label: "HTML and CSS", score: { web: 2 } },
      { label: "Networking basics", score: { networking: 2, security: 1, cloud: 1 } },
      { label: "AWS basics", score: { cloud: 2, devops: 1 } },
      { label: "Python", score: { dataai: 2, security: 1, devops: 1 } },
      { label: "Unity or Unreal Engine", score: { game: 3 } }
    ] }
  ]
};
