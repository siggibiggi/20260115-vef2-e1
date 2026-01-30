import fs from 'node:fs/promises'
import { parseLine } from './lib/parse.js';

const maxpercat = 5



function htmlQ(q){
  //alt gr + ´ = `
  const html = `
    <section>
      <h3>${q.que}</h3>
      <div>
        <p class="answer">${q.ans}</p>
        <button class="show">show</button>
        <section class="buttons">
          <button class="correct">correct?</button>
          <button class="wrong">wrong?</button>
          <h4 class="feedback">CORRECT!</h4>
          <h4 class="feedbackwrong">WRONG!</h4>
        </section>
      </div>
    </section>
  `;

  return html
}

function createIndex(indexes){
  const html = `
  <!DOCTYPE html>
    <html lang="is">
    <head>
      <meta charset="UTF-8"> 
      <title>Quiz App</title>
      <link rel="stylesheet" href="./styles.css">
    </head>
    <section class="links">
      <a href="./sub/${indexes[1]}.html">${indexes[1]}</a>
      <h3>
        history is history
      </h3>
      <a href="./sub/${indexes[2]}.html">${indexes[2]}</a>
      <h3>
        history is planets and such
      </h3>
      <a href="./sub/${indexes[3]}.html">${indexes[3]}</a>
      <h3>
        literature is books
      </h3>
      <a href="./sub/${indexes[4]}.html">${indexes[4]}</a>
      <h3>
        politics is government stuff
      </h3>
      <a href="./sub/${indexes[5]}.html">${indexes[5]}</a>
      <h3>
        geography is iceland and co
      </h3>
      <a href="./sub/${indexes[6]}.html">${indexes[6]}</a>
      <h3>
        music is songs and singers
      </h3>
      <a href="./sub/${indexes[7]}.html">${indexes[7]}</a>
      <h3>
        sports is football
      </h3>
    </section>
  `
  return html
}

function typeanddiff(qq, category, difficulty, amount){
  return qq
    .filter(q => q.catN === category.toString() && q.qual === difficulty.toString())
    .slice(0,amount);
}

//main gæti heitið hvað sem er, main er meaningless í javascript.
async function main() {
  const distPath = './dist';
  await fs.mkdir(distPath)

  const content = await fs.readFile('src/data/questions.csv', 'utf-8')
  //slice er gott til að vinna með færri gögn. .slice(0,10)
  const lines = content.split('\n')
  
  //sama og að neðan
  //const questions = lines.map(parseLine)

  const questions = []

  for(const line of lines) {
    const q = parseLine(line);

    if (q !== null) {
      questions.push(q);
    }
  }

  /*
  const uniqueSubC = [...new Set(questions.map(q => q.subC))];

  console.log(uniqueSubC);
  */

  // "int i = 0; i < lines.length; i++" og "String line = lines[i]"
  // is is index, of is the data
  /*
  for (const line of lines) {
    
    questions.push(parseLine(line))
  }

  console.log(questions)
  */
  

  //filter og slice
  /*
  const qualityHistoryQ = questions
    .filter(q => q.catN === '4' && q.qual === '3')
    .slice(0,maxpercat);
  */

  //console.log(qualityHistoryQ)

  //const output = htmlQ(qualityHistoryQ[0])
  
  /*
  const output = qualityHistoryQ.map(htmlQ).join('\n')
  const path = "./dist/saga.html";
  fs.writeFile(path, output, 'utf-8')
  */
  const numbertocat = {
    1: "history",
    2: "astronomy",
    3: "literature",
    4: "politics",
    5: "geography",
    6: "music",
    7: "sports"
  };

  fs.writeFile("./dist/index.html", createIndex(numbertocat), 'utf-8')

  const distPath2 = './dist/sub';
  await fs.mkdir(distPath2)

  for (let i = 1; i <= 7; i++) {
    const catquestions = typeanddiff(questions,i,3,maxpercat)
    const questionsHtml = catquestions.map(htmlQ).join('\n')

    const output = `
    <!DOCTYPE html>
    <html lang="is">
    <head>
      <meta charset="UTF-8"> 
      <title>Quiz App</title>
      <link rel="stylesheet" href="../styles.css">
    </head>
      <section>
      <h3>score</h3>
      <p class="score">0</p>
      <h3>wrong</h3>
      <p class="wrongscore">0</p>
      </section>
      <div class="container">
        ${questionsHtml}
      </div>
      <script src="../scripts.js"></script>
    `;

    fs.writeFile(`./dist/sub/${numbertocat[i]}.html`, output, 'utf-8')
  }
}

//Hér er bara kallað á main með error handling
main().catch((error) => {
  console.error('error generating', error);
});
