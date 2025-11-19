
let jokeContainer=document.querySelector("#jokeContainer")
let punchline=document.querySelector("#punchline")
let generateBtn=document.querySelector("#jokeBtn")




const jokes = [
  { setup: "Why don't scientists trust atoms?", punchline: "Because they make up everything." },
  { setup: "Why did the scarecrow win an award?", punchline: "He was outstanding in his field." },
  { setup: "Why did the tomato blush?", punchline: "It saw the salad dressing." },
  { setup: "How does a penguin build its house?", punchline: "Igloos it together." },
  { setup: "Why don't programmers like nature?", punchline: "Too many bugs." },
  { setup: "How do you organize a space party?", punchline: "You planet." },
  { setup: "Why did the bicycle fall over?", punchline: "It was two-tired." },
  { setup: "What do you call fake spaghetti?", punchline: "An impasta." },
  { setup: "Why did the math book look sad?", punchline: "It had too many problems." },
  { setup: "What do you call cheese that isn't yours?", punchline: "Nacho cheese." },

  { setup: "Why was the computer cold?", punchline: "It left its Windows open." },
  { setup: "Why did the cookie go to the doctor?", punchline: "It felt crummy." },
  { setup: "How do cows stay updated?", punchline: "They read the moos-paper." },
  { setup: "Why did the golfer bring two pants?", punchline: "In case he got a hole in one." },
  { setup: "What do you call a belt made of watches?", punchline: "A waist of time." },

  { setup: "Why did the coffee file a police report?", punchline: "It got mugged." },
  { setup: "Why did the smartphone go to school?", punchline: "It wanted to be smarter." },
  { setup: "What do you call an alligator in a vest?", punchline: "An investigator." },
  { setup: "Why don't skeletons fight?", punchline: "They don't have the guts." },
  { setup: "Why was the broom late?", punchline: "It overswept." },

  { setup: "Why did the picture go to jail?", punchline: "It was framed." },
  { setup: "How do you make holy water?", punchline: "You boil the hell out of it." },
  { setup: "Why did the student eat his homework?", punchline: "The teacher said it was a piece of cake." },
  { setup: "What did one eye say to the other eye?", punchline: "Something between us smells." },
  { setup: "Why do bees have sticky hair?", punchline: "Because they use honeycombs." },

  { setup: "Why did the music teacher go to jail?", punchline: "She got caught with too many sharp objects." },
  { setup: "What do you call a factory that makes good products?", punchline: "A satis-factory." },
  { setup: "Why did the stadium get hot?", punchline: "All the fans left." },
  { setup: "How does a train eat?", punchline: "It goes chew-chew." },
  { setup: "Why was the math lecture long?", punchline: "The professor kept going off on a tangent." },

  { setup: "Why did the grape stop?", punchline: "It ran out of juice." },
  { setup: "Why do programmers prefer dark mode?", punchline: "Because light attracts bugs." },
  { setup: "What did the ocean say to the beach?", punchline: "Nothing, it just waved." },
  { setup: "Why did the balloon go near the needle?", punchline: "It wanted to be a pop star." },
  { setup: "Why don't eggs tell jokes?", punchline: "They'd crack each other up." },

  { setup: "What's an astronaut’s favorite key?", punchline: "The space bar." },
  { setup: "Why was the computer tired?", punchline: "It had too many tabs open." },
  { setup: "How do you catch a squirrel?", punchline: "Climb a tree and act like a nut." },
  { setup: "Why did the rooster cross the road?", punchline: "To prove he wasn’t chicken." },
  { setup: "Why did the pencil quit?", punchline: "It couldn’t handle the pressure." },

  { setup: "What do you call a sleeping bull?", punchline: "A bulldozer." },
  { setup: "What did one wall say to the other?", punchline: "I'll meet you at the corner." },
  { setup: "Why do fish live in salt water?", punchline: "Because pepper makes them sneeze." },
  { setup: "Why couldn't the leopard hide?", punchline: "Because he was always spotted." },
  { setup: "What did the zero say to the eight?", punchline: "Nice belt!" },

  { setup: "Why did the chicken join a band?", punchline: "Because it had the drumsticks." },
  { setup: "Why don’t farms keep secrets?", punchline: "Because the potatoes have eyes." },
  { setup: "Why was the calendar popular?", punchline: "It had a lot of dates." },
  { setup: "Why did the banana go to the doctor?", punchline: "It wasn’t peeling well." },
  { setup: "Why did the cloud stay home?", punchline: "It was feeling under the weather." }
];



generateBtn.addEventListener("click", ()=>{
    let jokes=randomizeJokes()

    jokeContainer.textContent=jokes.setup
    punchline.textContent=jokes.punchline
})

function randomizeJokes(){
    let jokesLength=jokes.length

    const randomJokes= Math.floor(Math.random()*jokesLength)

    return jokes[randomJokes]
}

