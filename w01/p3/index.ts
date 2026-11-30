
interface Course {
    code: string;
    title: string;
    credits: number;
}

function calculateCredits(courses: Course[]): number {
    let total = 0;

    for (const course of courses) {
        total += course.credits;
    }

    return total;
}

const myCourses: Course[] = [
    {
        code: "CS101",
        title: "Introduction to Programming",
        credits: 3
    },
    {
        code: "CS102",
        title: "Computer Science",
        credits: 2
    },
    {
        code: "CS103",
        title: "Database",
        credits: 3
    }
];

console.log("Total Credits:", calculateCredits(myCourses));
