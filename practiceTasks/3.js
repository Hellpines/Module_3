async function findPrimes(start, end) {
    const startTime = performance.now();
    let totalPrimes = 0;
    const range = end - start;
    const step = Math.floor(range / 10);
    let nextProgress = start + step;
    let currentPercentage = 10;

    const isPrime = (num) => {
        if (num < 2) {
            return false;
        }

        for (let i = 2, s = Math.sqrt(num); i <= s; i++) {
            if (num % i === 0) {
                return false;
            }
        }

        return true;
    };

    const chunkSize = 50000;

    for (let i = start; i <= end; i++) {
        if (isPrime(i)) totalPrimes++;

        if (i >= nextProgress && currentPercentage <= 100) {
            console.log(`Progress: ${currentPercentage}%`);
            nextProgress += step;
            currentPercentage += 10;
        }

        if (i % chunkSize === 0) {
            await new Promise(resolve => setTimeout(resolve, 0));
        }
    }

    const endTime = performance.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);

    console.log(`Result count of primes: ${totalPrimes}`);
    console.log(`Duration: ${duration} sec.`);
}

findPrimes(1, 100000000);