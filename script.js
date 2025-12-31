
const quoteText = document.querySelector('.quote');
const authorText = document.querySelector('.author');
const newQuoteBtn = document.querySelector('.new-quote'); 
const popup=document.querySelector('.popup-container');
const popupBtn=document.querySelector('.about');
const closeBtn=document.querySelector('.close-btn');
const apiUrl = 'https://dummyjson.com/quotes/random';

async function getQuote() {
    quoteText.textContent = "Loading...";
    authorText.textContent = "";
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("API error");
        const data = await response.json();
        quoteText.textContent = `"${data.quote}"`;
        authorText.textContent = `- ${data.author}`;
    } catch (error) {
        quoteText.textContent = "Oops! Could not fetch a quote.";
        authorText.textContent = "";
        console.error(error);
    }
}

newQuoteBtn.addEventListener('click',getQuote);
popupBtn.addEventListener('click',()=>{
    popup.style.display="flex";
});
closeBtn.addEventListener('click',()=>{
    popup.style.display="none";
});
getQuote();
