import {readFileSync} from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const colorID = {
    "r": 0,
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5
}

const __dirname = dirname(fileURLToPath(import.meta.url));

const fulminatingFarmland = () => {
    try {
        const input = readFileSync(join(__dirname, '..', 'input', 'day2.txt'), 'utf8');
        let ans = 0;
        let curr = "r";
        for (let c of input){
            if (curr == c){
                ans += 6;
            }
            ans += (colorID[c] - colorID[curr] + 6) % 6;
            curr = c;
        }
        console.log(ans);
    } catch(err) {
        console.log(err);
    }
}

fulminatingFarmland()