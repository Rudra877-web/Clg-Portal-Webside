import zipfile

project_structure = {
    "portfolio-backend/.env": "MONGO_URI=mongodb://localhost:27017/portfolio",
    "portfolio-backend/server.js": "/* full code from server.js */",
    "portfolio-backend/models/Project.js": "/* full Project model */",
    "portfolio-backend/models/Message.js": "/* full Message model */",
    "portfolio-backend/controllers/projectController.js": "/* controller code */",
    "portfolio-backend/controllers/contactController.js": "/* controller code */",
    "portfolio-backend/routes/projectRoutes.js": "/* route code */",
    "portfolio-backend/routes/contactRoutes.js": "/* route code */",
    "portfolio-frontend/src/App.jsx": "/* frontend code */",
    "portfolio-frontend/src/main.jsx": "/* main.jsx code */",
    "portfolio-frontend/src/components/Header.jsx": "/* header */",
    "portfolio-frontend/src/components/ProjectList.jsx": "/* projects */",
    "portfolio-frontend/src/components/ContactForm.jsx": "/* contact */"
}

zip_filename = "portfolio-website.zip"
with zipfile.ZipFile(zip_filename, 'w') as zipf:
    for filepath, content in project_structure.items():
        zipf.writestr(filepath, content)

print(f"Created: {zip_filename}")
