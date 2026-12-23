window.TECHPATH.domains.push({
  id: "cloud",
  name: "Cloud Computing",
  tagline: "Run applications on servers you rent by the hour",
  keys: ["cloud", "cloud computing", "aws", "azure", "gcp", "google cloud"],
  summary: "Cloud engineers design, deploy and look after applications and infrastructure on platforms like AWS, Azure and Google Cloud, so companies do not have to buy and run their own servers.",
  roles: ["Cloud Support Associate", "Junior Cloud Engineer", "Cloud Operations Engineer", "Solutions Architect (after some experience)"],
  skills: ["Linux basics", "Networking: IP, DNS, subnets, VPC", "One cloud platform in depth (AWS is a good start)", "Scripting with Python or Bash", "Security basics such as IAM", "Cost awareness"],
  tools: ["AWS: EC2, S3, IAM, VPC, RDS, Lambda", "Azure or Google Cloud (to compare)", "AWS CLI", "Terraform (later)"],
  fit: "you enjoy understanding how systems fit together and keeping them running.",
  timeline: "about 5 to 6 months at 1 to 2 hours a day",
  stages: [
    { name: "Foundations (weeks 1-4)", items: ["Learn Linux commands", "Learn networking basics: IP, DNS, subnets, HTTP", "Learn basic Python or Bash scripting", "Understand IaaS, PaaS and SaaS"] },
    { name: "Core AWS (weeks 5-10)", items: ["Create a free-tier account and set a billing alert first", "Practise EC2, S3, IAM, VPC and RDS", "Host a static website on S3", "Learn the shared responsibility model"] },
    { name: "Build and automate (weeks 11-18)", items: ["Learn Lambda, load balancers and auto scaling", "Use the AWS CLI and write small scripts", "Learn infrastructure as code with Terraform or CloudFormation", "Monitor with CloudWatch"] },
    { name: "Prove it (weeks 19-24)", items: ["Build 2 projects and push them to GitHub", "Take Cloud Practitioner, then Solutions Architect Associate", "Write a README with an architecture diagram for each project", "Apply for cloud support and junior cloud roles"] }
  ],
  concepts: [
    { q: "What are IaaS, PaaS and SaaS?", keys: ["iaas", "paas", "saas"],
      a: "IaaS gives you raw infrastructure such as virtual servers (AWS EC2). PaaS gives you a ready platform to run code without managing servers (Elastic Beanstalk, Azure App Service). SaaS is finished software you just use (Gmail, Salesforce).\nThe further toward SaaS you go, the less you manage yourself." },
    { q: "What is a VPC?", keys: ["vpc", "virtual private cloud"],
      a: "A Virtual Private Cloud is your own isolated network inside AWS. You choose the IP range, split it into public and private subnets, and control traffic with route tables, security groups and network ACLs." },
    { q: "What is IAM?", keys: ["iam", "identity and access management"],
      a: "IAM controls who can do what. Users, groups and roles get policies that allow or deny actions on resources.\nFollow least privilege: give only the permissions that are needed, and never use the root account for daily work." },
    { q: "S3 vs EBS vs EFS", keys: ["s3 vs ebs", "ebs", "efs", "s3"],
      a: "**S3** is object storage for files, reached over the internet. **EBS** is a block disk attached to one EC2 instance. **EFS** is a shared network file system that many instances can use at once." },
    { q: "Load balancer and auto scaling", keys: ["load balancer", "auto scaling", "elb", "scaling"],
      a: "A load balancer spreads incoming traffic across several servers. Auto scaling adds or removes servers automatically based on demand, so you handle traffic spikes without paying for idle servers all the time." },
    { q: "What is serverless?", keys: ["serverless", "lambda"],
      a: "Serverless means you run code without managing servers. With AWS Lambda you upload a function, it runs when triggered (a file upload, an API call) and you pay only while it runs. Servers still exist, but the provider manages them." },
    { q: "Regions and Availability Zones", keys: ["region", "regions", "availability zone", "availability zones"],
      a: "A region is a geographic area with several data centre groups. An Availability Zone is one or more separate data centres inside a region.\nSpreading an app across zones keeps it running if one zone fails." }
  ],
  projects: [
    { level: "Beginner", title: "Static website on S3 with CloudFront",
      goal: "Host your portfolio on AWS with HTTPS.",
      tools: "S3, CloudFront, a billing alarm",
      steps: ["Create an S3 bucket and upload your HTML and CSS files.", "Turn on static website hosting and set a bucket policy so the files are readable.", "Put CloudFront in front of the bucket and enable HTTPS.", "Set a billing alarm.", "Draw a small architecture diagram and write the README."],
      resume: "Hosted a static website on AWS using S3 and CloudFront with HTTPS." },
    { level: "Intermediate", title: "Serverless URL shortener",
      goal: "Build an API that creates and looks up short links, with no servers to manage.",
      tools: "API Gateway, Lambda (Python), DynamoDB, CloudWatch",
      steps: ["Create a DynamoDB table to store short code and long URL.", "Write a Lambda function in Python to create and look up links.", "Expose it through API Gateway with two routes.", "Build a simple HTML page that calls the API.", "Check the logs in CloudWatch and document the design."],
      resume: "Built a serverless URL shortener using API Gateway, Lambda and DynamoDB." },
    { level: "Advanced", title: "Three-tier app with Terraform",
      goal: "Define a complete, repeatable environment as code.",
      tools: "Terraform, VPC, EC2 with auto scaling, load balancer, RDS MySQL",
      steps: ["Write Terraform for a VPC with public and private subnets.", "Add an application load balancer and an auto scaling group.", "Put a MySQL RDS database in the private subnet with strict security groups.", "Deploy a small app and test it through the load balancer.", "Run terraform destroy when you finish, so you are not billed for idle resources."],
      resume: "Provisioned a load-balanced, auto-scaling three-tier application on AWS using Terraform." }
  ],
  certs: [
    { level: "Start here", name: "AWS Certified Cloud Practitioner", note: "Entry-level overview of AWS services, pricing and security." },
    { level: "Core", name: "AWS Certified Solutions Architect - Associate", note: "Very popular associate-level cert about designing reliable, secure systems." },
    { level: "Alternative", name: "Microsoft Azure Fundamentals (AZ-900)", note: "A good start if you want to learn Azure first." },
    { level: "Alternative", name: "Google Cloud Digital Leader or Associate Cloud Engineer", note: "Start with Digital Leader for concepts, or Associate Cloud Engineer for hands-on work." }
  ],
  jokes: [
    "Why did the cloud engineer go broke? He forgot to turn off the instances.",
    "There is no cloud. It is just someone else's computer.",
    "What is a cloud engineer's favourite weather? Partly cloudy, with a 99.99% chance of uptime.",
    "My AWS bill and I have something in common: we both grow when nobody is watching."
  ]
});
