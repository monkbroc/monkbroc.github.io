$(document).ready(function() {
  track_social_click();
  setup_projects();
});

function track_social_click() {
  $('.social-icons a').on('click', function() {
    _gaq.push([
      '_trackEvent',
      'Social',
      'Visit',
      $(this).find('img').attr('alt')
    ]);
  });
}

function setup_projects() {
  $('.project').on('click', function() {
    var el = $(this);
    var image = el.data('image');
    var title = el.data('title');
    $.fancybox({
      href: image,
      title: title,
      helpers: {
        overlay: {
          css: {
            background: 'rgba(1,1,1,0.65)'
          }
        }
      }
    });

    _gaq.push([
      '_trackEvent',
      'Project',
      'Open',
      title
    ]);
  });
}
