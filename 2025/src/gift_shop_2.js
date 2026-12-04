import {readFileSync} from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const div = (a, b) => Math.trunc(a / b);

const sumForLength = (k, a, b) => {
    const exact = new Map();
    let total = 0;
    for (let d = 1; d < k; d++) {
        if (k % d !== 0) continue;
        let sum = considerNRepeatingDigits(d, k, a, b);
        for (const [p, prevSum] of exact) {
            if (d % p === 0) sum -= prevSum;
        }
        exact.set(d, sum);
        total += sum;
    }
    return total;
};

const considerNRepeatingDigits = (n, k, a, b) => {
    let factor, start, end;
    factor = 1;
    for (let i = 0; i < (k / n) - 1; i++) {
        factor *= Math.pow(10, n);
        factor++;
    }
    if (a % factor == 0){
        start = div(a, factor);
    } else {
        start = div(a, factor) + 1;
    }
    end = div(b, factor);
    return (start <= end) ? factor * (div((end * (end+1)), 2) - div((start * (start-1)), 2)) : 0;
}

const giftShop = () => {
    try {
        const input = readFileSync(join(__dirname, '..', 'input', 'day2.txt'), 'utf8');
        let ranges = input.trim().split(",");
        let ans = 0;
        let a, b, aLen, bLen;
        for (let range of ranges){
            let rangeSplit = range.split("-");
            aLen = rangeSplit[0].length;
            bLen = rangeSplit[1].length;
            a = parseInt(rangeSplit[0], 10);
            b = parseInt(rangeSplit[1], 10);

            if (aLen == bLen){
                ans += sumForLength(aLen, a, b);
            } else {
                ans += sumForLength(aLen, a, Math.pow(10, aLen)-1);
                for (let i = aLen + 1; i < bLen; i++) {
                    ans += sumForLength(i, Math.pow(10, i-1), Math.pow(10, i)-1);
                }
                ans += sumForLength(bLen, Math.pow(10, bLen-1), b);
            }
        }
        console.log(ans);
    } catch(err) {
        console.log(err);
    }
}

giftShop()