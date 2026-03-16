let text = "JavaScript juda qiziqarli dasturlash tili";

function countWords(){

    let words = text.split(" ");

    let count = words.length;

    console.log("Matn:",text);
    console.log("So'zlar soni:",count);

    for(let i=0;i<words.length;i++){

        console.log("So'z:",words[i]);

    }

}

countWords();