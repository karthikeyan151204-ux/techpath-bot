window.TECHPATH.domains.push({
  id: "devops",
  name: "DevOps",
  tagline: "Automate how software is built, tested and released",
  keys: ["devops", "docker", "kubernetes", "k8s", "terraform", "ci cd", "jenkins", "sre", "github actions"],
  summary: "DevOps engineers connect development and operations. They automate building, testing, deploying and monitoring software so releases are fast and reliable.",
  roles: ["Junior DevOps Engineer", "Build and Release Engineer", "Cloud or DevOps Trainee", "Site Reliability Engineer (later)"],
  skills: ["Linux and shell scripting", "Git workflows", "CI/CD pipelines", "Docker and Kubernetes", "One cloud platform", "Infrastructure as code", "Monitoring and logging"],
  tools: ["Git and GitHub", "GitHub Actions or Jenkins", "Docker", "Kubernetes", "Terraform and Ansible", "Prometheus and Grafana"],
  fit: "you enjoy automating repeated work and making systems reliable.",
  timeline: "about 6 months at 1 to 2 hours a day",
  stages: [
    { name: "Foundations (weeks 1-6)", items: ["Linux commands, permissions and processes", "Bash scripting", "Git branching and pull requests", "Networking basics"] },
    { name: "Containers and CI/CD (weeks 7-12)", items: ["Docker images, containers and Dockerfiles", "Docker Compose", "A GitHub Actions pipeline that builds, tests and deploys", "Registries such as Docker Hub"] },
    { name: "Orchestration and IaC (weeks 13-20)", items: ["Kubernetes: pods, deployments and services", "Terraform to create cloud resources", "Ansible basics", "Use one cloud (AWS is a good start)"] },
    { name: "Monitoring and proof (weeks 21-26)", items: ["Prometheus and Grafana", "Logs and alerts", "3 projects on GitHub", "KCNA or an AWS certification, then apply"] }
  ],
  concepts: [
    { q: "What is CI/CD?", keys: ["ci cd", "cicd", "continuous integration", "continuous delivery", "continuous deployment", "pipeline"],
      a: "**Continuous Integration:** every code change is merged and automatically built and tested.\n**Continuous Delivery or Deployment:** builds that pass are released automatically to staging or production.\nTogether they catch bugs early and make releases routine." },
    { q: "Docker vs virtual machine", keys: ["docker", "container", "containers", "virtual machine", "vm"],
      a: "A VM includes a full guest operating system, so it is heavy. A container shares the host's kernel and packages only the app and its dependencies, so it starts in seconds and uses less memory. Docker is the most popular tool for building and running containers." },
    { q: "Dockerfile, image and container", keys: ["dockerfile", "docker image"],
      a: "A Dockerfile is the recipe: FROM picks a base image, COPY adds your files, RUN installs things and CMD sets the start command.\nThe **image** is the built template, and a **container** is a running copy of it." },
    { q: "Kubernetes basics", keys: ["kubernetes", "k8s", "pod", "pods"],
      a: "Kubernetes runs and manages containers across many machines. A **Pod** is the smallest unit (one or more containers), a **Deployment** keeps the desired number of pods running, and a **Service** gives them a stable network address." },
    { q: "Infrastructure as Code", keys: ["infrastructure as code", "iac", "terraform", "ansible"],
      a: "Infrastructure as Code means describing servers and networks in files that are versioned in Git. **Terraform** creates infrastructure, and **Ansible** configures what runs on it. Environments become repeatable and reviewable." },
    { q: "Git branches, merge and rebase", keys: ["git branch", "branching", "merge", "rebase", "pull request"],
      a: "A branch is an independent line of work. You commit on a branch, open a pull request for review, then merge into main.\nMerge keeps history as it happened. Rebase replays your commits on top of the latest main to keep history in a straight line." },
    { q: "Monitoring, logging and observability", keys: ["monitoring", "logging", "observability", "prometheus", "grafana"],
      a: "Monitoring tracks metrics such as CPU and error rate (Prometheus, shown in Grafana) and alerts you. Logging records detailed events for debugging. Observability combines metrics, logs and traces so you can understand why something is failing." }
  ],
  projects: [
    { level: "Beginner", title: "Dockerise a simple app",
      goal: "Package a small app so it runs the same on any machine.",
      tools: "Docker, any small Python, Node or Java app",
      steps: ["Write or pick a small web app.", "Write a Dockerfile for it.", "Build the image and run the container locally.", "Push the image to Docker Hub.", "Document the run commands in your README."],
      resume: "Containerised a web application with Docker and published the image to Docker Hub." },
    { level: "Intermediate", title: "CI/CD pipeline with GitHub Actions",
      goal: "Every push should test, build and deploy automatically.",
      tools: "GitHub Actions, Docker, a free host or an EC2 instance",
      steps: ["Add a few unit tests to your app.", "Create a workflow that runs the tests on every push.", "Add steps that build the Docker image and push it to a registry.", "Deploy the new image automatically to a server.", "Add a status badge to the README."],
      resume: "Implemented a CI/CD pipeline with GitHub Actions that tests, builds and deploys a Docker application." },
    { level: "Advanced", title: "Kubernetes deployment with monitoring",
      goal: "Run an app on Kubernetes and watch its health.",
      tools: "kind or minikube (free, runs locally), Terraform, Prometheus, Grafana",
      steps: ["Create a local Kubernetes cluster with kind.", "Write a Deployment and a Service for your app.", "Install Prometheus and Grafana.", "Build a Grafana dashboard for request rate and errors.", "Optional: use Terraform to create a managed cluster in the cloud, then destroy it after testing."],
      resume: "Deployed a containerised app on Kubernetes with Prometheus and Grafana monitoring." }
  ],
  certs: [
    { level: "Start here", name: "Kubernetes and Cloud Native Associate (KCNA)", note: "Beginner-level cloud native and Kubernetes concepts from the Linux Foundation." },
    { level: "Core", name: "Certified Kubernetes Administrator (CKA)", note: "A hands-on exam where you work in a real terminal." },
    { level: "Core", name: "HashiCorp Certified: Terraform Associate", note: "Infrastructure as code with Terraform." },
    { level: "Also useful", name: "Linux Foundation Certified System Administrator (LFCS) or an AWS Associate certification", note: "Strengthens your Linux or cloud base." }
  ],
  jokes: [
    "It works on my machine! Then we will ship your machine. And that is how Docker was born.",
    "What is the scariest phrase in DevOps? \"Let's just push to production on Friday.\"",
    "Kubernetes: because running one container was too easy.",
    "A DevOps engineer does not fix the same problem twice. He automates it, then fixes the automation."
  ]
});
