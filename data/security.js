window.TECHPATH.domains.push({
  id: "security",
  name: "Cybersecurity",
  tagline: "Protect systems and data from attacks",
  keys: ["security", "cybersecurity", "cyber security", "cyber", "hacking", "ethical hacking", "pentesting", "penetration testing", "infosec", "soc analyst"],
  summary: "Cybersecurity professionals protect systems, networks and data from attacks, and detect and respond when something goes wrong.",
  roles: ["SOC Analyst (Tier 1)", "Junior Security Analyst", "Vulnerability Analyst", "Security Support Engineer"],
  skills: ["Networking and Linux basics", "How common attacks work: phishing, malware, web attacks", "Log analysis and SIEM basics", "Vulnerability scanning", "Cryptography basics", "Security frameworks such as the CIA triad and NIST"],
  tools: ["Wireshark", "Nmap", "Kali Linux", "Burp Suite Community", "Splunk or Wazuh", "TryHackMe and Hack The Box"],
  fit: "you like puzzles and thinking like an attacker, and you hold yourself to strong ethics. Only test systems you own or have written permission to test.",
  timeline: "about 6 months at 1 to 2 hours a day",
  stages: [
    { name: "Foundations (weeks 1-6)", items: ["Networking: OSI, TCP/IP, DNS, HTTP", "Linux command line", "Basic Python or Bash", "CIA triad, threats, vulnerabilities and risk"] },
    { name: "Core security (weeks 7-12)", items: ["Cryptography: hashing, symmetric and asymmetric encryption, TLS", "Authentication and access control", "Common web attacks (OWASP Top 10)", "Malware and phishing basics"] },
    { name: "Hands-on practice (weeks 13-20)", items: ["TryHackMe learning paths (Pre Security, then SOC Level 1 or Jr Penetration Tester)", "Nmap and Wireshark practice", "A home lab with VirtualBox", "Log analysis with Splunk free or Wazuh"] },
    { name: "Prove it (weeks 21-26)", items: ["Write up 5 lab or CTF reports", "Prepare for ISC2 CC or Security+", "Learn the incident response steps", "Apply for SOC analyst roles"] }
  ],
  concepts: [
    { q: "What is the CIA triad?", keys: ["cia triad", "confidentiality", "integrity", "availability"],
      a: "**Confidentiality:** only authorised people can read data.\n**Integrity:** data is not changed without permission.\n**Availability:** systems and data are there when needed.\nEvery security control protects at least one of these." },
    { q: "Hashing vs encryption", keys: ["hashing", "hash", "encryption", "encrypt"],
      a: "Encryption is two-way: with the key you can decrypt. Hashing is one-way: it turns data into a fixed fingerprint that cannot be reversed.\nStore passwords as salted hashes (bcrypt or Argon2), not encrypted and never as plain text." },
    { q: "What is phishing?", keys: ["phishing", "social engineering"],
      a: "Phishing tricks people into giving away passwords or running malware, usually through fake emails or messages. Warning signs: urgency, a mismatched sender address, odd links.\nDefences: multi-factor authentication, email filtering and user awareness." },
    { q: "What is SQL injection?", keys: ["sql injection", "sqli"],
      a: "It happens when user input is put straight into a database query, so an attacker can change the query itself.\nFix it with prepared statements (parameterised queries) and input validation." },
    { q: "What is XSS?", keys: ["xss", "cross site scripting"],
      a: "Cross-site scripting lets an attacker run their own JavaScript in another user's browser by injecting it into a page.\nPrevent it by escaping output, using a Content Security Policy and never inserting untrusted text as HTML." },
    { q: "What is a SOC and a SIEM?", keys: ["soc", "siem", "security operations centre", "security operations center"],
      a: "A Security Operations Centre is a team that watches for attacks around the clock. A SIEM is the tool that collects logs from many systems and raises alerts.\nA Tier 1 analyst checks each alert (real attack or false alarm?) and escalates real incidents." },
    { q: "Symmetric vs asymmetric encryption", keys: ["symmetric", "asymmetric", "public key", "rsa", "aes"],
      a: "Symmetric encryption uses one shared key (AES) and is fast. Asymmetric uses a public and private key pair (RSA) and solves the problem of sharing keys.\nHTTPS uses asymmetric encryption to agree on a key, then symmetric encryption for the traffic." }
  ],
  projects: [
    { level: "Beginner", title: "Home lab and Nmap report",
      goal: "Scan a practice machine and report what you find, safely and legally.",
      tools: "VirtualBox, Kali Linux, Metasploitable (a deliberately vulnerable practice VM), Nmap",
      steps: ["Install VirtualBox and create a host-only network so the lab is isolated.", "Set up Kali Linux and a deliberately vulnerable VM.", "Run Nmap to find open ports and service versions.", "List each finding with its risk and how to fix it.", "Publish the report as a PDF or markdown file in your repository."],
      resume: "Built an isolated security lab and produced a vulnerability assessment report using Nmap." },
    { level: "Intermediate", title: "Password strength and breach checker",
      goal: "Check how strong a password is and whether it appears in known breaches, without ever sending the password anywhere.",
      tools: "Python, the Have I Been Pwned Pwned Passwords range API",
      steps: ["Write a scoring function for length, variety and common patterns.", "Hash the password locally with SHA-1.", "Send only the first 5 characters of the hash to the range API (this is how k-anonymity works).", "Compare the rest of the hash with the results that come back.", "Show clear advice, and make sure the password is never logged or saved."],
      resume: "Developed a Python tool that rates password strength and checks breaches using k-anonymity." },
    { level: "Advanced", title: "Mini SIEM for failed logins",
      goal: "Detect brute-force login attempts from log files.",
      tools: "Python, a Linux VM, MySQL, a simple dashboard",
      steps: ["Collect the authentication log from a Linux VM.", "Parse failed SSH login lines with Python.", "Store the events in MySQL with time and source IP.", "Raise an alert when one IP fails 5 or more times in 10 minutes.", "Show alerts on a dashboard and document the detection rule."],
      resume: "Built a log-based intrusion detection tool that alerts on brute-force login attempts." }
  ],
  certs: [
    { level: "Start here", name: "ISC2 Certified in Cybersecurity (CC)", note: "Entry-level certification designed for beginners." },
    { level: "Core", name: "CompTIA Security+", note: "The entry-level security certification that job posts ask for most often." },
    { level: "Free learning", name: "Google Cybersecurity Certificate (Coursera) and TryHackMe paths", note: "Structured beginner learning with hands-on labs." },
    { level: "Later", name: "CEH, OSCP or CISSP", note: "CEH and OSCP are about offensive skills. CISSP needs several years of experience." }
  ],
  jokes: [
    "Why did the database admin name his son Robert'); DROP TABLE Students;-- ? He wanted to test the school's input validation.",
    "My password is the last 8 digits of pi. I forgot them.",
    "Social engineering is just hacking by asking nicely. It works more often than you would think.",
    "The best firewall is the one that blocks your own team from deploying on a Friday."
  ]
});
