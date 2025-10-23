/*
  main.js – Handles form submission and UI updates for ADU Architecture Landing Page
  -------------------------------------------------------------------------------
  - Captures submit event
  - Provides inline feedback (success/error)
  - Simulates async sending for prototype/portfolio purposes
  - Can be extended for real integrations
*/

// Wait until DOM is ready
document.addEventListener('DOMContentLoaded', function () {
  // Get form and message elements
  const form = document.getElementById('aduForm');
  const formMessage = document.getElementById('formMessage');

  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent default submit to allow AJAX handling

    // Gather form data
    const formData = new FormData(form);

    // [Portfolio] Show loading state
    formMessage.textContent = 'Sending...';
    formMessage.className = 'form-message';

    // ---- Simulate sending to endpoint (can be replaced by actual submission) ----
    fetch(form.action, {
      method: form.method,
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(function(response) {
      if (response.ok) {
        // Success UI: Thank user, reset form
        formMessage.textContent = 'Thank you! Your free ADU potential report request was sent. Check your email soon.';
        formMessage.className = 'form-message success';
        form.reset();
      } else {
        return response.json().then(function(data) {
          let msg = data.error || 'Oops, there was a problem. Please try again.';
          throw new Error(msg);
        });
      }
    })
    .catch(function(error) {
      // Error UI
      formMessage.textContent = error.message || 'Submission failed. Please check your information or try later.';
      formMessage.className = 'form-message error';
    });
  });

  // [Optional] For accessibility: clear old messages on input focus
  const inputs = form.querySelectorAll('input');
  for (let input of inputs) {
    input.addEventListener('focus', function() {
      formMessage.textContent = '';
      formMessage.className = 'form-message';
    });
  }
});

/*
  — Portfolio notes:
  - For real demo, sign up to Formspree and use your endpoint in form `action`
  - For Google Sheets integration, see SheetDB or similar API
  - To add analytics/insights, insert tracking here
*/