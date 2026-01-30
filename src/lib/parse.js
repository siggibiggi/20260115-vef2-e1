export function parseQuestions() {
  return 'test';
}

export function parseLine(line) {
  //checkar á ef empty, fyrir parse test thingy
  if (typeof line !== 'string' || line.length === 0) {
    return null;
  }

  //býr til fylki
  //const split = line.split(',')

  //chatgpt prompt: regex, split by comma but not comma surrounded by 2 "
  const split = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);

  //hægt er að printa arrays
  //console.log(split)

  const catN = split[0];
  const subC = split[1];
  const diff = split[2];
  const qual = split[3];
  const que = split[4];
  const ans = split[5];

  //object
  const q = {
    catN,
    subC,
    diff,
    qual,
    que,
    ans,
  }
  return(q)
}