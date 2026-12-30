
const PAYMENT_LINKS_BY_PRICE = {
    999: "https://rzp.io/rzp/BPiWgcw",
    799: "https://rzp.io/rzp/OjKSRc4",
    699: "https://rzp.io/rzp/H3ALJbK"
};

window.NASKILL_COURSES = [

    {
        id: "cybersecurity",
        number: "01",
        category: "Cybersecurity",
        title: "Cybersecurity & Ethical Hacking",
        short: "Learn cybersecurity and ethical hacking fundamentals.",
        description: "Build a strong foundation in cybersecurity, network security, ethical hacking and vulnerability assessment.",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=85",
        price: "₹999",
        level: "Beginner to Intermediate",
        topics: [
            "Cybersecurity fundamentals",
            "Networking fundamentals",
            "Linux fundamentals",
            "Ethical hacking concepts",
            "Vulnerability assessment",
            "Web application security"
        ],
        outcomes: [
            "Understand cybersecurity fundamentals",
            "Identify common security vulnerabilities",
            "Understand ethical hacking methodologies",
            "Build a foundation for cybersecurity careers"
        ]
    },

    {
        id: "java",
        number: "02",
        category: "Programming",
        title: "Java Programming",
        short: "Master Java programming from the basics.",
        description: "Learn Java programming concepts, object-oriented programming, data structures and practical application development.",
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=85",
        price: "₹799",
        level: "Beginner to Intermediate",
        topics: [
            "Introduction to Java",
            "Variables and data types",
            "Conditional statements",
            "Loops and arrays",
            "Object-oriented programming",
            "Exception handling",
            "Collections framework"
        ],
        outcomes: [
            "Write Java programs",
            "Understand object-oriented programming",
            "Work with Java collections",
            "Build a foundation for Java development"
        ]
    },

    {
        id: "javascript",
        number: "03",
        category: "Programming",
        title: "JavaScript Development",
        short: "Learn modern JavaScript development.",
        description: "Understand JavaScript fundamentals, DOM manipulation, functions, asynchronous programming and modern development concepts.",
        image: "https://images.unsplash.com/photo-1576831433668-6c3b5d9f5b1b?auto=format&fit=crop&w=1200&q=85",
        price: "₹799",
        level: "Beginner to Intermediate",
        topics: [
            "JavaScript fundamentals",
            "Variables and data types",
            "Functions",
            "Arrays and objects",
            "DOM manipulation",
            "Events",
            "Asynchronous JavaScript"
        ],
        outcomes: [
            "Write JavaScript programs",
            "Create interactive web pages",
            "Understand asynchronous programming",
            "Build a foundation for frontend development"
        ]
    },

    {
        id: "web-technologies",
        number: "04",
        category: "Web Development",
        title: "Web Technologies",
        short: "Learn HTML, CSS and website development.",
        description: "Learn the essential technologies used to build modern websites, including HTML, CSS, responsive layouts and frontend fundamentals.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
        price: "₹699",
        level: "Beginner",
        topics: [
            "HTML fundamentals",
            "HTML forms",
            "CSS fundamentals",
            "Flexbox and Grid",
            "Responsive web design",
            "Website layouts",
            "Frontend development"
        ],
        outcomes: [
            "Create structured websites",
            "Design responsive web pages",
            "Understand HTML and CSS",
            "Build basic websites independently"
        ]
    },

    {
        id: "python",
        number: "05",
        category: "Programming",
        title: "Python Programming",
        short: "Start programming with Python.",
        description: "Learn Python programming from the basics, including variables, functions, collections, file handling and practical programming.",
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=85",
        price: "₹799",
        level: "Beginner to Intermediate",
        topics: [
            "Python introduction",
            "Variables and data types",
            "Conditional statements",
            "Loops",
            "Functions",
            "Lists and dictionaries",
            "File handling"
        ],
        outcomes: [
            "Write Python programs",
            "Understand programming fundamentals",
            "Work with Python collections",
            "Develop basic Python applications"
        ]
    },

    {
        id: "sql-database",
        number: "06",
        category: "Database",
        title: "SQL & Database Management",
        short: "Learn SQL and database management.",
        description: "Understand relational databases, SQL queries, data manipulation, database design and database management fundamentals.",
        image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1200&q=85",
        price: "₹699",
        level: "Beginner to Intermediate",
        topics: [
            "Database fundamentals",
            "Relational databases",
            "SQL commands",
            "SELECT queries",
            "INSERT, UPDATE and DELETE",
            "Joins",
            "Database design"
        ],
        outcomes: [
            "Write SQL queries",
            "Manage relational databases",
            "Understand database relationships",
            "Retrieve and manipulate data"
        ]
    },

    {
        id: "aws-cloud",
        number: "07",
        category: "Cloud Computing",
        title: "AWS Cloud Computing",
        short: "Learn cloud computing with AWS.",
        description: "Understand cloud computing concepts and AWS services, including compute, storage, networking and cloud infrastructure fundamentals.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=85",
        price: "₹999",
        level: "Beginner to Intermediate",
        topics: [
            "Cloud computing fundamentals",
            "AWS introduction",
            "Amazon EC2",
            "Amazon S3",
            "AWS IAM",
            "Amazon RDS",
            "Cloud infrastructure"
        ],
        outcomes: [
            "Understand cloud computing",
            "Identify essential AWS services",
            "Understand cloud infrastructure",
            "Build a foundation for AWS learning"
        ]
    }

];

// Automatically assign Razorpay payment links.

window.NASKILL_COURSES.forEach(course => {

    const amount = Number(
        String(course.price).replace(/[^\d]/g, "")
    );

    course.paymentLink =
        PAYMENT_LINKS_BY_PRICE[amount] || "";

});

// Verify catalogue initialization.

console.log(
    "NaSkill courses loaded:",
    window.NASKILL_COURSES.length
);
