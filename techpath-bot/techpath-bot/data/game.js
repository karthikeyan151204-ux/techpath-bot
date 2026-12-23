window.TECHPATH.domains.push({
  id: "game",
  name: "Game Development",
  tagline: "Build games with Unity and Unreal Engine",
  keys: ["game", "games", "game development", "game dev", "game developer", "unity", "unreal", "unreal engine", "ar vr", "vr", "blender"],
  summary: "Game developers build the code, tools and systems behind games, using engines such as Unity (C#) and Unreal Engine (C++ and Blueprints). The same skills also lead to AR and VR work.",
  roles: ["Junior Gameplay Programmer", "Unity Developer", "AR/VR Developer", "Technical Artist (junior)", "Game QA Tester (a common way in)"],
  skills: ["C# or C++", "Maths: vectors and basic physics", "The game loop and engine basics", "3D concepts", "Git", "Performance basics", "Teamwork in game jams"],
  tools: ["Unity", "Unreal Engine", "Blender", "Visual Studio or Rider", "Git", "itch.io"],
  fit: "you like building things you can play, and you do not mind that the last 10% of a game takes half the time.",
  timeline: "about 6 months at 1 to 2 hours a day",
  stages: [
    { name: "Foundations (weeks 1-6)", items: ["C# basics", "The Unity interface", "GameObjects, components and prefabs", "Vectors and transforms"] },
    { name: "First games (weeks 7-12)", items: ["Input, movement and collisions", "UI, score and game states", "Audio and animation", "Finish 2 tiny games"] },
    { name: "Going deeper (weeks 13-20)", items: ["Physics and raycasts", "Simple enemy AI and NavMesh", "ScriptableObjects and design patterns", "Optimisation, and a first try at Unreal Blueprints"] },
    { name: "Prove it (weeks 21-26)", items: ["Join a game jam", "Polish one game and make a short trailer", "Publish on itch.io", "Apply, and try AR/VR demos as an extra"] }
  ],
  concepts: [
    { q: "What is the game loop?", keys: ["game loop", "update", "fixedupdate", "fixed update", "frame"],
      a: "A game repeats a loop many times a second: read input, update the game state, draw a frame. In Unity, Update() runs every frame, while FixedUpdate() runs at fixed time steps and is used for physics." },
    { q: "GameObjects, components and prefabs", keys: ["gameobject", "component", "prefab", "prefabs"],
      a: "In Unity everything in a scene is a GameObject. Behaviour comes from components attached to it, such as Transform, Rigidbody and your own scripts. A prefab is a saved GameObject template you can reuse many times." },
    { q: "Vectors in games", keys: ["vector", "vectors", "dot product", "normalize"],
      a: "A vector stores a direction and a length, such as movement or velocity. Normalising makes its length 1, so you can control direction and speed separately.\nThe dot product shows how much two directions agree, for example whether an enemy is in front of the player." },
    { q: "Rigidbody and colliders", keys: ["rigidbody", "collider", "collision", "physics"],
      a: "A collider defines the shape used for collisions. A Rigidbody lets the physics engine move the object with forces and gravity. A trigger collider detects overlaps without blocking movement." },
    { q: "Unity vs Unreal", keys: ["unity vs unreal", "unreal", "unity"],
      a: "Unity uses C# and is popular for mobile, 2D and indie games, and also for AR and VR. Unreal Engine uses C++ and Blueprint visual scripting and is known for high-end 3D graphics. Beginners often start with Unity." },
    { q: "What is deltaTime?", keys: ["delta time", "deltatime"],
      a: "Time.deltaTime is the time since the last frame. Multiplying movement by it keeps speed the same on fast and slow computers:\n`position += speed * Time.deltaTime`" },
    { q: "What is object pooling?", keys: ["object pooling", "pooling"],
      a: "Creating and destroying many objects, such as bullets, is slow and triggers garbage collection. Object pooling reuses a set of pre-created objects by switching them on and off." }
  ],
  projects: [
    { level: "Beginner", title: "Collect-the-coins 2D game",
      goal: "Finish a complete tiny game with a start and an end.",
      tools: "Unity, C#",
      steps: ["Create a 2D project and a player that moves with the keyboard.", "Add coins as triggers that increase a score.", "Show the score with a UI text.", "Add a win or lose screen and a restart button.", "Build it for WebGL and put it on itch.io."],
      resume: "Designed and released a 2D Unity game with player movement, scoring and game states." },
    { level: "Intermediate", title: "Endless runner or top-down shooter",
      goal: "Add spawning, enemies, health and a high score.",
      tools: "Unity, C#, object pooling, PlayerPrefs",
      steps: ["Build the player controller and camera.", "Create a spawner for obstacles or enemies.", "Add health, damage and sound effects.", "Use object pooling for bullets or obstacles.", "Save the high score with PlayerPrefs and record a short gameplay clip."],
      resume: "Developed a Unity arcade game with enemy spawning, object pooling and persistent high scores." },
    { level: "Advanced", title: "3D mini game with AI and levels",
      goal: "Show gameplay systems that studios look for.",
      tools: "Unity, NavMesh, ScriptableObjects",
      steps: ["Build a 3D player controller with a third-person camera.", "Create enemies that patrol, chase and attack using a simple state machine and NavMesh.", "Add two levels and a save system.", "Optimise: check the profiler and fix the slowest parts.", "Publish a build with a trailer and a clear README."],
      resume: "Built a 3D Unity game with NavMesh-based enemy AI, multiple levels and a save system." }
  ],
  certs: [
    { level: "Start here", name: "Unity Certified User (Programmer or Artist)", note: "Entry-level credential from Unity." },
    { level: "Core", name: "Unity Certified Professional: Programmer", note: "For developers with some real project experience." },
    { level: "Free learning", name: "Unity Learn pathways and the Epic Developer Community Unreal courses", note: "Free, structured learning, including the Junior Programmer pathway for Unity." },
    { level: "Tip", name: "Portfolio and game jams", note: "Playable games and jam entries count for more than certificates in this field." }
  ],
  jokes: [
    "Why did the game developer quit? He lost his level of motivation.",
    "A QA tester orders 1 beer, 0 beers, -1 beers and a lizard. Then a real customer asks where the bathroom is, and the bar catches fire.",
    "Game development: the first 90% of the project takes 90% of the time, and the last 10% takes the other 90%.",
    "My game has realistic physics. The character fell through the floor and then explained gravity."
  ]
});
