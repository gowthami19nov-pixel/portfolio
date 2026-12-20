document.documentElement.className += ' js';
/* Portfolio scripts: plain JavaScript + jQuery */
$(function () {

  /* 1. Highlight the link of the page you are on (JS) */
  var file = window.location.pathname.split('/').pop() || 'index.html';
  if (file.indexOf('project-') === 0) { file = 'projects.html'; }
  $('.nav a').each(function () {
    if ($(this).attr('href') === file) {
      $(this).addClass('active').attr('aria-current', 'page');
    }
  });

  /* 2. Mobile menu toggle */
  $('.menu-btn').on('click', function () {
    var open = $('.nav').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', open);
  });

  /* 3. Typing effect on the home page */
  var $typed = $('#typed');
  if ($typed.length) {
    var words = String($typed.data('words')).split('|');
    var w = 0, c = 0, deleting = false;
    (function tick() {
      var word = words[w];
      c += deleting ? -1 : 1;
      $typed.text(word.substring(0, c));
      var delay = deleting ? 45 : 90;
      if (!deleting && c === word.length) { deleting = true; delay = 1400; }
      else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
      setTimeout(tick, delay);
    })();
  }

  /* 4. Education: expand / collapse details */
  $('.tl-head').on('click', function () {
    var $body = $(this).next('.tl-body');
    $('.tl-body').not($body).slideUp(200);
    $body.slideToggle(250);
  });
  $('.tl-body').first().show(); // first item open by default

  /* 5. Skills: fill the bars from each data-level */
  $('.bar span').each(function () {
    var level = $(this).data('level');
    $(this).animate({ width: level + '%' }, 900);
  });

  /* 6. Projects: filter by category */
  $('.filters button').on('click', function () {
    var cat = $(this).data('filter');
    $('.filters button').removeClass('on').attr('aria-pressed', 'false');
    $(this).addClass('on').attr('aria-pressed', 'true');
    $('.project').each(function () {
      var show = cat === 'all' || String($(this).data('cat')).split(' ').indexOf(cat) > -1;
      if (show) { $(this).fadeIn(250); } else { $(this).fadeOut(150); }
    });
  });

  /* 7. Resume: print / save as PDF */
  $('#printResume').on('click', function () { window.print(); });

  /* 8. Contact form validation */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    var valid = true;
    function check($f, ok, msg) {
      $f.toggleClass('bad', !ok).next('.err').text(ok ? '' : msg);
      if (!ok) valid = false;
    }
    var name = $.trim($('#name').val());
    var email = $.trim($('#email').val());
    var msg = $.trim($('#message').val());
    check($('#name'), name.length >= 2, 'Enter your name (at least 2 characters).');
    check($('#email'), /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Enter a valid email, like name@example.com.');
    check($('#message'), msg.length >= 10, 'Write a message of at least 10 characters.');
    if (valid) {
      $('.ok').text('Thanks, ' + name + '. Your message is ready to send.').slideDown(250);
      this.reset();
    } else {
      $('.ok').hide();
    }
  });

  /* 9. Back-to-top button */
  $(window).on('scroll', function () {
    $('#toTop').toggle($(this).scrollTop() > 300);
  });
  $('#toTop').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 400);
  });

  /* 10. Home photo: show initials if the image file is missing */
  $('.photo img').each(function () {
    var $fig = $(this).closest('.photo');
    var img = this;
    function empty() { $fig.addClass('empty'); }
    $(img).on('error', empty);
    if (img.complete && img.naturalWidth === 0) { empty(); }
  });


  /* 11. Age from date of birth (Personal Details page) */
  $('#age').each(function () {
    var dob = new Date($(this).data('dob'));
    var now = new Date();
    var age = now.getFullYear() - dob.getFullYear();
    var m = now.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) { age--; }
    $(this).text(age);
  });

  /* 13. Scroll reveal animation */
  $('.project, .hobby, .tl-item, .details, .skill, .paper, .now div, .checks li, .contact-list li').addClass('reveal');
  function reveal() {
    var limit = $(window).scrollTop() + $(window).height() - 40;
    $('.reveal:not(.in)').each(function (i) {
      var $el = $(this);
      if ($el.offset().top < limit) {
        $el.css('transition-delay', Math.min(i * 70, 350) + 'ms').addClass('in');
        setTimeout(function () { $el.removeClass('reveal in').css('transition-delay', ''); }, 1300);
      }
    });
  }
  reveal();
  $(window).on('scroll resize', reveal);

  /* 14. Mark the open timeline header */
  $('.tl-head').on('click', function () {
    $('.tl-head').not(this).removeClass('open');
    $(this).toggleClass('open');
  });
  $('.tl-head').first().addClass('open');
});
