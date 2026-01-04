import os
import sys

# Check for libraries
try:
    from pptx import Presentation
    from pptx.util import Inches, Pt
    from pptx.enum.text import PP_ALIGN
    from fpdf import FPDF
except ImportError:
    print("Error: Required libraries not found.")
    print("Please run: pip install python-pptx fpdf")
    sys.exit(1)

# Project Details
PROJECT_TITLE = "College Management System"
STUDENT_NAME = "Your Name" # Placeholder
ROLL_NO = "Your Roll No" # Placeholder
COURSE = "B.Tech / Diploma" # Placeholder
COLLEGE_NAME = "Your College Name" # Placeholder

SLIDES_CONTENT = [
    {
        "title": "Introduction",
        "content": [
            "A comprehensive web-based application for managing college operations.",
            "Designed to bridge the gap between students, faculty, and administration.",
            "Facilitates efficient data management and communication.",
            "Replaces manual paper-based systems with a digital solution."
        ]
    },
    {
        "title": "Problem Statement",
        "content": [
            "Manual management of student and faculty records is time-consuming.",
            "High probability of errors in manual data entry (e.g., marks, attendance).",
            "Difficulty in disseminating information (notices, timetables) quickly.",
            "Lack of centralized data storage leads to data redundancy and inconsistency."
        ]
    },
    {
        "title": "Objectives",
        "content": [
            "To automate daily academic and administrative tasks.",
            "To provide a centralized platform for data management.",
            "To ensure secure and role-based access to information.",
            "To improve transparency and communication efficiency."
        ]
    },
    {
        "title": "Scope of the Project",
        "content": [
            "Admin Module: Full control over the system (users, subjects, branches).",
            "Faculty Module: Academic management (marks, study materials).",
            "Student Module: Access to academic resources and personal records.",
            "Scalable to include more features like Library or Hostel management."
        ]
    },
    {
        "title": "Existing System",
        "content": [
            "Heavily reliant on paper records and physical files.",
            "Manual calculation of results and attendance.",
            "Physical notice boards for communication.",
            "Slow retrieval of historical data."
        ]
    },
    {
        "title": "Proposed System",
        "content": [
            "Digital, cloud-ready web application.",
            "Instant access to information via user-friendly interface.",
            "Automated data processing and report generation.",
            "Secure authentication and authorization mechanisms."
        ]
    },
    {
        "title": "System Architecture",
        "content": [
            "Architecture: MVC (Model-View-Controller).",
            "Client-Server Architecture.",
            "Frontend: React.js (SPA) communicating via REST APIs.",
            "Backend: Node.js/Express server handling business logic.",
            "Database: MongoDB for flexible document storage."
        ]
    },
    {
        "title": "Technology Stack",
        "content": [
            "Frontend: React.js, Redux (State Management), Tailwind CSS (Styling).",
            "Backend: Node.js, Express.js.",
            "Database: MongoDB (NoSQL).",
            "Authentication: JWT (JSON Web Tokens).",
            "Tools: VS Code, Postman, Git."
        ]
    },
    {
        "title": "Module Description: Admin",
        "content": [
            "Manage Branches and Subjects.",
            "Register and Manage Faculty and Students.",
            "Publish Notices and Timetables.",
            "Oversee overall system health and data."
        ]
    },
    {
        "title": "Module Description: Faculty",
        "content": [
            "Manage Student Marks (Internal/External).",
            "Upload Study Materials and Notes.",
            "View Personal Profile and Timetable.",
            "Search and View Student Details."
        ]
    },
    {
        "title": "Module Description: Student",
        "content": [
            "View Semester-wise Marks and Results.",
            "Download Study Materials and Timetables.",
            "View Notices and Announcements.",
            "Manage Personal Profile and Password."
        ]
    },
    {
        "title": "Database Design",
        "content": [
            "Collections: Users (Admin, Faculty, Student).",
            "Academic Data: Marks, Subjects, Branches.",
            "Resources: Materials, Notices, Timetables.",
            "Relationships: References between Students, Branches, and Marks."
        ]
    },
    {
        "title": "Advantages",
        "content": [
            "Eco-friendly (Paperless).",
            "Data Consistency and Integrity.",
            "24/7 Accessibility from anywhere.",
            "User-friendly interface requiring minimal training."
        ]
    },
    {
        "title": "Limitations",
        "content": [
            "Requires active internet connection.",
            "Initial setup and data migration can be time-consuming.",
            "Dependent on server uptime."
        ]
    },
    {
        "title": "Future Enhancements",
        "content": [
            "Integration with Payment Gateway for Fee collection.",
            "SMS/Email Notifications for real-time alerts.",
            "Mobile Application (React Native).",
            "AI Chatbot for student queries."
        ]
    },
    {
        "title": "Conclusion",
        "content": [
            "The system successfully automates college management tasks.",
            "It improves efficiency for Admins, Faculty, and Students.",
            "Provides a solid foundation for future digital expansion."
        ]
    }
]

def create_pptx(filename):
    prs = Presentation()
    
    # Title Slide
    slide_layout = prs.slide_layouts[0]
    slide = prs.slides.add_slide(slide_layout)
    title = slide.shapes.title
    subtitle = slide.placeholders[1]
    title.text = PROJECT_TITLE
    subtitle.text = f"Presented by:\n{STUDENT_NAME}\n{ROLL_NO}\n{COURSE}\n{COLLEGE_NAME}"

    # Content Slides
    for slide_data in SLIDES_CONTENT:
        slide_layout = prs.slide_layouts[1] # Title and Content
        slide = prs.slides.add_slide(slide_layout)
        
        title_shape = slide.shapes.title
        title_shape.text = slide_data["title"]
        
        body_shape = slide.placeholders[1]
        tf = body_shape.text_frame
        
        for point in slide_data["content"]:
            p = tf.add_paragraph()
            p.text = point
            p.level = 0

    prs.save(filename)
    print(f"Generated PPTX: {filename}")

class PDF(FPDF):
    def header(self):
        self.set_font('Arial', 'B', 15)
        self.cell(0, 10, PROJECT_TITLE, 0, 1, 'C')
        self.ln(5)

    def footer(self):
        self.set_y(-15)
        self.set_font('Arial', 'I', 8)
        self.cell(0, 10, f'Page {self.page_no()}', 0, 0, 'C')

def create_pdf(filename):
    pdf = PDF(orientation='L', format='A4') # Landscape for slides
    pdf.set_auto_page_break(auto=True, margin=15)
    
    # Title Page
    pdf.add_page()
    pdf.set_font("Arial", 'B', 24)
    pdf.cell(0, 40, "", 0, 1)
    pdf.cell(0, 10, PROJECT_TITLE, 0, 1, 'C')
    pdf.set_font("Arial", '', 14)
    pdf.ln(20)
    pdf.cell(0, 10, f"Presented by: {STUDENT_NAME}", 0, 1, 'C')
    pdf.cell(0, 10, f"Roll No: {ROLL_NO}", 0, 1, 'C')
    pdf.cell(0, 10, f"Course: {COURSE}", 0, 1, 'C')
    pdf.cell(0, 10, f"College: {COLLEGE_NAME}", 0, 1, 'C')

    # Content Pages
    for slide_data in SLIDES_CONTENT:
        pdf.add_page()
        pdf.set_font("Arial", 'B', 16)
        pdf.cell(0, 10, slide_data["title"], 0, 1, 'L')
        pdf.ln(5)
        
        pdf.set_font("Arial", '', 12)
        for point in slide_data["content"]:
            pdf.cell(10) # Indent
            pdf.multi_cell(0, 10, f"- {point}")
            pdf.ln(2)

    pdf.output(filename)
    print(f"Generated PDF: {filename}")

if __name__ == "__main__":
    output_folder = "Project_Presentation"
    if not os.path.exists(output_folder):
        os.makedirs(output_folder)
        
    create_pptx(os.path.join(output_folder, "Project_Presentation.pptx"))
    create_pdf(os.path.join(output_folder, "Project_Presentation.pdf"))
    print("Done!")
