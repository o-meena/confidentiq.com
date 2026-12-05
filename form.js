// Contact form: the work-email rule and sending in the background.
// Without this script the form still posts to Web3Forms the plain way.
(function () {
  var form = document.querySelector('form.form');
  if (!form) return;
  var email = form.elements.email;
  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');
  var label = button.textContent;

  // shortcut: a fixed list checked in the browser, so a determined sender can get past it; move the check to a server function if a personal address ever causes real harm.
  // Brand names match under any country ending (yahoo.co.uk, outlook.de); the rest match one exact domain, so a real company is not turned away by accident.
  var FREE_MAIL = /@((gmail|googlemail|yahoo|ymail|hotmail|outlook|live|icloud|aol|gmx|yandex|protonmail|zohomail)\.[a-z.]+|(msn|me|mac|mail|qq|163|126|rediffmail|hey|fastmail|tutanota|duck)\.com|proton\.me|pm\.me|tuta\.io|mail\.ru|web\.de|t-online\.de)$/i;

  function checkEmail() {
    email.setCustomValidity(FREE_MAIL.test(email.value.trim()) ? 'Please use your work email address, not a personal one.' : '');
  }
  email.addEventListener('input', checkEmail);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    // Autofill can set the address without an input event, so check once more here.
    checkEmail();
    if (!form.reportValidity()) return;

    var data = new FormData();
    new FormData(form).forEach(function (value, key) { data.append(key, String(value).trim()); });
    data.delete('redirect'); // the redirect field is for the plain post only

    status.hidden = true;
    button.disabled = true;
    button.textContent = 'Sending...';
    // Plain form data and only an Accept header: the browser then makes one direct request, with no permission check before it.
    fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
      .then(function (response) { return response.json(); })
      .then(function (result) {
        if (!result.success) throw new Error('rejected');
        location.assign('thanks');
      })
      .catch(function () {
        status.hidden = false;
        button.disabled = false;
        button.textContent = label;
      });
  });
})();
