function calculateGrade(score) {
    if (typeof score !== "number") {
        return "Input harus berupa angka";
    }

    if (score < 0 || score > 100) {
        return "Nilai harus antara 0 sampai 100";
    }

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

console.log(`Nilai Huruf: ${calculateGrade(studentScore)}`);