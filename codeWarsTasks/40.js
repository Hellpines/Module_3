function countGrade(scores) {
    const resultObj = { S: 0, A: 0, B: 0, C: 0, D: 0, X: 0 };

    resultObj.S = scores.filter(score => score === 100).length;
    resultObj.A = scores.filter(score => score >= 90 && score < 100).length;
    resultObj.B = scores.filter(score => score >= 80 && score < 90).length;
    resultObj.C = scores.filter(score => score >= 60 && score < 80).length;
    resultObj.D = scores.filter(score => score >= 0 && score < 60).length;
    resultObj.X = scores.filter(score => score === -1).length;

    return resultObj;
}