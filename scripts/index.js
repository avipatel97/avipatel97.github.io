/*
 * index.js — page behaviour for index.html.
 * Runs in the visitor's browser on DOM ready. Loaded from <head>, after jQuery,
 * jquery.mixitup.min.js and jquery.waypoints.min.js, which it depends on.
 *
 * Does: right-click disable, sticky nav, nav link highlighting, smooth scrolling for
 * every element with class "page-link" (target section id is in its "dest" attribute),
 * mobile menu toggle, and the scroll-in animations for elements with class "waypoint".
 * Also wires up the Stories gallery filter and the Thoughts hover effect. Those two
 * sections are hidden in index.html (display: none), so that code is parked, not live.
 */
$(function () {
    // Same pattern as in modal.js. Keep the two identical.
    var MOBILE_UA_PATTERN = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i

    // Page sections in the order they appear in index.html. Used for nav highlighting.
    var SECTION_IDS = ['home', 'about', 'stories', 'thoughts', 'contact']

    // A section counts as "current" once its top is within this many px of the viewport top.
    // Roughly the height of the fixed nav bar (50px + 3px border in style.css).
    var HIGHLIGHT_OFFSET_PX = 50

    var SCROLL_ANIMATION_MS = 400

    // Hover effects are switched off while scrolling and for this long after it stops.
    var HOVER_LOCK_MS = 500

    // Scroll-in animations fire when the element's top is this fraction down the viewport
    // (viewport height / 1.6, so a bit past the middle).
    var WAYPOINT_VIEWPORT_DIVISOR = 1.6

    // mixClear() waits this long so the gallery slide-up animation (longest is 0.75s + 0.6s
    // delay in style.css) has finished before the "waypoint" class is removed.
    var GALLERY_ANIMATION_DONE_MS = 2000

    // Disable right-click context menu. Avi asked for this. Do not remove.
    $(document).on('contextmenu', function (e) {
        e.preventDefault()
    })

    var isMobile = MOBILE_UA_PATTERN.test(navigator.userAgent)
    if (isMobile) {
        // Mobile height fix: #home is 100vh tall in CSS, and mobile browsers change 100vh
        // when the address bar hides. Freezing the height in px stops the page jumping.
        $('.height-fix').each(function () {
            var h = $(this).height()
            $(this).height(h)
        })
    }

    // Nav is always fixed to the top on mobile. On desktop it sits at the bottom of #home
    // and becomes fixed once you scroll past it (see the scroll handler).
    if (isMobile) {
        $('nav').addClass('fixed')
    } else {
        $('nav').addClass('desk')
    }

    // NAV POSITION
    var navPos = $('nav').position().top
    var lastPos = 0
    var lockTimer

    // RESIZE RESETS
    $(window).resize(function () {
        posFilterBar($('.filter').first())

        // #home is sized from the viewport, so the nav's resting place moves on resize.
        // Only measurable while the nav is not fixed (a fixed nav reports top 0).
        if (!$('nav').hasClass('fixed')) {
            navPos = $('nav').position().top
        }
    })

    $(window).on('scroll', function () {

        var pos = $(window).scrollTop()
        var pos2 = pos + HIGHLIGHT_OFFSET_PX

        if (!isMobile) {
            if (pos >= navPos + $('nav').height() && lastPos < pos) {
                $('nav').addClass('fixed')
            }
            if (pos < navPos && lastPos > pos) {
                $('nav').removeClass('fixed')
            }
            lastPos = pos
        }

        // Link Highlighting: the last visible section whose top we have scrolled past.
        // Hidden sections must be skipped. jQuery reports offset().top === 0 for a
        // display:none element, which matched every scroll position. That used to clear
        // the highlight on every scroll because #stories and #thoughts are hidden.
        var current = null
        $.each(SECTION_IDS, function (i, id) {
            var section = $('#' + id)
            if (section.is(':visible') && pos2 > section.offset().top) {
                current = id
            }
        })
        // #contact is too short to ever reach the top of the viewport, so the bottom of
        // the page counts as contact. The 1px slack covers fractional scroll positions.
        if (pos + $(window).height() >= $(document).height() - 1) {
            current = 'contact'
        }
        if (current) {
            highlightLink(current)
        }

        // Prevent Hover on Scroll
        clearTimeout(lockTimer)
        if (!$('body').hasClass('disable-hover')) {
            $('body').addClass('disable-hover')
        }

        lockTimer = setTimeout(function () {
            $('body').removeClass('disable-hover')
        }, HOVER_LOCK_MS)
    })

    function highlightLink(anchor) {
        $('nav .active').removeClass('active')
        $('nav').find('[dest="' + anchor + '"]').addClass('active')
    }


    // EVENT HANDLERS
    $('.page-link').click(function () {
        var anchor = $(this).attr('dest')
        $('.link-wrap').removeClass('visible')

        highlightLink(anchor)

        $('html, body').animate({
            scrollTop: $('#' + anchor).offset().top
        }, SCROLL_ANIMATION_MS)
    })

    // Mobile hamburger menu
    $('.mdi-menu').click(function () {
        $('.link-wrap').toggleClass('visible')
    })

    // ---- Parked: Thoughts section (hidden in index.html) ----
    $('.thoughts-wrap').hover(function () {
        $('.thoughts-wrap').not(this).addClass('fade')
        $(this).addClass('hover')
    }, function () {
        $(this).removeClass('hover')
        $('.thoughts-wrap').removeClass('fade')
    })

    // ---- Parked: Stories gallery filter (hidden in index.html) ----
    posFilterBar($('.filter').first())

    $('.filter').click(function () {
        posFilterBar(this)
    })

    // Slides the pink highlight bar under the clicked filter button.
    function posFilterBar(elem) {
        var origin = $(elem).parent().offset().left
        var pos = $(elem).offset().left
        $('.float-bar').css({
            left: pos - origin,
            width: $(elem).innerWidth()
        })
        $('.float-bar .row').css('left', (pos - origin) * -1)
    }

    // GALLERY (MixItUp reads the data-filter attributes on the .filter buttons)
    $('#gallery').mixItUp({})

    function mixClear() {
        setTimeout(function () {
            $('#gallery').removeClass('waypoint')
        }, GALLERY_ANIMATION_DONE_MS)
    }

    // SCROLL ANIMATIONS
    // Each .waypoint element names its animation in data-animation (a class defined in
    // style.css, e.g. "slide-in-left") and an optional data-delay (e.g. ".5s").
    // Animations only exist at 960px and wider; below that the classes do nothing.
    function onScrollInit(items, elemTrigger) {
        var offset = $(window).height() / WAYPOINT_VIEWPORT_DIVISOR
        items.each(function () {
            var elem = $(this),
                animationClass = elem.attr('data-animation'),
                animationDelay = elem.attr('data-delay')

            elem.css({
                '-webkit-animation-delay': animationDelay,
                '-moz-animation-delay': animationDelay,
                'animation-delay': animationDelay
            })

            // Was "? trigger : elem", which read the variable being declared (a bug).
            var trigger = (elemTrigger) ? elemTrigger : elem

            trigger.waypoint(function () {
                elem.addClass('animated').addClass(animationClass)
                if (elem.get(0).id === 'gallery') mixClear() //OPTIONAL
            }, {
                triggerOnce: true,
                offset: offset
            })
        })
    }

    // Short delay so layout (and the mobile height fix above) settles before Waypoints
    // measures element positions.
    setTimeout(function () {
        onScrollInit($('.waypoint'))
    }, 10)

})
