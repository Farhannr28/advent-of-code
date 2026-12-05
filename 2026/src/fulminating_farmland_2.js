import {readFileSync} from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const colorReverseSuccessor = new Map([
    ["r", "v"],
    ["y", "o"],
    ["g", "y"],
    ["b", "g"],
    ["v", "b"]
]);

const __dirname = dirname(fileURLToPath(import.meta.url));

const fulminatingFarmland = () => {
    try {
        const input = readFileSync(join(__dirname, '..', 'input', 'day2.txt'), 'utf8');
        const counter = new Map();
        for (let c of input){
            counter.set(c, (counter.get(c) || 0) + 1);
        }
        let ans = 6; // first red
        for (const [_, count] of counter){
            ans += (count - 1) * 6;
        }
        let transitionValue, pointer;
        for (const [color, _] of colorReverseSuccessor){
            if (counter.has(color)){
                pointer = color
                transitionValue = 5;
                while (!counter.has(colorReverseSuccessor.get(pointer))){
                    transitionValue--;
                    pointer = colorReverseSuccessor.get(pointer);
                }
                ans+=transitionValue;
            }
        }
        console.log(ans);
    } catch(err) {
        console.log(err);
    }
}

fulminatingFarmland()