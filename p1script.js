// Wait for the window to load
window.addEventListener('load', function () {
    const iframe = document.getElementById('canva-slide-show');
    
    // Wait for the iframe to load, then trigger autoplay
    iframe.onload = function() {
      console.log('Iframe loaded. Slideshow should start automatically.');
  
      // Simulate a click to start the slideshow, if applicable.
      // This will depend on how Canva handles autoplay (it may require interaction).
      iframe.contentWindow.postMessage('{"event":"command","func":"play","args":""}', '*');
    };
  });
  document.getElementById('contact-form').addEventListener('submit', function (event) {
    event.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
  
    // Check if fields are empty
    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }
  
    // Send data via EmailJS or Formspree, or simply log for now
    console.log('Form submitted:', { name, email, message });
  
    // Optionally, show a success message or reset form
    alert('Message sent successfully!');
    document.getElementById('contact-form').reset();
  });
  