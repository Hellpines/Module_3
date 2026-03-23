async function findPrimes(start, end, chunkSize) {
    const startTime = performance.now();
    let totalPrimes = 0;

    const limit = Math.floor(Math.sqrt(end));
    const primes = [];
    const isPrimeBase = new Array(limit + 1).fill(true);

    for (let p = 2; p * p <= limit; p++) {
        if (isPrimeBase[p]) {
            for (let i = p * p; i <= limit; i += p) {
                isPrimeBase[i] = false;
            }
        }
    }
    for (let p = 2; p <= limit; p++) {
        if (isPrimeBase[p]) {
            primes.push(p);
        }
    }

    let currentStart = Math.max(start, 2);

    const totalRange = end - start;
    let lastProgressPercent = 0;

    function chunkProcess(currentEnd) {
        const rangeSize = currentEnd - currentStart + 1;
        const chunk = new Array(rangeSize).fill(true);

        for (let p of primes) {
            let startIdx = Math.ceil(currentStart / p) * p;

            if (startIdx < p * p) startIdx = p * p;

            for (let j = Math.max(startIdx, p * p); j <= currentEnd; j += p) {
                chunk[j - currentStart] = false;
            }
        }

        let chunkPrimes = 0;
        for (let i = 0; i < rangeSize; i++) {
            if (chunk[i]) {
                chunkPrimes++;
            };
        }
        return chunkPrimes;
    }
    const chunkPromises = [];
    while (currentStart <= end) {
        let currentEnd = Math.min(currentStart + chunkSize - 1, end);
        const promise = (async () => {
            return chunkProcess(currentEnd);
        })()

        chunkPromises.push(promise);

        

        const currentProgress = Math.floor(((currentEnd - start) / totalRange) * 100);
        if (currentProgress >= lastProgressPercent + 10) {
            console.log(`Progress: ${currentProgress}%`);
            lastProgressPercent = currentProgress;
        }

        currentStart += chunkSize;
    }
    const result = await Promise.all(chunkPromises);

    for (let value of result) {
        totalPrimes += value
    }
    const duration = ((performance.now() - startTime) / 1000).toFixed(2);
    console.log(`Result count: ${totalPrimes}`);
    console.log(`Duration: ${duration} sec.`);
}

findPrimes(1, 100000000, 100);