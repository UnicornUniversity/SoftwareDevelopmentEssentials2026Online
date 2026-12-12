function sayWord(word){
    let wordToProcess = word;
    while(wordToProcess.length > 0){
        console.log(wordToProcess);
        wordToProcess = wordToProcess.substring(1);
    }
}

sayWord("abracadabra");

function sayWordRecur(word){
    console.log(word);
    if (word.length > 0) sayWordRecur(word.substring(1));
}

sayWordRecur("abracadabra");

// TODO trampoline