
---

## 🛠️ Technologies Used  
- **HTML5**  
- **CSS3 (Custom CSS, no frameworks)**  
- **JavaScript (Vanilla)**  
- **Chart.js v4**  
- **Google Fonts / Sans-serif UI Styling**  
- **Assets (icons & profile pictures)**  

---

## 📁 Project Structure  

project/
├─ index.html
├─ css/
│ └─ styles.css
├─ js/
│ └─ app.js
├─ assets/
├─ README.md


---

# TechCare Dashboard – FED Skills Test  
Front-End Developer Assessment  
Author: KAMATHAM SIVA  
Date: 04/11/25

---

## 📌 Overview  
This project is a **Front-End implementation** of the TechCare Healthcare Dashboard based on an Adobe XD design.  
The UI is built using **HTML, CSS, JavaScript**, and retrieves patient data via **Coalition Technologies FED Skills Test API**.

The app displays patient information, vitals, diagnosis history, and lab results. A dynamic blood pressure chart is rendered using **Chart.js**, matching the Adobe XD wave-style design.

---

## ✅ Features Implemented  
### ✔ 1. Patient List  
- Displays all patients fetched from API  
- Shows profile picture, name, gender, and age  
- Clicking a patient updates all sections dynamically  
- Active patient highlighted  

### ✔ 2. Diagnosis History Section  
- Smooth wave-style **Blood Pressure chart** using Chart.js  
- Two datasets: Systolic & Diastolic  
- Matching Adobe XD visual style (colors, dots, tension curve)  
- Right-side legend with:  
  - Current Systolic value  
  - Current Diastolic value  
  - Status (Higher/Lower than Average)

### ✔ 3. Vitals Section  
- Respiratory Rate  
- Temperature  
- Heart Rate  
- Status (Normal / Lower / Higher)

### ✔ 4. Diagnostic List Table  
- Shows each diagnosis with name, description, and status  

### ✔ 5. Lab Results  
- Scrollable list of lab result categories  
- Download icon on each row  
- Highlight effect on selected item (matching XD)

### ✔ 6. Responsive UI  
- Layout adapts below 900px  
- Diagnosis legend moves under chart in mobile view  

---

## 🔗 API Used  
**GET Patients**  


## ▶️ How to Run the Project  
1. Extract the ZIP file  
2. Open the folder  
3. Run the project by opening:



✅ No local server is required  
✅ Works in all modern browsers  

---

## ⚙️ How the Chart Works  
- Data comes from `diagnosis_history` of selected patient  
- Chart.js renders systolic & diastolic waves  
- Right values update automatically when patient changes  
- Tooltip is disabled to match XD  
- Custom dot styling is applied  

---

## 📌 Important Notes for Reviewers  
- UI is matched closely to Adobe XD design  
- Only data for each individual patient is displayed (not mixed)  
- No external UI frameworks used  
- Fully responsive layout  
- Clean & readable code for maintainability  

---

## ✅ What I Learned  
- Converting Adobe XD to responsive HTML/CSS  
- Fetching API data and mapping it into UI components  
- Creating custom-styled Chart.js graphs  
- Handling dynamic content updates  
- Writing clean modular code  

---

## 🤝 Thank You  
Thank you for reviewing my submission.  
I enjoyed working on this assessment and look forward to your feedback.



