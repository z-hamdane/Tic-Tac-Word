import words from "./words"

//extracts a list of substrings (including the character at index) that could constitute a word 
const extractWords = (array,index,axis) => {

        var [min,max] = [index-1,index+1]
        const wordlist = []

        var string = array[index].letter  
        const buffer = [[string,index,axis]]

        while(max < array.length && array[max].state == "active"){
            string = string + array[max].letter
            buffer.push([string,index,axis])
            max++
        }
        wordlist.push(...buffer)

        while(min >= 0 && array[min].state== "active"){
            for(const i in buffer){
                buffer[i]  = [array[min].letter+buffer[i][0],min,axis]  
            }
            wordlist.push(...buffer)
            min--
        }
        return wordlist.filter(w=>w[0].length > 1)
    }


//looks for a word from the dictionary (words) in the wordlist
const findWord = (wordlist,validateWord) => {
    
    for(const word of wordlist)
        if(words.has(word[0]))
        {
            validateWord(word)
            break
        }
}
 
export { extractWords, findWord };