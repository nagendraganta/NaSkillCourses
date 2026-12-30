
document.addEventListener("DOMContentLoaded", () => {

    const root = document.getElementById("course-detail-content");

    if (!root) return;

    if (!window.NASKILL_COURSES) {
        root.innerHTML = `
            <h1>Courses could not be loaded.</h1>
            <a href="courses.html">Browse courses</a>
        `;
        return;
    }

    const id = new URLSearchParams(location.search).get("id");

    const course = window.NASKILL_COURSES.find(
        item => item.id === id
    );

    if (!course) {
        root.innerHTML = `
            <h1>Course not found</h1>
            <a href="courses.html">Browse courses</a>
        `;
        return;
    }

    document.title = `${course.title} | NaSkill`;

    const breadcrumb = document.getElementById("detail-crumb");

    if (breadcrumb) {
        breadcrumb.textContent = course.title;
    }

    root.innerHTML = `
        <div class="detail-grid">

            <div class="detail-main">

                <span class="eyebrow">
                    ${escapeHtml(course.category)}
                    / COURSE ${escapeHtml(course.number)}
                </span>

                <h1>${escapeHtml(course.title)}</h1>

                <p class="detail-intro">
                    ${escapeHtml(course.description)}
                </p>

                <img
                    class="detail-image"
                    src="${escapeHtml(course.image)}"
                    alt="${escapeHtml(course.title)}"
                >

                <section class="detail-content-section">
                    <span class="eyebrow">COURSE OVERVIEW</span>
                    <h2>What you'll explore.</h2>

                    <ul class="topic-list">
                        ${course.topics.map(topic => `
                            <li>
                                <span>✓</span>
                                ${escapeHtml(topic)}
                            </li>
                        `).join("")}
                    </ul>
                </section>

                <section class="detail-content-section">
                    <span class="eyebrow">YOUR TAKEAWAYS</span>
                    <h2>What you'll be able to do.</h2>

                    <ul class="topic-list">
                        ${course.outcomes.map(item => `
                            <li>
                                <span>✓</span>
                                ${escapeHtml(item)}
                            </li>
                        `).join("")}
                    </ul>
                </section>

            </div>

            <aside class="purchase-card">

                <span class="eyebrow">START LEARNING</span>

                <div class="purchase-price">
                    ${escapeHtml(course.price)}
                </div>

                <div class="purchase-divider"></div>

                <p class="purchase-level">
                    <span>Level</span>
                    <strong>${escapeHtml(course.level)}</strong>
                </p>

                <p class="purchase-level">
                    <span>Course</span>
                    <strong>Digital learning</strong>
                </p>

                <button
                    class="btn btn-gold buy-button"
                    id="buyCourseBtn"
                    type="button"
                >
                    Buy Now ↗
                </button>

                <p
                    class="purchase-note"
                    id="purchase-status"
                    role="status"
                    aria-live="polite"
                ></p>

                <p class="purchase-note">
                    Secure payment through Razorpay.
                </p>

                <a class="back-courses" href="courses.html">
                    ← Back to all courses
                </a>

            </aside>

        </div>
    `;

    const button = document.getElementById("buyCourseBtn");
    const status = document.getElementById("purchase-status");

    button.addEventListener("click", () => {

        if (!course.paymentLink) {
            status.textContent =
                "Payment link is not configured for this course.";
            return;
        }

        let paymentUrl;

        try {
            paymentUrl = new URL(course.paymentLink);

            if (
                paymentUrl.protocol !== "https:" ||
                paymentUrl.hostname !== "rzp.io"
            ) {
                throw new Error("Invalid payment link.");
            }

        } catch (error) {
            status.textContent =
                "Invalid Razorpay payment link. Please contact support.";
            return;
        }

        const confirmed = window.confirm(
            `Continue to pay ${course.price} for ${course.title}?`
        );

        if (!confirmed) return;

        status.textContent = "Redirecting to Razorpay...";

        window.location.assign(paymentUrl.href);

    });

});

function escapeHtml(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]
    );

}
