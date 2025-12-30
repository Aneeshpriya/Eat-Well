
  var form = document.getElementById('contactForm');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var message = document.getElementById('message').value.trim();

    if(name === '') {
      alert('Please enter your name');
      return;
    }

    if(email === '') {
      alert('Please enter your email');
      return;
    }

    var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!email.match(emailPattern)) {
      alert('Please enter a valid email');
      return;
    }

    if(message === '') {
      alert('Please write a message');
      return;
    }

    alert('Form submitted successfully!');
    form.reset();
  });

