window.TECHPATH.domains.push({
  id: "backend",
  name: "Backend and Java",
  tagline: "Write the server logic, databases and APIs behind apps",
  keys: ["backend", "back end", "java", "spring", "spring boot", "software developer", "software development", "software engineer"],
  summary: "Backend developers write the server-side logic, databases and APIs that power apps. Java with Spring Boot is widely used in large companies and IT services firms.",
  roles: ["Junior Java Developer", "Associate Software Engineer", "Backend Developer", "Software Engineer Trainee"],
  skills: ["Core Java and OOP", "Data structures and algorithms", "SQL and MySQL", "Spring Boot and REST APIs", "Git", "Testing with JUnit", "Basic design patterns"],
  tools: ["IntelliJ IDEA or Eclipse", "Maven or Gradle", "Spring Boot", "MySQL", "Postman", "JUnit", "Git"],
  fit: "you like logic, clean code and making things work reliably behind the scenes.",
  timeline: "about 6 months at 1 to 2 hours a day",
  stages: [
    { name: "Core Java (weeks 1-6)", items: ["Syntax, loops, arrays and strings", "OOP: classes, inheritance and interfaces", "Collections framework", "Exceptions and file handling"] },
    { name: "DSA and SQL (weeks 7-12)", items: ["Arrays, linked lists, stacks, queues and hash maps", "Sorting, searching and recursion", "SQL: joins, indexes and transactions", "Solve around 100 easy to medium problems on HackerRank or LeetCode"] },
    { name: "Spring Boot (weeks 13-20)", items: ["Controllers, services and repositories", "JPA or Hibernate with MySQL", "Validation, error handling and JWT login", "Test with JUnit and Postman"] },
    { name: "Prove it (weeks 21-26)", items: ["2 REST API projects with documentation", "Deploy one of them", "Learn system design basics", "Apply for Java developer and trainee roles"] }
  ],
  concepts: [
    { q: "The four OOP pillars", keys: ["oop", "oops", "object oriented", "encapsulation", "inheritance", "polymorphism", "abstraction"],
      a: "**Encapsulation:** hide data behind methods. **Inheritance:** a class reuses another's code. **Polymorphism:** one method name behaves differently by object type (overloading and overriding). **Abstraction:** expose only what matters, using abstract classes and interfaces." },
    { q: "JDK vs JRE vs JVM", keys: ["jdk", "jre", "jvm"],
      a: "The **JVM** runs compiled Java bytecode. The **JRE** is the JVM plus the libraries needed to run programs. The **JDK** is the JRE plus development tools such as the compiler (javac)." },
    { q: "== vs equals()", keys: ["equals", "string pool"],
      a: "== compares references (is it the same object?). equals() compares content when a class overrides it, as String does. Always use equals() to compare strings." },
    { q: "ArrayList, LinkedList and HashMap", keys: ["arraylist", "linkedlist", "hashmap", "collections"],
      a: "ArrayList is backed by an array: fast access by index, slower inserts in the middle. LinkedList is quick to add or remove at the ends but slow to access by index. HashMap stores key-value pairs with average O(1) lookup using hashing." },
    { q: "What is Spring Boot?", keys: ["spring boot", "spring", "dependency injection", "autowired"],
      a: "Spring Boot is a Java framework that sets up a production-ready app with very little configuration. With **dependency injection**, Spring creates objects and hands them to the classes that need them, which keeps classes loosely coupled and easy to test." },
    { q: "ACID properties", keys: ["acid", "transaction", "transactions"],
      a: "ACID keeps database transactions safe: **Atomicity** (all steps or none), **Consistency** (rules stay valid), **Isolation** (transactions do not interfere) and **Durability** (committed data survives crashes).\nExample: a bank transfer must debit and credit together." },
    { q: "What is a database index?", keys: ["index", "indexes", "indexing"],
      a: "An index is a sorted structure on a column so lookups do not scan the whole table, like the index of a book. It speeds up reads but slows writes slightly and uses space, so index the columns you filter or join on." },
    { q: "What is SQL?", keys: ["sql", "mysql", "database", "databases"],
      a: "SQL is the language for relational databases such as MySQL. The core commands are SELECT, INSERT, UPDATE and DELETE.\nExample: `SELECT name FROM students WHERE marks > 80;`" },
    { q: "Checked vs unchecked exceptions", keys: ["exception", "exceptions", "checked exception", "try catch"],
      a: "Checked exceptions (like IOException) must be handled or declared. Unchecked exceptions (like NullPointerException) extend RuntimeException. Use try-catch-finally, or try-with-resources to close files automatically." }
  ],
  projects: [
    { level: "Beginner", title: "Student or library management in Java and MySQL",
      goal: "Build a console app with full create, read, update and delete.",
      tools: "Java, JDBC, MySQL",
      steps: ["Design two or three tables, for example students, courses and marks.", "Write Java classes for each entity.", "Connect to MySQL with JDBC and write the CRUD methods.", "Add a text menu so the user can choose actions.", "Handle errors properly and write setup steps in the README."],
      resume: "Developed a Java console application with MySQL using JDBC for full CRUD operations." },
    { level: "Intermediate", title: "Task manager REST API with Spring Boot",
      goal: "Build a proper API that a frontend or mobile app could use.",
      tools: "Spring Boot, JPA, MySQL, Postman, Swagger or OpenAPI",
      steps: ["Create a Spring Boot project and a Task entity.", "Add controller, service and repository layers.", "Validate input and return clear error messages.", "Test every endpoint in Postman and add a few JUnit tests.", "Document the API with Swagger and add the endpoints to your README."],
      resume: "Built and documented a RESTful API with Spring Boot, JPA and MySQL, with unit tests." },
    { level: "Advanced", title: "URL shortener or booking system with login",
      goal: "Add real-world features: authentication, roles and deployment.",
      tools: "Spring Boot, Spring Security with JWT, MySQL, Docker",
      steps: ["Add sign-up and login with hashed passwords and JWT tokens.", "Add roles such as user and admin.", "Add caching or pagination for speed.", "Package the app with Docker.", "Deploy it and write a clear README with the API list."],
      resume: "Implemented a secure Spring Boot service with JWT authentication, role-based access and Docker deployment." }
  ],
  certs: [
    { level: "Free", name: "HackerRank Skills Certification (Java, SQL, Problem Solving)", note: "Short, free skill tests that you can add to your resume." },
    { level: "Core", name: "Oracle Certified Professional: Java SE Developer", note: "The main Java certification." },
    { level: "Also useful", name: "AWS Certified Cloud Practitioner", note: "Shows you understand where your app will run." },
    { level: "Tip", name: "Projects and problem solving", note: "Interviews for Java roles test coding and DSA, so regular practice matters most." }
  ],
  jokes: [
    "Why do Java developers wear glasses? Because they don't C#.",
    "Java developers do not have a null problem. They have a NullPointerException.",
    "Spring developers do not write names, they write sentences, like AbstractSingletonProxyFactoryBean.",
    "How many Java developers does it take to change a light bulb? None, that is a hardware problem."
  ]
});
