// =========================
// Enrollment Page
// =========================

const enrollmentForm = document.getElementById("enrollmentForm");

if (enrollmentForm) {

    enrollmentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("studentName").value;
        const age = document.getElementById("studentAge").value;
        const grade = document.getElementById("studentGrade").value;

        const message = document.getElementById("enrollmentMessage");
        const summary = document.getElementById("studentSummary");

        if (name === "" || age === "" || grade === "") {
            message.textContent = "Please fill all fields.";
            message.style.color = "red";
            return;
        }

        const student = {
            name: name,
            age: age,
            grade: grade
        };

        message.textContent = `Welcome '${student.name}' to Bright Future School!`;
        message.style.color = "green";

        summary.innerHTML = 
            <div class="card">
                <h3>Student Summary</h3>
                <p><strong>Name:</strong> ${student.name}</p>
                <p><strong>Age:</strong> ${student.age}</p>
                <p><strong>Grade:</strong> ${student.grade}</p>
            </div>
        ;

        enrollmentForm.reset();

    });
}

// =========================
// Profile Page
// =========================

const showEmail = document.getElementById("showEmail");
const showPhone = document.getElementById("showPhone");
const hideInfo = document.getElementById("hideInfo");
const contactInfo = document.getElementById("contactInfo");

if (showEmail) {

    showEmail.addEventListener("click", function() {
        contactInfo.textContent = "Email: amina@student.com";
    });

    showPhone.addEventListener("click", function() {
        contactInfo.textContent = "Phone: +93 700 123 456";
    });

    hideInfo.addEventListener("click", function() {
        contactInfo.textContent = "Contact information hidden.";
    });

}

const updateStatusBtn = document.getElementById("updateStatusBtn");

if (updateStatusBtn) {

    updateStatusBtn.addEventListener("click", function() {

        const newStatus = document.getElementById("statusInput").value;
        const statusText = document.getElementById("studentStatus");

        if (newStatus === "") {
            alert("Please enter a status.");
            return;
        }

        statusText.textContent = newStatus;

    });

}

// =========================
// Courses Page
// =========================

const coursesContainer = document.getElementById("coursesContainer");

if (coursesContainer) {

    const courses = [
        {
            name: "Web Development",
            instructor: "Mr. David",
            grade: "10",
            description: "Learn HTML CSS and JavaScript.",
            image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600"
        },
        {
            name: "Artificial Intelligence",
            instructor: "Ms. Sara",
            grade: "11",
            description: "Introduction to AI and machine learning.",
            image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=600"
        }
    ];

    function renderCourses(courseArray) {

        coursesContainer.innerHTML = "";

        for (const course of courseArray) {

            coursesContainer.innerHTML += `
                <div class="course-card">
                    <img src="${course.image}" alt="${course.name}">

                    <div class="course-content">
                        <h3>${course.name}</h3>
                        <p>${course.description}</p>

                        <button
                            class="details-btn"
                            data-name="${course.name}"
                            data-instructor="${course.instructor}"
                            data-grade="${course.grade}"
                            data-description="${course.description}">
                            View Course Details
                        </button>
                    </div>
                </div>
            `;

        }

        const detailButtons = document.querySelectorAll(".details-btn");

        detailButtons.forEach(button => {

            button.addEventListener("click", function() {

                const details = document.getElementById("courseDetails");

                details.innerHTML = `
                    <h3>${this.dataset.name}</h3>
                    <p><strong>Instructor:</strong> ${this.dataset.instructor}</p>
                    <p><strong>Grade:</strong> ${this.dataset.grade}</p>
                    <p>${this.dataset.description}</p>
                `;

            });

        });

    }

    renderCourses(courses);

    const courseForm = document.getElementById("courseForm");

    courseForm.addEventListener("submit", function(event) {

        event.preventDefault();
        const newCourse = {
            name: document.getElementById("courseName").value,
            instructor: document.getElementById("courseInstructor").value,
            grade: document.getElementById("courseGrade").value,
            description: document.getElementById("courseDescription").value,
            image: document.getElementById("courseImage").value
        };

        if (
            newCourse.name === "" ||
            newCourse.instructor === "" ||
            newCourse.grade === "" ||
            newCourse.description === "" ||
            newCourse.image === ""
        ) {
            alert("Please fill all fields.");
            return;
        }

        courses.push(newCourse);

        renderCourses(courses);

        courseForm.reset();

    });

    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(button => {

        button.addEventListener("click", function() {

            const grade = this.dataset.grade;

            if (grade === "all") {
                renderCourses(courses);
            } else {

                const filteredCourses = courses.filter(course => course.grade === grade);

                renderCourses(filteredCourses);
            }

        });

    });

}

// =========================
// Contact Page
// =========================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value;
        const email = document.getElementById("contactEmail").value;
        const message = document.getElementById("contactMessage").value;

        const result = document.getElementById("contactResult");

        if (name === "" || email === "" || message === "") {
            result.textContent = "Please fill all fields.";
            result.style.color = "red";
            return;
        }

        result.textContent = "Message sent successfully!";
        result.style.color = "green";

        contactForm.reset();

    });

}