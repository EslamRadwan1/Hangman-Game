// Letters
const letters = "abcdefghijklmnopqrstuvwxyz";

// Get Array From Letters
const lettersArray = Array.from(letters);

// Select Letters Container
const lettersContainer = document.querySelector(".letters");

// Generate Letters
lettersArray.forEach((letter) => {
  // Create Span
  const span = document.createElement("span");

  // Create Letter Text Node
  let theLetter = document.createTextNode(letter);

  // Append The Letter To Span
  span.appendChild(theLetter);

  // Add Class On Span
  span.classList.add("letter-box");

  // Append Span To The Letters Container
  lettersContainer.appendChild(span);
});

// Object Of Words + Categories
const words = {
  programming: [
    "javascript",
    "typescript",
    "python",
    "java",
    "golang",
    "scala",
    "fortran",
    "mysql",
    "mongodb",
    "react",
    "angular",
    "vue",
    "nodejs",
    "express",
    "laravel",
    "django",
    "flask",
    "bootstrap",
    "tailwind",
    "github",
    "gitlab",
    "docker",
    "kubernetes",
    "linux",
    "ubuntu",
    "windows",
    "android",
    "ios",
    "firebase",
    "redux",
  ],

  movies: [
    "inception",
    "interstellar",
    "parasite",
    "memento",
    "whiplash",
    "coco",
    "up",
    "gladiator",
    "avatar",
    "titanic",
    "rocky",
    "joker",
    "batman",
    "superman",
    "deadpool",
    "shrek",
    "frozen",
    "moana",
    "encanto",
    "cars",
    "ratatouille",
    "aladdin",
    "dune",
    "matrix",
    "casablanca",
    "goodfellas",
    "godfather",
    "scarface",
    "alien",
    "terminator",
  ],

  people: [
    "einstein",
    "newton",
    "tesla",
    "darwin",
    "cleopatra",
    "alexander",
    "napoleon",
    "lincoln",
    "mandela",
    "gandhi",
    "mozart",
    "beethoven",
    "shakespeare",
    "aristotle",
    "plato",
    "socrates",
    "davinci",
    "picasso",
    "disney",
    "musk",
    "jobs",
    "gates",
    "zuckerberg",
    "ronaldo",
    "messi",
    "pele",
    "maradona",
    "neymar",
    "salah",
    "benzema",
  ],

  countries: [
    "egypt",
    "palestine",
    "syria",
    "yemen",
    "iraq",
    "qatar",
    "bahrain",
    "jordan",
    "lebanon",
    "morocco",
    "algeria",
    "tunisia",
    "libya",
    "sudan",
    "canada",
    "brazil",
    "argentina",
    "france",
    "germany",
    "italy",
    "spain",
    "portugal",
    "turkey",
    "japan",
    "china",
    "india",
    "pakistan",
    "mexico",
    "australia",
    "norway",
  ],

  animals: [
    "lion",
    "tiger",
    "elephant",
    "giraffe",
    "zebra",
    "monkey",
    "gorilla",
    "panda",
    "kangaroo",
    "rabbit",
    "hamster",
    "dolphin",
    "whale",
    "shark",
    "octopus",
    "penguin",
    "eagle",
    "falcon",
    "parrot",
    "peacock",
    "camel",
    "horse",
    "donkey",
    "buffalo",
    "cheetah",
    "leopard",
    "hyena",
    "wolf",
    "fox",
    "bear",
  ],

  sports: [
    "football",
    "basketball",
    "volleyball",
    "tennis",
    "cricket",
    "baseball",
    "boxing",
    "wrestling",
    "swimming",
    "cycling",
    "running",
    "fencing",
    "karate",
    "judo",
    "taekwondo",
    "golf",
    "handball",
    "hockey",
    "badminton",
    "surfing",
  ],

  food: [
    "pizza",
    "burger",
    "pasta",
    "sandwich",
    "shawarma",
    "falafel",
    "kebab",
    "sushi",
    "ramen",
    "taco",
    "burrito",
    "croissant",
    "donut",
    "cookie",
    "brownie",
    "pancake",
    "waffle",
    "omelette",
    "salad",
    "steak",
    "chicken",
    "rice",
    "cheese",
    "butter",
    "yogurt",
    "banana",
    "orange",
    "mango",
    "grapes",
    "apple",
  ],

  brands: [
    "google",
    "apple",
    "microsoft",
    "amazon",
    "meta",
    "netflix",
    "spotify",
    "samsung",
    "xiaomi",
    "huawei",
    "oppo",
    "nike",
    "adidas",
    "puma",
    "gucci",
    "prada",
    "tesla",
    "ferrari",
    "bmw",
    "toyota",
  ],
};

// Get Random Property
let allKeys = Object.keys(words);

let randomPropNumber = Math.floor(Math.random() * allKeys.length);
let randomPropName = allKeys[randomPropNumber];

let randomPropValues = words[randomPropName];
let randomPropValueNumber = Math.floor(Math.random() * randomPropValues.length);
let randomPropValueName = randomPropValues[randomPropValueNumber];

// Set Category Info
const categoryName = document.querySelector(".category span");
categoryName.innerHTML = randomPropName;

// Select Letters Guess Element
let lettersGuessContainer = document.querySelector(".letters-guess");

// Convert Chosen Word to Array
let lettersAndSpace = Array.from(randomPropValueName);

lettersAndSpace.forEach((letter) => {
  let span = document.createElement("span");

  // if Letter Is Space
  if (letter === " ") {
    // Add Class To Span
    span.classList.add("with-space");
  }

  // Append Span To The Letters Guess container
  lettersGuessContainer.appendChild(span);
});

// Set Wrong Attempts
let wrongAttempts = 0;

// Select The Draw Element
const theDraw = document.querySelector(".hangman-draw");
const guessArea = document.querySelectorAll(".letters-guess span");

// Handle Clicking On Letters
document.addEventListener("click", (e) => {
  // Set The Chose Status
  let theStatus = false;

  if (e.target.className === "letter-box") {
    e.target.classList.add("clicked");

    // Get Clicked Letter
    let theclickedLetter = e.target.innerHTML.toLowerCase();

    lettersAndSpace.forEach((wordLetter, index) => {
      // If The Clicked Letter Equal To One Of The chosen Word Letter
      if (theclickedLetter === wordLetter.toLowerCase()) {
        theStatus = true;
        guessArea[index].append(theclickedLetter);
      }
    });

    // If Letter Is Wrong
    if (theStatus !== true) {
      // Increase The Wrong Attempts
      wrongAttempts++;
      theDraw.classList.add(`wrong-${wrongAttempts}`);
      e.target.classList.add("wrong");

      // Play Fail Sound
      document.getElementById("fail").play();

      if (wrongAttempts === 7) {
        endGame("lose");
        lettersContainer.classList.add("finished");
        document.getElementById("lose").play();
      }
    } else {
      e.target.classList.add("correct");
      let gussedWordValue = "";
      let guessedWord = Array.from(guessArea);
      guessedWord.forEach((span) => {
        gussedWordValue += span.innerHTML;
      });
      if (gussedWordValue === randomPropValueName.toLowerCase()) {
        endGame("win");
        lettersContainer.classList.add("finished");
        //Play Success Sound
        document.getElementById("success").play();
      }
    }
  }
});
function endGame(status) {
  const gameContainer = document.querySelector(".container");
  const div = document.createElement("div");
  const icon = document.createElement("i");
  const h2 = document.createElement("h2");
  const p = document.createElement("p");
  const wordDiv = document.createElement("div");
  const playAgain = document.createElement("button");

  div.classList.add("popup", `${status}`);

  icon.classList.add("fa-light", "fa-trophy-star");

  if (status === "win") h2.append("Winner!");
  else if (status === "lose") h2.append("Game Over!");

  p.append(`The Word Is`);

  wordDiv.classList.add("letters");

  lettersAndSpace.forEach((letter) => {
    const span = document.createElement("span");
    span.append(letter);
    wordDiv.append(span);
  });

  playAgain.append("Play Again");

  div.append(icon, h2, p, wordDiv, playAgain);

  gameContainer.appendChild(div);

  playAgain.addEventListener("click", () => {
    window.location.reload();
  });
}
