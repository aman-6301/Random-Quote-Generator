 
      quoteOfTheDay = document.querySelector("blockquote");
      author = document.querySelector("#author");
      const api_url = "https://dummyjson.com/quotes/random";

      async function getQuote() {
        const response = await fetch(api_url);
        var data = await response.json();

        quoteOfTheDay.innerHTML = data.quote;
        author.innerHTML = `${data.author}`;
      }

      getQuote();
      
      function tweet() {
        window.open(
          "https://twitter.com/intent/tweet?text=" +
            quoteOfTheDay.innerHTML +
            "  --- by " +
            author.innerHTML,
          "Tweet Window",
          "width=600 height=400"
        );
      }

      function copyQuote() {
        const text = `${quoteOfTheDay.innerText} — ${author.innerText}`;
        navigator.clipboard.writeText(text).then(() => {
          // Optional: give visual feedback
          const icon = document.querySelector(".copyIcon");
          icon.innerText = "✅copied";
          setTimeout(() => {
            icon.innerText = "📋";
          }, 1000);
        });
      }