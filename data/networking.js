window.TECHPATH.domains.push({
  id: "networking",
  name: "Networking",
  tagline: "Connect computers, offices and the internet",
  keys: ["networking", "network", "networks", "ccna", "cisco", "network engineer"],
  summary: "Network engineers build and maintain the networks that connect computers, offices and the internet, using routers, switches, firewalls and wireless equipment.",
  roles: ["Network Support Engineer", "NOC (Network Operations Centre) Technician", "Junior Network Engineer", "Network Administrator"],
  skills: ["TCP/IP and the OSI model", "IP addressing and subnetting", "Switching (VLANs) and routing (static, OSPF, BGP basics)", "DNS, DHCP and NAT", "Network troubleshooting", "Basic network security"],
  tools: ["Cisco Packet Tracer", "GNS3 or EVE-NG", "Wireshark", "ping, traceroute and nslookup"],
  fit: "you enjoy working out why something is not connecting.",
  timeline: "about 4 to 5 months at 1 to 2 hours a day",
  stages: [
    { name: "Foundations (weeks 1-4)", items: ["OSI and TCP/IP models", "IPv4 addressing and subnetting (practise a little every day)", "Ethernet, MAC addresses and ARP", "Cables, Wi-Fi basics"] },
    { name: "Switching and routing (weeks 5-10)", items: ["VLANs, trunking and spanning tree", "Static routing and OSPF", "Inter-VLAN routing", "Packet Tracer labs every week"] },
    { name: "Services and security (weeks 11-16)", items: ["DHCP, DNS and NAT", "Access control lists", "Firewall and VPN basics", "Packet analysis with Wireshark"] },
    { name: "Prove it (weeks 17-22)", items: ["Build 2 lab projects and document them on GitHub", "Prepare for Network+ or CCNA", "Practise troubleshooting scenarios", "Apply for NOC and network support roles"] }
  ],
  concepts: [
    { q: "What is subnetting?", keys: ["subnetting", "subnet", "subnets", "subnet mask", "cidr"],
      a: "Subnetting divides one network into smaller ones. The mask shows which bits are the network and which are for hosts.\nUsable hosts = 2^(host bits) - 2. Example: /26 leaves 6 host bits, so 64 addresses and 62 usable." },
    { q: "What is a VLAN?", keys: ["vlan", "vlans"],
      a: "A VLAN splits one physical switch into separate logical networks. Devices in different VLANs (for example Staff and Guests) cannot talk to each other without a router. It improves security and reduces broadcast traffic." },
    { q: "How does DHCP work (DORA)?", keys: ["dhcp", "dora"],
      a: "DHCP hands out IP settings automatically in four steps called DORA:\n**D**iscover (the client broadcasts), **O**ffer (a server proposes an address), **R**equest (the client asks for it), **A**cknowledge (the server confirms)." },
    { q: "What is NAT?", keys: ["nat", "pat"],
      a: "NAT lets many private devices share one public IP address. The router rewrites the source address of outgoing packets and keeps a table so replies go back to the right device. PAT does this using port numbers." },
    { q: "Static vs dynamic routing", keys: ["routing", "ospf", "static route", "dynamic routing", "bgp"],
      a: "Static routes are typed in by hand and suit small networks. Dynamic protocols share routes automatically and adapt when a link fails: **OSPF** is used inside an organisation and **BGP** between organisations on the internet." },
    { q: "What happens when you type a URL?", keys: ["type a url", "enter a url", "open a website", "open a url"],
      a: "1. The browser checks its cache, then asks DNS for the IP address.\n2. It opens a TCP connection (three-way handshake).\n3. For HTTPS it completes a TLS handshake.\n4. It sends an HTTP request.\n5. The server replies and the browser draws the page." },
    { q: "How do you troubleshoot a connection?", keys: ["troubleshoot", "troubleshooting", "not connecting", "no internet"],
      a: "Work from the bottom up: check the cable or Wi-Fi, then the IP settings (ipconfig or ip a), ping the gateway, ping an outside IP such as 8.8.8.8, and finally ping a name to test DNS.\nThe first step that fails shows you which layer to fix." }
  ],
  projects: [
    { level: "Beginner", title: "Office network in Packet Tracer",
      goal: "Design a small office network with separate Staff and Guest VLANs.",
      tools: "Cisco Packet Tracer",
      steps: ["Create two VLANs on a switch and assign ports.", "Give each VLAN its own subnet and write the IP plan in a table.", "Configure router-on-a-stick for inter-VLAN routing.", "Set up DHCP for both VLANs.", "Test with ping, then save the .pkt file with screenshots and the IP plan in your README."],
      resume: "Designed and configured a segmented office network with VLANs, inter-VLAN routing and DHCP in Cisco Packet Tracer." },
    { level: "Intermediate", title: "Two-branch network with OSPF and NAT",
      goal: "Connect two offices through routers and reach a simulated internet.",
      tools: "Packet Tracer or GNS3",
      steps: ["Build two LANs joined by a WAN link between two routers.", "Enable OSPF so both sites learn each other's routes.", "Add NAT on the edge router to reach a simulated internet.", "Write an ACL that blocks the Guest VLAN from the server subnet.", "Document your tests and the failures you fixed."],
      resume: "Built a multi-site network using OSPF, NAT and ACLs, and documented troubleshooting steps." },
    { level: "Advanced", title: "Network health monitor",
      goal: "Measure how healthy your own network is and show it on a dashboard.",
      tools: "Python, MySQL, Flask or plain HTML, an AWS EC2 server",
      steps: ["Write a Python script that pings your router, a DNS server and a few websites every minute.", "Store latency and packet loss in MySQL.", "Build a small dashboard that shows the last 24 hours.", "Deploy it on an EC2 instance.", "Send an email alert when packet loss crosses a threshold."],
      resume: "Developed a network monitoring tool in Python and MySQL that tracks latency and packet loss and sends alerts." }
  ],
  certs: [
    { level: "Start here", name: "CompTIA Network+", note: "Vendor-neutral networking fundamentals." },
    { level: "Core", name: "Cisco CCNA", note: "The best-known associate-level networking certification: switching, routing, IP services, security basics and automation." },
    { level: "Free learning", name: "Cisco Networking Academy courses", note: "Free introductory courses that include Packet Tracer labs." },
    { level: "Later", name: "Juniper JNCIA-Junos or Cisco CCNP", note: "Choose by vendor and role once you have experience." }
  ],
  jokes: [
    "I would tell you a UDP joke, but you might not get it.",
    "It's not DNS. There's no way it's DNS. It was DNS.",
    "A TCP packet walks into a bar and says: \"I'd like a beer.\" The bartender says: \"You'd like a beer?\" \"Yes, I'd like a beer.\"",
    "Why do routers make bad listeners? They only ever forward things."
  ]
});
