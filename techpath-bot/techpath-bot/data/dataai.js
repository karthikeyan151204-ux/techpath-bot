window.TECHPATH.domains.push({
  id: "dataai",
  name: "Data and AI/ML",
  tagline: "Find patterns in data and build models that learn",
  keys: ["data", "data science", "data scientist", "data analyst", "data analytics", "analytics", "ai", "ml", "machine learning", "artificial intelligence", "deep learning"],
  summary: "Data professionals collect, clean and analyse data to answer questions. Machine learning engineers go further and build models that learn from data to make predictions.",
  roles: ["Data Analyst (entry level)", "Business Intelligence Analyst", "Junior Data Scientist", "ML or AI Intern"],
  skills: ["Excel and SQL", "Python: pandas and NumPy", "Statistics and probability", "Data visualisation", "Machine learning basics with scikit-learn", "Explaining findings clearly"],
  tools: ["Python and Jupyter Notebook", "pandas and matplotlib", "MySQL or PostgreSQL", "Power BI or Tableau", "scikit-learn", "Kaggle"],
  fit: "you like finding patterns and explaining what the numbers mean. Most people start as a data analyst and move toward machine learning later.",
  timeline: "about 6 months at 1 to 2 hours a day",
  stages: [
    { name: "Foundations (weeks 1-6)", items: ["Excel formulas and pivot tables", "SQL: SELECT, JOIN and GROUP BY", "Python basics", "Statistics: mean, median, standard deviation, probability"] },
    { name: "Data analysis (weeks 7-12)", items: ["Clean data with pandas", "Make charts with matplotlib", "Build dashboards in Power BI", "Analyse 2 datasets from Kaggle"] },
    { name: "Machine learning (weeks 13-20)", items: ["Regression and classification", "Train/test split and overfitting", "Use scikit-learn", "Evaluate with accuracy, precision and recall"] },
    { name: "Prove it (weeks 21-26)", items: ["3 end-to-end projects on GitHub", "Write each as a short report with findings", "Take a certificate", "Apply for analyst roles first"] }
  ],
  concepts: [
    { q: "Supervised vs unsupervised learning", keys: ["supervised", "unsupervised", "clustering"],
      a: "In **supervised** learning the data has labels (spam or not spam) and the model learns to predict them. In **unsupervised** learning there are no labels, and the model finds structure on its own, such as grouping similar customers (clustering)." },
    { q: "What is overfitting?", keys: ["overfitting", "underfitting"],
      a: "Overfitting is when a model memorises the training data, noise included, so it does well on training data but poorly on new data.\nFixes: more data, a simpler model, regularisation or cross-validation." },
    { q: "Train/test split", keys: ["train test split", "training data", "test data", "cross validation"],
      a: "You keep part of the data (often 20%) hidden as a test set. The model learns from the training part, and the test set shows how it performs on data it has never seen." },
    { q: "Precision vs recall", keys: ["precision", "recall", "accuracy", "confusion matrix"],
      a: "**Precision:** of everything the model flagged as positive, how much really was positive. **Recall:** of everything that really was positive, how much the model found.\nFor spotting a disease you want high recall. For a spam filter you want high precision." },
    { q: "What is pandas?", keys: ["pandas", "dataframe"],
      a: "pandas is a Python library for tables of data called DataFrames. Typical steps: read_csv to load, dropna or fillna to clean, groupby to summarise and plot to visualise." },
    { q: "SQL joins", keys: ["join", "joins", "inner join", "left join"],
      a: "INNER JOIN keeps only the rows that match in both tables. LEFT JOIN keeps every row from the left table and fills NULL where there is no match. Joins combine tables using a shared column such as customer_id." },
    { q: "Mean, median and standard deviation", keys: ["mean", "median", "mode", "standard deviation"],
      a: "Mean is the average. Median is the middle value and is less affected by extreme values. Mode is the most common value. Standard deviation tells you how spread out the values are." }
  ],
  projects: [
    { level: "Beginner", title: "Student marks or sales analysis",
      goal: "Clean a real dataset and answer five questions with charts.",
      tools: "Python, pandas, matplotlib, Jupyter",
      steps: ["Pick a dataset from Kaggle or the Government of India open data portal (data.gov.in).", "Load it with pandas and fix missing values and duplicates.", "Write five questions and answer each one with a chart.", "Write your insights in plain English inside the notebook.", "Publish the notebook on GitHub with a README."],
      resume: "Cleaned and analysed a real-world dataset with Python and pandas, and presented insights through visualisations." },
    { level: "Intermediate", title: "Interactive dashboard",
      goal: "Turn a dataset into a dashboard a manager could use.",
      tools: "Power BI or Tableau, SQL",
      steps: ["Choose a dataset with dates, categories and numbers.", "Load it into MySQL and write the queries you need.", "Build a dashboard with 4 charts and filters.", "Add a title, clear labels and a short summary of findings.", "Share screenshots and your findings on GitHub."],
      resume: "Built an interactive Power BI dashboard from SQL data to track key business metrics." },
    { level: "Advanced", title: "Film success predictor",
      goal: "Predict whether a movie will be a hit, and explain why.",
      tools: "Python, scikit-learn, Streamlit",
      steps: ["Get a movie dataset (budget, genre, cast, rating, revenue) from Kaggle.", "Create a hit or flop label and clean the features.", "Train three models and compare accuracy, precision and recall.", "Find which features matter most and explain them.", "Build a small Streamlit app where a user enters details and sees the prediction."],
      resume: "Developed a machine learning model to predict movie success and deployed it as an interactive Streamlit app." }
  ],
  certs: [
    { level: "Start here", name: "Google Data Analytics Professional Certificate (Coursera)", note: "Beginner friendly: spreadsheets, SQL, visualisation and R." },
    { level: "Core", name: "Microsoft Power BI Data Analyst (PL-300)", note: "Shows you can build and manage dashboards." },
    { level: "Machine learning", name: "DeepLearning.AI Machine Learning Specialization (Coursera)", note: "A widely used course for machine learning basics." },
    { level: "Cloud AI", name: "Azure AI Fundamentals (AI-900) or AWS Certified AI Practitioner", note: "Entry-level cloud AI concepts." }
  ],
  jokes: [
    "Data scientists spend 80% of their time cleaning data and the other 20% complaining about cleaning data.",
    "My model is great at predicting the past. Unfortunately, the client wants the future.",
    "Correlation does not imply causation, but it does help you get funding.",
    "Why did the neural network go to bed early? It needed to reduce its loss."
  ]
});
