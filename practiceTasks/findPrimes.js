async function findPrimes(start, end, chunkSize) {
    const startTime = performance.now();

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
        if (isPrimeBase[p]) primes.push(p);
    }

    let currentStart = Math.max(start, 2);
    const totalRange = end - currentStart + 1;

    let processed = 0;
    let totalPrimes = 0;
    let lastProgress = 0;

    const nextMultiple = new Array(primes.length);
    for (let i = 0; i < primes.length; i++) {
        const p = primes[i];
        let first = Math.ceil(currentStart / p) * p;
        if (first < p * p) first = p * p;
        nextMultiple[i] = first;
    }

    async function processChunk(localStart, currentEnd) {
        return Promise.resolve().then(() => {
            const rangeSize = currentEnd - localStart + 1;
            const chunk = new Array(rangeSize).fill(true);

            for (let i = 0; i < primes.length; i++) {
                const p = primes[i];
                let j = nextMultiple[i];

                while (j <= currentEnd) {
                    chunk[j - localStart] = false;
                    j += p;
                }

                nextMultiple[i] = j;
            }

            let count = 0;
            for (let i = 0; i < rangeSize; i++) {
                if (chunk[i]) count++;
            }

            return count;
        });
    }

    while (currentStart <= end) {
        const currentEnd = Math.min(currentStart + chunkSize - 1, end);

        const count = await processChunk(currentStart, currentEnd);

        totalPrimes += count;
        processed += (currentEnd - currentStart + 1);

        const progress = Math.floor((processed / totalRange) * 100);
        if (progress >= lastProgress + 10) {
            console.log(`Progress: ${progress}%`);
            lastProgress = Math.floor(progress / 10) * 10;
        }

        currentStart += chunkSize;
    }

    const duration = ((performance.now() - startTime) / 1000).toFixed(2);
    console.log(`Result count: ${totalPrimes}`);
    console.log(`Duration: ${duration} sec.`);
}

findPrimes(1, 100000000, 1);