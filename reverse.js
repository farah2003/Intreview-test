export function reverseSentence(sentence) {
  // First sloution time complexity O(n) 
  // let arrays = sentence.split(" ");
  // let reversed = arrays.reverse();
  // let result = reversed.join(" ");
  // return result;

  //Second solution using the reduce method;
  return sentence.split(" ").reduce((reversed, word) => {
    return word + " " + reversed;
  },"").trim();

}
