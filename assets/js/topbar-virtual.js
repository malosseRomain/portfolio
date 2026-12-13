$(function() {
  window.equalizeProjectCards = function() {
    var captions = document.querySelectorAll('.gridder .grid-item .img-caption');
    if (!captions.length) return;
    captions.forEach(function(el) {
      el.style.height = 'auto';
    });
    if (window.innerWidth < 768) return;
    var maxH = 0;
    captions.forEach(function(el) {
      if (el.offsetParent !== null && el.offsetHeight > maxH) {
        maxH = el.offsetHeight;
      }
    });
    if (maxH > 0) {
      captions.forEach(function(el) {
        el.style.height = maxH + 'px';
      });
    }
  };

  window.equalizeProjectCards();

  var $grid = $('.gridder').isotope({
    itemSelector: '.grid-item',
    layoutMode: 'fitRows',
    percentPosition: true
  });

  var relayoutTimer = null;
  function refreshProjectGrid() {
    window.equalizeProjectCards();
    if ($grid.length && $grid.data('isotope')) {
      $grid.isotope('layout');
    }
  }

  $(window).on('load', refreshProjectGrid);
  $(window).on('resize', function() {
    clearTimeout(relayoutTimer);
    relayoutTimer = setTimeout(refreshProjectGrid, 80);
  });
  $('.gridder img').on('load', refreshProjectGrid);
  
  // filter items on button click
  $('.filterable-button').on( 'click', 'button', function() {
    var filterValue = $(this).attr('data-filter');
    window.equalizeProjectCards();
    $grid.isotope({ filter: filterValue });
  });
  
  $('.testi-carousel').owlCarousel({
    margin: 0,
    loop: true,
    autoplay: true,
    autoplayTimeout: 4000,
    items: 1,
  });
  
  // Nice select
  $('.vg-select').niceSelect();
  
  // Tooltip
  $('[data-toggle="tooltip"]').tooltip();
  
  // Page animation initialize
  new WOW().init();
  
  // Back to top
  var backTop = $(".btn-back_to_top");
  
  $(window).scroll(function() {
    if($(document).scrollTop() > 400) {
      backTop.css('visibility', 'visible');
    }
    else if($(document).scrollTop() < 400) {
      backTop.css('visibility', 'hidden');
    }
  });
  
  backTop.click(function() {
    $('html').animate({
      scrollTop: 0
    }, 1000);
    return false;
  });
  
  $.fn.toggleSelected = function(options) {
    var defaults = $.extend({
      classes: 'selected',
      itemSelector: this.children(),
    });
    
    return this.each(function() {
      var o = defaults;
      var sel = o.itemSelector;
      
      sel.click(function() {
        var self = $(this);
        self.addClass(o.classes);
        self.siblings().removeClass(o.classes);
      });
    });
  };
  
  $('[data-toggle="selected"]').toggleSelected();
});

$(document).ready(function () {
  
  /* Permanent fixed navigation & active section scrollspy */
  var sticky = {
    $sticky: $('.sticky'),
    offsets: [],
    targets: [],

    set: function () {
      var self = this;
      var windowTop = Math.floor($(window).scrollTop());

      self.offsets = [];
      self.targets = [];

      self.$sticky.css({ position: 'fixed', top: 0 });

      // Cache all section targets and their top positions
      self.$sticky.find('.navbar-nav > .nav-item > a').map(function () {
        var $el = $(this),
          href = $el.data('target') || $el.attr('href'),
          $href = /^#./.test(href) && $(href);

        return $href && $href.length && $href.is(':visible') ? [[$href[0].getBoundingClientRect().top + windowTop, href]] : null;
      })
      .sort(function (a, b) { return a[0] - b[0]; })
      .each(function () {
        self.offsets.push(this[0]);
        self.targets.push(this[1]);
      });
    },

    update: function () {
      var self = this;
      var windowTop = Math.floor($(window).scrollTop());
      var $stickyLinks = self.$sticky.find('.navbar-nav > .nav-item').removeClass('active');
      var currentIndex = 0;

      self.$sticky.css({ position: 'fixed', top: 0 });
      if (windowTop > 20) {
        self.$sticky.addClass('floating');
      } else {
        self.$sticky.removeClass('floating');
      }

      for (var i = self.offsets.length; i--;) {
        if (windowTop >= self.offsets[i] - 90 && (self.offsets[i + 1] === undefined || windowTop < self.offsets[i + 1] - 90)) {
          currentIndex = i;
          break;
        }
      }

      if ($stickyLinks.length) {
        $stickyLinks.eq(currentIndex).addClass('active');
      }
    },

    init: function () {
      var self = this;

      $(window).on('resize', function () {
        self.set();
        self.update();
      });

      $(window).on('scroll', function () {
        self.update();
      });

      $(window).trigger('resize');
    }
  };

  if ($('.navbar').hasClass('sticky')) {
    sticky.init();
  }

  /* Responsive dropdown submenu (Desktop hover vs Mobile/Zoomed accordion) */
  var $navDropdowns = $('.navbar .nav-item.dropdown');

  $navDropdowns.on('mouseenter', function () {
    if (window.innerWidth >= 992) {
      $(this).addClass('show').find('.dropdown-menu').first().addClass('show');
    }
  }).on('mouseleave', function () {
    if (window.innerWidth >= 992) {
      $(this).removeClass('show').find('.dropdown-menu').first().removeClass('show');
    }
  });

  $navDropdowns.children('.dropdown-toggle').on('click', function (e) {
    if (window.innerWidth < 992) {
      e.preventDefault();
      e.stopImmediatePropagation();
      var $parent = $(this).parent('.nav-item.dropdown');
      var $menu = $parent.find('.dropdown-menu').first();
      var isOpen = $parent.hasClass('show');
      $parent.toggleClass('show', !isOpen);
      $menu.toggleClass('show', !isOpen);
      $(this).attr('aria-expanded', String(!isOpen));
      return false;
    }
  });

  // Close mobile collapse menu after clicking an internal section link
  $(document).on('click', '#main-navbar a[data-animate="scrolling"]:not(.dropdown-toggle), #main-navbar .dropdown-item[data-animate="scrolling"]', function () {
    if (window.innerWidth < 992) {
      $('#main-navbar').collapse('hide');
    }
  });

  // Lock background page scroll & route wheel scrolling exclusively into the unfolded header
  var $mainNav = $('#main-navbar');

  $mainNav.on('show.bs.collapse shown.bs.collapse', function () {
    if (window.innerWidth < 992) {
      $('body').addClass('nav-drawer-open');
    }
  }).on('hide.bs.collapse hidden.bs.collapse', function () {
    $('body').removeClass('nav-drawer-open');
  });

  $(window).on('resize', function () {
    if (window.innerWidth >= 992) {
      $('body').removeClass('nav-drawer-open');
    }
  });

  // Close unfolded mobile/zoomed header when clicking outside the navbar
  $(document).on('click', function (e) {
    if (window.innerWidth < 992 && $mainNav.hasClass('show') && !$(e.target).closest('.navbar').length) {
      $mainNav.collapse('hide');
    }
  });

  // Intercept wheel / trackpad scroll while header drawer or desktop dropdown is unfolded
  window.addEventListener('wheel', function (e) {
    var navEl = document.getElementById('main-navbar');
    if (window.innerWidth < 992 && navEl && navEl.classList.contains('show')) {
      e.preventDefault();
      navEl.scrollTop += e.deltaY;
      return;
    }
    var openDropdown = e.target && e.target.closest ? e.target.closest('.navbar .dropdown-menu.show') : null;
    if (openDropdown) {
      e.preventDefault();
      openDropdown.scrollTop += e.deltaY;
    }
  }, { passive: false });
  
});

$(document).ready(function() {
  $('#sideel').click(function() {
    $(this).parents('.config').toggleClass('active');
  });
  
  $('body').data('bodyClassList', '');
  
  $('.color-item').click(function() {
    var cls = $(this).data('class');
    
    $('body').attr('class', $('body').data('bodyClassList'));
    $('body').addClass(cls);
  });
  
  $('#change-page').on('change', function() {
    var url = $(this).val() + '.html';
    
    if($(this).val()) {
      window.location.assign(url);
    }
  });
  
  $('[data-animate="scrolling"]').each(function() {
    var self = $(this);
    var target = $(this).data('target') ? $(this).data('target') : $(this).attr('href');
    
    self.click(function(e) {
      if ($(target).length) {
        var topOffset = target === '#home' ? 0 : Math.max(0, $(target).offset().top - 65);
        $('body, html').animate({ scrollTop: topOffset }, 800);
        return false;
      }
    });
  });

  $('.floating-button').click(function() {
    if ($('#about').length) {
      $('body, html').animate({ scrollTop: Math.max(0, $('#about').offset().top - 65) }, 800);
    }
  });
});


/*
 *  Counter
 *
 *  Require(" jquery.animateNumber.min.js ", " jquery.waypoints.min.js ")
 */
$(document).ready(function() {
  var counterInit = function() {
    if ( $('.section-counter').length > 0 ) {
      $('.section-counter').waypoint( function( direction ) {

        if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {

          var comma_separator_number_step = $.animateNumber.numberStepFactories.separator(',')
          $('.number').each(function(){
            var $this = $(this),
              num = $this.data('number');
            $this.animateNumber(
              {
                number: num,
                numberStep: comma_separator_number_step
              }, 5000
            );
          });
          
        }

      } , { offset: '95%' } );
    }

  }
  counterInit();
});