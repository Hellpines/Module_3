function isPrime(num) {
    if (num <= 3) return num > 1;
    if (num % 2 === 0 || num % 3 === 0) return false;
    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) {
            return false;
        }
    }
    return true;
}

async function findPrimes(start, end, chunkSize = 100, batchSize = 1000) {
    const chunks = [];
    for (let i = start; i <= end; i += chunkSize) {
        chunks.push([i, Math.min(end, i + chunkSize - 1)]);
    }

    let currentChunk = 0;
    let totalPrimes = 0;
    let nextProgress = 10
    const totalChunks = chunks.length;
    const startTime = performance.now();


    while (currentChunk < totalChunks) {
        const batch = chunks.slice(currentChunk, currentChunk + batchSize);

        const result = await Promise.all(batch.map(([chunkStart, chunkEnd]) => {
            let count = 0;
            for (let i = chunkStart; i <= chunkEnd; i++) {
                if (isPrime(i)) {
                    count++;
                }

            }
            return count;
        }))

        totalPrimes += result.reduce((acc, el) => acc + el, 0)
        currentChunk += batch.length;

        const progress = (currentChunk / totalChunks) * 100;
        if (progress >= nextProgress) {
            console.log("Progress: ", nextProgress);
            nextProgress += 10;
        }
    }

    const endTime = performance.now() - startTime;
    console.log("Result: ", totalPrimes);
    console.log("Time: ", endTime.toFixed(2));

    return totalPrimes;
}

console.log(findPrimes(0, 10000000));