document.addEventListener('DOMContentLoaded', () => {
    const newQuoteBtn = document.getElementById('new-quote-btn');
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const btnText = newQuoteBtn.querySelector('.btn-text');
    const btnIcon = newQuoteBtn.querySelector('.btn-icon i');

    let isFetching = false;

    newQuoteBtn.addEventListener('click', async () => {
        // Prevent overlapping requests
        if (isFetching) return;
        isFetching = true;

        // Button loading state
        newQuoteBtn.disabled = true;
        btnText.textContent = "Igniting...";
        btnIcon.className = "fa-solid fa-spinner fa-spin";

        // Fade out quote elements
        quoteText.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
        quoteAuthor.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
        
        quoteText.style.opacity = '0';
        quoteText.style.transform = 'translateY(10px)';
        quoteAuthor.style.opacity = '0';
        quoteAuthor.style.transform = 'translateY(10px)';

        try {
            // Wait for transitions to complete
            await new Promise(resolve => setTimeout(resolve, 250));

            // Fetch new quote
            const response = await fetch('/api/quote');
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();

            // Update contents
            quoteText.textContent = `"${data.text}"`;
            quoteAuthor.textContent = `— ${data.author}`;

        } catch (error) {
            console.error('Error fetching new quote:', error);
            // Fallback content in case of error
            quoteText.textContent = '"Keep going. Your hardest times often lead to the greatest moments of your life."';
            quoteAuthor.textContent = '— Unknown';
        } finally {
            // Fade in quote elements
            quoteText.style.opacity = '1';
            quoteText.style.transform = 'translateY(0)';
            quoteAuthor.style.opacity = '1';
            quoteAuthor.style.transform = 'translateY(0)';

            // Reset button state
            btnText.textContent = "New Spark";
            btnIcon.className = "fa-solid fa-shuffle";
            newQuoteBtn.disabled = false;
            isFetching = false;
        }
    });
});
