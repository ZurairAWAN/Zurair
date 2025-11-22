// Toggle code visibility
document.querySelectorAll('.code-toggle').forEach(button => {
    button.addEventListener('click', (e) => {
      const codeDisplay = e.target.closest('.art-card').querySelector('.code-display');
      codeDisplay.classList.toggle('active');
      e.target.textContent = codeDisplay.classList.contains('active') 
        ? 'Hide Code' 
        : 'View Code';
    });
  });