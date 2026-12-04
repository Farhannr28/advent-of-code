using System;
using System.IO;


List<char> inputDirections = new List<char>();
List<int> inputRotations = new List<int>();

string filepath = "../input/day1.txt";

if (File.Exists(filepath)){
    foreach (string line in File.ReadAllLines(filepath)) {
        inputDirections.Add(line[0]);
        inputRotations.Add(int.Parse(line[1..]));
    }

    int curr = 50;
    int prev = 50;
    int ans = 0;

    for (int i=0; i<inputDirections.Count; i++) {
        prev = curr;
        curr = curr + ((inputDirections[i] == 'R' ? 1 : -1) * inputRotations[i]);
        if (curr <= 0 || curr >= 100){
            ans += (Math.Abs(curr) / 100);
            if (prev != 0 && prev * curr <= 0){
                ans++;
            }
        }
        curr = ((curr % 100) + 100) % 100;
        
    }

    Console.WriteLine(ans);
}