import pandas as pd
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def get_recommendations(student_profile, alumni_list):
    """
    Recommends alumni based on skill similarity and shared interests.
    
    Args:
        student_profile (dict): Student data including 'skills' and 'interests' (if available).
        alumni_list (list): List of alumni dictionaries with 'skills', 'currentRole', 'currentCompany'.
    
    Returns:
        list: Sorted list of alumni with a 'match_score'.
    """
    if not alumni_list:
        return []

    # 1. Prepare Data
    # specific student profile string (skills + interests)
    student_skills = " ".join(student_profile.get('skills', []))
    student_interests = " ".join(student_profile.get('interests', []))
    student_doc = student_skills + " " + student_interests
    
    # specific alumni profile strings
    alumni_docs = []
    for a in alumni_list:
        skills = " ".join(a.get('skills', []))
        interests = " ".join(a.get('interests', []))
        alumni_docs.append(skills + " " + interests)
    
    # Combine for vectorization
    all_docs = [student_doc] + alumni_docs
    
    # 2. Vectorize (Convert text to numbers)
    count_vectorizer = CountVectorizer(stop_words='english')
    try:
        count_matrix = count_vectorizer.fit_transform(all_docs)
    except ValueError:
        # Handle case with empty vocabulary or stop words only
        return alumni_list 

    # 3. Calculate Cosine Similarity
    # The first vector is the student, the rest are alumni
    cosine_sim = cosine_similarity(count_matrix[0:1], count_matrix[1:])
    
    # 4. Process Results
    sim_scores = cosine_sim[0]
    
    # Add scores to alumni objects
    scored_alumni = []
    for i, score in enumerate(sim_scores):
        alumnus = alumni_list[i].copy() # Shallow copy to avoid mutating original
        alumnus['match_score'] = float(round(score * 100, 2)) # Convert to percentage
        scored_alumni.append(alumnus)
    
    # 5. Sort by score (descending)
    scored_alumni.sort(key=lambda x: x['match_score'], reverse=True)
    
    return scored_alumni

def analyze_gap(student_skills, target_role_skills):
    """
    Simple gap analysis to find missing skills.
    """
    student_set = set(student_skills)
    target_set = set(target_role_skills)
    
    missing_skills = list(target_set - student_set)
    return missing_skills


# ──────────────────────────────────────────────
# AI Job Recommendation Engine
# ──────────────────────────────────────────────

# Curated career knowledge base
CAREER_DATABASE = [
    {
        "role": "Full Stack Developer",
        "keywords": ["react", "node", "javascript", "html", "css", "mongodb", "express", "full stack", "web development", "frontend", "backend", "mern", "nextjs"],
        "required_skills": ["JavaScript", "React", "Node.js", "MongoDB", "REST APIs", "Git"],
        "explanation": "Your web development and programming skills align well with full-stack roles. Companies need developers who can build both client-side and server-side applications.",
        "departments": ["computer science", "information technology", "software engineering", "cs", "it", "cse", "ise"]
    },
    {
        "role": "Data Scientist",
        "keywords": ["python", "machine learning", "data analysis", "statistics", "pandas", "numpy", "deep learning", "ai", "data science", "tensorflow", "pytorch", "r", "sql", "analytics"],
        "required_skills": ["Python", "Machine Learning", "SQL", "Statistics", "TensorFlow/PyTorch", "Data Visualization"],
        "explanation": "Your analytical and programming skills are ideal for data science. This role involves extracting insights from data to drive business decisions.",
        "departments": ["computer science", "mathematics", "statistics", "data science", "cs", "it", "cse", "ise", "electronics"]
    },
    {
        "role": "Mobile App Developer",
        "keywords": ["android", "ios", "flutter", "react native", "kotlin", "swift", "dart", "mobile", "app development"],
        "required_skills": ["Flutter/React Native", "Dart/JavaScript", "REST APIs", "Firebase", "UI/UX Design", "Git"],
        "explanation": "Your mobile development interests position you well for the fast-growing app development market. Both Android and cross-platform skills are in high demand.",
        "departments": ["computer science", "information technology", "software engineering", "cs", "it", "cse", "ise"]
    },
    {
        "role": "Cloud & DevOps Engineer",
        "keywords": ["aws", "azure", "gcp", "docker", "kubernetes", "devops", "cloud", "linux", "ci/cd", "terraform", "jenkins", "networking"],
        "required_skills": ["AWS/Azure/GCP", "Docker", "Kubernetes", "CI/CD Pipelines", "Linux", "Terraform"],
        "explanation": "Your infrastructure and cloud computing interests align with the booming DevOps market. Companies are rapidly migrating to cloud platforms.",
        "departments": ["computer science", "information technology", "networking", "cs", "it", "cse", "ise"]
    },
    {
        "role": "Cybersecurity Analyst",
        "keywords": ["security", "cybersecurity", "ethical hacking", "penetration testing", "networking", "firewall", "encryption", "soc", "vulnerability"],
        "required_skills": ["Network Security", "Ethical Hacking", "SIEM Tools", "Linux", "Penetration Testing", "Compliance Standards"],
        "explanation": "Your security interests match the critical and growing cybersecurity field. Organizations urgently need professionals to protect their digital assets.",
        "departments": ["computer science", "information technology", "cybersecurity", "cs", "it", "cse", "ise", "electronics"]
    },
    {
        "role": "UI/UX Designer",
        "keywords": ["design", "ui", "ux", "figma", "user experience", "user interface", "wireframe", "prototype", "photoshop", "illustrator", "graphic design"],
        "required_skills": ["Figma/Sketch", "User Research", "Wireframing", "Prototyping", "Visual Design", "Design Systems"],
        "explanation": "Your design interests align perfectly with the growing demand for user-centered digital experiences. Great UX drives product success.",
        "departments": ["computer science", "design", "information technology", "cs", "it", "cse", "multimedia"]
    },
    {
        "role": "Embedded Systems Engineer",
        "keywords": ["embedded", "iot", "arduino", "raspberry pi", "microcontroller", "c", "c++", "vlsi", "hardware", "robotics", "sensors"],
        "required_skills": ["C/C++", "Microcontrollers", "IoT Protocols", "Circuit Design", "RTOS", "Embedded Linux"],
        "explanation": "Your hardware and embedded systems skills are ideal for IoT and smart device development, one of the fastest growing tech sectors.",
        "departments": ["electronics", "electrical", "ece", "eee", "computer science", "mechatronics"]
    },
    {
        "role": "Mechanical Design Engineer",
        "keywords": ["cad", "solidworks", "autocad", "catia", "manufacturing", "3d printing", "thermodynamics", "mechanics", "mechanical", "design"],
        "required_skills": ["SolidWorks/AutoCAD", "FEA Analysis", "GD&T", "Manufacturing Processes", "3D Modeling", "Materials Science"],
        "explanation": "Your mechanical engineering foundation and CAD skills position you for product design and manufacturing engineering roles.",
        "departments": ["mechanical", "manufacturing", "automobile", "aerospace", "mechatronics"]
    },
    {
        "role": "Civil / Structural Engineer",
        "keywords": ["civil", "construction", "structural", "concrete", "surveying", "autocad", "staad", "building", "infrastructure"],
        "required_skills": ["AutoCAD/Revit", "Structural Analysis", "Project Management", "Building Codes", "Surveying", "Construction Management"],
        "explanation": "Your civil engineering background opens doors to infrastructure development, construction management, and urban planning roles.",
        "departments": ["civil", "construction", "architecture", "structural"]
    },
    {
        "role": "Business Analyst",
        "keywords": ["business", "analytics", "management", "excel", "sql", "data", "project management", "strategy", "consulting", "finance", "marketing"],
        "required_skills": ["SQL", "Excel/Tableau", "Requirements Gathering", "Data Analysis", "Communication", "Domain Knowledge"],
        "explanation": "Your analytical mindset and business interests make you a strong fit for bridging the gap between business stakeholders and technology teams.",
        "departments": ["business", "management", "mba", "commerce", "economics", "bba", "information technology", "it"]
    },
    {
        "role": "AI / ML Engineer",
        "keywords": ["artificial intelligence", "machine learning", "deep learning", "nlp", "computer vision", "neural network", "tensorflow", "pytorch", "ai", "ml"],
        "required_skills": ["Python", "TensorFlow/PyTorch", "Deep Learning", "NLP/Computer Vision", "MLOps", "Mathematics"],
        "explanation": "Your AI/ML interests position you at the cutting edge of technology. AI engineers are among the most sought-after professionals globally.",
        "departments": ["computer science", "information technology", "mathematics", "data science", "cs", "it", "cse", "ise", "electronics"]
    },
    {
        "role": "Database Administrator",
        "keywords": ["database", "sql", "mysql", "postgresql", "oracle", "mongodb", "data management", "dba"],
        "required_skills": ["SQL", "Database Design", "Performance Tuning", "Backup & Recovery", "Cloud Databases", "Security"],
        "explanation": "Your database and data management skills are essential for organizations that rely on data-driven decision making.",
        "departments": ["computer science", "information technology", "cs", "it", "cse", "ise"]
    },
    {
        "role": "Network Engineer",
        "keywords": ["networking", "cisco", "router", "switch", "tcp/ip", "lan", "wan", "firewall", "ccna", "network"],
        "required_skills": ["TCP/IP", "Cisco/Juniper", "Firewall Management", "Network Monitoring", "VPN", "Wireless Networks"],
        "explanation": "Your networking knowledge is critical for maintaining the backbone of all modern digital infrastructure.",
        "departments": ["computer science", "information technology", "networking", "cs", "it", "cse", "ise", "electronics"]
    },
    {
        "role": "Electrical Power Engineer",
        "keywords": ["power systems", "electrical", "transformer", "circuit", "power electronics", "renewable energy", "solar", "wind"],
        "required_skills": ["Power Systems Analysis", "MATLAB/Simulink", "Circuit Design", "Renewable Energy", "PLC Programming", "Electrical Safety"],
        "explanation": "Your electrical engineering expertise is vital for the energy sector, especially with the global shift toward renewable energy sources.",
        "departments": ["electrical", "eee", "electronics", "ece", "energy"]
    },
    {
        "role": "Quality Assurance Engineer",
        "keywords": ["testing", "qa", "automation", "selenium", "manual testing", "bug", "quality", "test cases", "jira"],
        "required_skills": ["Selenium/Cypress", "Test Planning", "Automation Frameworks", "API Testing", "Bug Tracking", "Agile/Scrum"],
        "explanation": "Your methodical and detail-oriented approach is perfect for ensuring software quality, a critical role in every development team.",
        "departments": ["computer science", "information technology", "cs", "it", "cse", "ise"]
    }
]


def get_job_recommendations(skills, interests, department):
    """
    AI-based job recommendation using keyword matching and scoring.

    Args:
        skills (list): Student's skills e.g. ["python", "react"]
        interests (list): Student's interests e.g. ["machine learning", "web development"]
        department (str): Student's department e.g. "Computer Science"

    Returns:
        list: Top job recommendations with role, required_skills, explanation, and match score.
    """
    # Normalize inputs
    skills_lower = [s.strip().lower() for s in skills if s]
    interests_lower = [i.strip().lower() for i in interests if i]
    dept_lower = department.strip().lower() if department else ""

    all_input_terms = skills_lower + interests_lower

    scored_jobs = []

    for career in CAREER_DATABASE:
        score = 0

        # Skill/Interest keyword matching (weighted heavily)
        for term in all_input_terms:
            for keyword in career["keywords"]:
                if term in keyword or keyword in term:
                    score += 15
                    break  # Only count once per input term

        # Department matching
        for dept_keyword in career["departments"]:
            if dept_keyword in dept_lower or dept_lower in dept_keyword:
                score += 10
                break

        if score > 0:
            scored_jobs.append({
                "role": career["role"],
                "required_skills": career["required_skills"],
                "explanation": career["explanation"],
                "match_score": min(score, 100)  # Cap at 100
            })

    # Sort by score descending
    scored_jobs.sort(key=lambda x: x["match_score"], reverse=True)

    # Return top 5
    return scored_jobs[:5]
