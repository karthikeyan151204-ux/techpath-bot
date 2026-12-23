window.TECHPATH.domains.push({
  id: "integration",
  name: "API and Integration (MuleSoft)",
  tagline: "Make different systems share data through APIs",
  keys: ["mulesoft", "integration", "integrations", "dataweave", "anypoint", "api development", "api developer", "integration developer"],
  summary: "Integration developers connect different systems, such as databases, cloud apps and older software, so data flows between them. They do it by building and managing APIs. MuleSoft's Anypoint Platform is one of the leading tools.",
  roles: ["Junior MuleSoft Developer", "Integration Developer", "API Developer", "Integration Support Engineer"],
  skills: ["REST APIs and HTTP", "JSON and XML", "DataWeave (MuleSoft's transformation language)", "API design with RAML or OpenAPI", "Error handling and retries", "Security basics: OAuth and API keys", "SQL"],
  tools: ["Anypoint Studio", "Anypoint Platform: Exchange, API Manager, Runtime Manager", "Postman", "MUnit for testing", "Git"],
  fit: "you like solving puzzles about how systems talk to each other.",
  timeline: "about 4 months at 1 to 2 hours a day",
  stages: [
    { name: "Foundations (weeks 1-4)", items: ["HTTP and REST", "JSON and XML", "SQL basics", "What an API is, and API-led connectivity"] },
    { name: "MuleSoft core (weeks 5-9)", items: ["Anypoint Studio and flows", "HTTP and Database connectors", "DataWeave transformations", "Error handling"] },
    { name: "The API lifecycle (weeks 10-14)", items: ["Design an API in RAML or OpenAPI", "Exchange and API Manager policies", "Deploy to CloudHub", "Test with Postman and MUnit"] },
    { name: "Prove it (weeks 15-18)", items: ["2 integration projects on GitHub", "Prepare for the MuleSoft Developer Level 1 exam", "Write each project up with a flow diagram", "Apply for MuleSoft and integration roles"] }
  ],
  concepts: [
    { q: "What is API-led connectivity?", keys: ["api led connectivity", "api led", "system api", "process api", "experience api"],
      a: "MuleSoft organises APIs in three layers: **System APIs** unlock data in core systems, **Process APIs** combine and orchestrate that data, and **Experience APIs** shape it for each app or channel. The layers make parts reusable." },
    { q: "What is DataWeave?", keys: ["dataweave"],
      a: "DataWeave is MuleSoft's expression language for transforming data between formats such as JSON, XML and CSV.\nExample: `payload map (item) -> { name: item.name }`" },
    { q: "Flow, sub-flow and private flow", keys: ["flow", "flows", "subflow", "sub flow", "private flow"],
      a: "A **flow** starts with an event source, such as an HTTP listener, followed by processors. A **sub-flow** has no source and runs inside another flow to reuse logic. A **private flow** also has no source, but it has its own error handling." },
    { q: "Error handling in Mule 4", keys: ["error handling", "on error continue", "on error propagate", "try scope"],
      a: "**On Error Continue** catches the error and lets the flow finish normally. **On Error Propagate** handles the error and then passes it back to the caller. A **Try scope** lets you handle errors around just a few steps." },
    { q: "REST vs SOAP", keys: ["soap", "rest vs soap", "wsdl"],
      a: "REST uses simple HTTP methods and usually JSON, so it is light and popular. SOAP uses XML envelopes with a strict contract (WSDL) and built-in standards for security, so older enterprise systems still use it." },
    { q: "API keys, OAuth and JWT", keys: ["oauth", "api key", "jwt", "authentication"],
      a: "An **API key** is a simple secret that identifies the caller. **OAuth 2.0** lets a user give limited access using tokens without sharing a password. A **JWT** is a signed token that carries claims. In MuleSoft you apply these with API Manager policies." },
    { q: "HTTP status codes", keys: ["status code", "status codes"],
      a: "2xx means success (200 OK, 201 Created). 3xx means redirect. 4xx means the client made a mistake (400 Bad Request, 401 Unauthorized, 404 Not Found). 5xx means the server failed (500, 503)." }
  ],
  projects: [
    { level: "Beginner", title: "Students API backed by a database",
      goal: "Expose database records as a REST endpoint.",
      tools: "Anypoint Studio, HTTP listener, Database connector, MySQL, Postman",
      steps: ["Create a students table in MySQL.", "Build a flow with an HTTP listener for GET /students.", "Read the rows with the Database connector.", "Transform the result to JSON with DataWeave.", "Test in Postman and export the project to GitHub."],
      resume: "Built a MuleSoft REST API that exposes MySQL data as JSON using DataWeave." },
    { level: "Intermediate", title: "Education system REST API",
      goal: "Build a complete CRUD API for students and courses with a proper specification.",
      tools: "Anypoint Studio, RAML or OpenAPI, MUnit, Postman, CloudHub trial",
      steps: ["Design the API in RAML or OpenAPI: resources, methods and examples.", "Generate the flows from the specification.", "Implement create, read, update and delete against the database.", "Add error handling that returns clear status codes.", "Write MUnit tests and deploy to a CloudHub trial."],
      resume: "Designed, built and tested a CRUD REST API in MuleSoft from a RAML specification, with MUnit tests." },
    { level: "Advanced", title: "Multi-system integration",
      goal: "Combine data from several sources and deliver it reliably.",
      tools: "MuleSoft, a public REST API, MySQL, email or SFTP connector",
      steps: ["Call a public REST API and read the response.", "Join it with records from your database.", "Transform the result to CSV and send it by email or SFTP.", "Add retries and logging so failures are visible.", "Split it into System, Process and Experience APIs, and apply a policy in API Manager."],
      resume: "Implemented a layered, API-led integration combining a public API and a database, with retries and logging." }
  ],
  certs: [
    { level: "Start here", name: "MuleSoft Certified Developer - Level 1 (Mule 4)", note: "The main entry certification for MuleSoft developers." },
    { level: "Free learning", name: "MuleSoft training on Trailhead and the MuleSoft training site", note: "Free learning paths for Anypoint Platform." },
    { level: "Later", name: "MuleSoft Certified Integration Architect - Level 1", note: "For people with real project experience." },
    { level: "Tip", name: "Your own project", note: "An API you built from specification to deployment shows more than a certificate alone." }
  ],
  jokes: [
    "Why did the API break up with the database? Too many requests, and no commitment.",
    "An integration developer's love language is 200 OK.",
    "XML and JSON walked into a bar. XML complained about the tags. JSON said: \"Let's keep it simple.\"",
    "Integration is easy: you just make two systems that were never meant to talk to each other become best friends."
  ]
});
