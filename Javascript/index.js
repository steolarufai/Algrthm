const readline = require('readline');

// Create interface for input/output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Ask for input
rl.question("Enter a sentence ending with a period: ", function(sentence) {
  let charCount = 0;
  let wordCount = 0;
  let vowelCount = 0;

  const vowels = ['a', 'e', 'i', 'o', 'u'];

  for (let i = 0; i < sentence.length; i++) {
    let char = sentence[i];
    charCount++;

    if (vowels.includes(char.toLowerCase())) {
      vowelCount++;
    }

    if (char === ' ') {
      wordCount++;
    }
  }

  if (charCount > 1 && sentence.endsWith('.')) {
    wordCount++;
  }

  console.log("Length of the sentence:", charCount);
  console.log("Number of words:", wordCount);
  console.log("Number of vowels:", vowelCount);

  rl.close();
});
