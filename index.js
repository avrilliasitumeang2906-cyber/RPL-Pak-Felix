function nilai(n) {
    if (n >= 85) {
        return "A";
    } else {
        if (n >= 70) {
            return "B";
        } else {
            if (n >= 60) {
                return "C";
            } else {
                if (n >= 50) {
                    return "D";
                } else {
                    return "E";
                }
            }
        }
    }
}

console.log(nilai(75));