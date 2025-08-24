var quotes=[
    `<p>"Be the change that you wish to see in the world."</p><p>--Mahatma Gandhi</p>`,
    `<p>"If you tell the truth, you don't have to remember anything."</p><p>--Mark Twain</p>`,
    `<p>"Live as if you were to die tomorrow. Learn as if you were to live forever."</p><p>--Mahatma Gandhi</p>`,
    `<p>"The truth is, everyone is going to hurt you. You just got to find the ones worth suffering for."</p>--Bob Marley`,
    `<p>"Do what you can, with what you have, where you are."</p><p>--Theodore Roosevelt</p>`
];

var lastIndex = -1;

function RandomQuote() {
var randomIndex;

do {
    randomIndex = Math.floor(Math.random() * quotes.length);
} while (randomIndex === lastIndex);

document.getElementById("output").innerHTML = quotes[randomIndex];

lastIndex = randomIndex;
}