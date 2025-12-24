var quotes = [
  {
    body: "“Be yourself; everyone else is already taken.”",
    author: "― Oscar Wilde",
  },
  {
    body: "“I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.”",
    author: "― Marilyn Monroe",
  },
  {
    body: "“So many books, so little time.”",
    author: "― Frank Zappa",
  },
  {
    body: "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
    author: "― Albert Einstein",
  },
  {
    body: "“A room without books is like a body without a soul.”",
    author: "― Marcus Tullius Cicero",
  },
];

var oldIndex;
var currentIndex;

function displayQuote() {
  currentIndex = Math.floor(Math.random() * quotes.length);
  if (currentIndex != oldIndex) {
    document.getElementById("quote").innerHTML = quotes[currentIndex].body;
    document.getElementById("quote-author").innerHTML =
      quotes[currentIndex].author;

    oldIndex = currentIndex;
  } else {
    alert("Quote already displayed! Try again");
  }
}
