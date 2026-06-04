function calculateGrade(score) {
    if (score >= 85) {
        return "A";
    }

    if (score >= 70) {
        return "B";
    }

    if (score >= 60) {
        return "C";
    }

    if (score >= 50) {
        return "D";
    }

    return "E";
}

const studentScore = 75;

console.log(calculateGrade(studentScore));