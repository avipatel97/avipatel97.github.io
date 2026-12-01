/*
 * modal.js — pop-up modal and image carousel for the Stories gallery.
 * Runs in the visitor's browser on DOM ready. Loaded from <head> of index.html, after
 * jQuery and index.js.
 *
 * PARKED FEATURE: the Stories section is hidden in index.html (display: none), so no
 * visitor can open this modal today. All text below is placeholder. This code has never
 * been tested with real content. See AGENTS.md, "Known bugs, limits and unverified".
 *
 * How it would work: each "Learn more" button inside #gallery has an id. That id is the
 * key into modalText, and also the filename prefix for slide images:
 * img/slides/<id>-0.jpg, <id>-1.jpg, <id>-2.jpg (one per .slide element in #carousel).
 * No slide images exist yet.
 */
$(document).ready(function () {

    // Same pattern as in index.js. Keep the two identical.
    const MOBILE_UA_PATTERN = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i

    // Must match ".transition { transition: .7s }" in style.css.
    const SLIDE_TRANSITION_MS = 700

    // A drag shorter than this many px snaps back instead of changing slide.
    const DRAG_THRESHOLD_PX = 150

    // Slide width on desktop. On mobile the slide is as wide as the window instead.
    // 700 and 150 are the values from the portfolio template this site started from. The
    // originals were lost from this file at some point; they were restored from memory of
    // that template and have not been checked against real slide images.
    const DESKTOP_SLIDE_WIDTH_PX = 700

    // MODAL
    // Keys must match the ids of the buttons inside #gallery in index.html.
    // Optional fields: link (shows a button), bullets (array, fills <li> elements).
    const modalText = {
        roambi: {
            title: 'Title...Nah',
            tag: 'TAG...Nah',
            detail: 'Description...Nah.',
            link: 'https://www.bing.com'
        },
        walker: {
            title: 'Title...Nah',
            tag: 'TAG...Nah',
            detail: 'Description...Nah.',
        },
        powur: {
            title: 'Title...Nah',
            tag: 'TAG...Nah',
            detail: 'Description...Nah.',
            link: 'https://www.cnn.com'
        },
        mystand: {
            title: 'Title...Nah',
            tag: 'TAG...Nah',
            detail: 'Description...Nah.',
        },
        never: {
            title: 'Title...Nah',
            tag: 'TAG...Nah',
            detail: 'Description...Nah.',
        },
        themall: {
            title: 'Title...Nah',
            tag: 'TAG...Nah',
            detail: 'Description...Nah.',
        }
    };

    $('#gallery .button').on('click', function () {
        fillModal(this.id)
        $('.modal-wrap').addClass('visible')
    })

    $('.close').on('click', function () {
        $('.modal-wrap, #modal .button').removeClass('visible')
    })

    $('.mask').on('click', function () {
        $('.modal-wrap, #modal .button').removeClass('visible')
    })

    // CAROUSEL
    // These were once declared but never assigned, which threw a TypeError on every page
    // load (carousel was undefined). They must be set before the handlers below run.
    let slideWidth, dragStart = 0, dragEnd = 0
    const carousel = $('#carousel')

    setDimensions()

    $('#next').click(function () {
        shiftSlide(-1)
    })
    $('#prev').click(function () {
        shiftSlide(1)
    })

    carousel.on('mousedown', function (e) {
        if (carousel.hasClass('transition')) return
        dragStart = e.pageX
        $(this).on('mousemove', function (e) {
            dragEnd = e.pageX
            $(this).css('transform', 'translateX(' + dragPos() + 'px)')
        })
        $(document).on('mouseup', function () {
            if (dragPos() > DRAG_THRESHOLD_PX) {
                return shiftSlide(1)
            }
            if (dragPos() < -DRAG_THRESHOLD_PX) {
                return shiftSlide(-1)
            }
            shiftSlide(0)
        })
    })

    // Sizes every slide to the modal width and shifts the strip one slide left, so the
    // middle of the three slides is the one showing.
    function setDimensions() {
        // Do not measure .carousel-wrap here: it stretches to the 10000px-wide #carousel
        // strip inside it, so its measured width is useless.
        slideWidth = DESKTOP_SLIDE_WIDTH_PX
        if (MOBILE_UA_PATTERN.test(navigator.userAgent)) {
            slideWidth = $(window).innerWidth()
        }
        $('.carousel-wrap, .slide').css('width', slideWidth)
        $('.modal').css('max-width', slideWidth)
        $('#carousel').css('left', slideWidth * -1)
    }

    function dragPos() {
        return dragEnd - dragStart
    }

    // direction: 1 = show previous slide, -1 = show next slide, 0 = snap back.
    // After the CSS transition ends, the slide elements are reordered so the visible one
    // is in the middle again, and the transform is reset.
    function shiftSlide(direction) {
        if (carousel.hasClass('transition')) return
        dragEnd = dragStart
        $(document).off('mouseup')
        carousel.off('mousemove')
            .addClass('transition')
            .css('transform', 'translateX(' + (direction * slideWidth) + 'px)')
        setTimeout(function () {
            if (direction === 1) {
                $('.slide:first').before($('.slide:last'))
            } else if (direction === -1) {
                $('.slide:last').after($('.slide:first'))
            }
            carousel.removeClass('transition')
            carousel.css('transform', 'translateX(0px)')
        }, SLIDE_TRANSITION_MS)
    }

    function fillModal(id) {
        const entry = modalText[id]
        if (!entry) return // gallery button with no matching modalText key

        $('#modal .title').text(entry.title)
        $('#modal .detail').text(entry.detail)
        $('#modal .tag').text(entry.tag)

        // NOTE: index.html has no ".button" inside #modal yet, so this does nothing.
        // It expects <a><div class="button">...</div></a> to be added to the modal.
        if (entry.link) $('#modal .button').addClass('visible')
            .parent()
            .attr('href', entry.link)

        if (entry.bullets) {
            $.each($('#modal li'), function (index) {
                $(this).text(entry.bullets[index])
            })
        }
        $.each($('#modal .slide'), function (index) {
            $(this).css({
                background: 'url(\'img/slides/' + id + '-' + index + '.jpg\') center center/cover',
                backgroundSize: 'cover'
            })

        })
    }
})
