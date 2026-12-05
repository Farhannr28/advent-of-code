import {readFileSync} from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const div = (a, b) => Math.trunc(a / b);

const giftShop = () => {
    try {
        const input = readFileSync(join(__dirname, '..', 'input', 'day2.txt'), 'utf8');
        let ranges = input.split(",");
        let ans = 0;
        let a, b, aLen, bLen, factor, start, end;
        for (let range of ranges){
            let rangeSplit = range.split("-");
            aLen = rangeSplit[0].length;
            bLen = rangeSplit[1].length;
            a = parseInt(rangeSplit[0], 10);
            b = parseInt(rangeSplit[1], 10);
            factor = Math.pow(10 , div(aLen, 2)) + 1;
            if (aLen == bLen){
                if (aLen % 2 == 1){
                    continue;
                }
            } else {
                if (aLen % 2 == 1) {
                    factor = Math.pow(10 , div(aLen, 2) + 1) + 1;
                    a = factor * Math.pow(10 , div(aLen, 2));
                }
                if (bLen % 2 == 1) {
                    b = (Math.pow(10, div(bLen,2)) + 1) * (Math.pow(10, div(bLen,2)) - 1);
                }
            }
            if (a % factor == 0){
                start = div(a, factor);
            } else {
                start = div(a, factor) + 1;
            }
            end = div(b, factor);
            if (start <= end) {
                ans += factor * (div((end * (end+1)), 2) - div((start * (start-1)), 2));
            }
        }
        console.log(ans);
    } catch(err) {
        console.log(err);
    }
}

giftShop();