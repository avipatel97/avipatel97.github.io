/*
 * canvas.js — the animated particle background on the home section of index.html.
 * Runs in the visitor's browser. It is loaded by the LAST line of index.html, not from
 * <head>, because floatySpace() runs immediately and needs <div id="pt"> to exist.
 * Do not move the script tag. See AGENTS.md, "Decisions that must not be undone".
 *
 * Depends on:
 *   - scripts/pt.min.js (Pt library v0.x by William Ngan). Provides the globals
 *     CanvasSpace, Form, Line, Vector and Const. This is the old 2015-2016 API, not the
 *     current "pts" library. Do not upgrade it without rewriting this file.
 *   - jQuery, for the resize handler.
 *   - The element <div class="canvas" id="pt"> in index.html. Pt appends its <canvas>
 *     to the element with id "pt" by default.
 *
 * What it draws: coloured dots that slowly rotate around a point. Each dot has a thin
 * line to a fixed diagonal. Lines get brighter when the mouse is near them.
 */

// Dot colours (pink, teal, blue). Same palette as style.css.
const DOT_COLORS = ['#FF3F8E', '#04C2C9', '#2E55C1'];

// Canvas background. Must match the #about background in index.html so the two
// sections blend into one.
const BACKGROUND_COLOR = '#252934';

// One dot per 20px of window width, capped so wide screens do not slow down.
const DOTS_PER_PX_OF_WIDTH = 0.05;
const MAX_DOTS = 150;

// The rotation centre sits at (width / 1.8, height / 1.8): just right of and below the
// middle of the canvas.
const CENTER_DIVISOR = 1.8;

// Each frame rotates the dots by 1/20 of a degree.
const ROTATION_SLOWDOWN = 20;

// Line opacity: rests at MIN, rises towards MAX while the mouse is within
// MOUSE_RANGE_PX of the line, then fades back. STEP values are per frame.
const LINE_OPACITY_MIN = 0.1;
const LINE_OPACITY_MAX = 0.3;
const LINE_OPACITY_STEP_UP = 0.015;
const LINE_OPACITY_STEP_DOWN = 0.01;
const MOUSE_RANGE_PX = 50;

let space;

function floatySpace() {
    // 'canvas' becomes the id of the <canvas> element Pt creates inside #pt.
    space = new CanvasSpace('canvas', BACKGROUND_COLOR).display()
    const form = new Form(space);

    // Elements
    const pts = [];
    const center = space.size.$divide(CENTER_DIVISOR);
    const angle = -(window.innerWidth * 0.5);
    let count = window.innerWidth * DOTS_PER_PX_OF_WIDTH;
    if (count > MAX_DOTS) count = MAX_DOTS
    // The fixed diagonal every dot draws a line to.
    const line = new Line(0, angle).to(space.size.x, 0);
    const mouse = center.clone();

    const r = Math.min(space.size.x, space.size.y);
    for (let i = 0; i < count; i++) {
        const p = new Vector(Math.random() * r - Math.random() * r, Math.random() * r - Math.random() * r);
        p.moveBy(center).rotate2D(i * Math.PI / count, center)
        p.brightness = LINE_OPACITY_MIN
        pts.push(p)
    }

    // Canvas
    space.add({
        animate: function () {

            for (let i = 0; i < pts.length; i++) {
                // rotate the points slowly
                const pt = pts[i];

                pt.rotate2D(Const.one_degree / ROTATION_SLOWDOWN, center)
                form.stroke(false).fill(DOT_COLORS[i % DOT_COLORS.length]).point(pt, 1)

                // get line from pt to the mouse line
                const ln = new Line(pt).to(line.getPerpendicularFromPoint(pt));

                // opacity of line derived from distance to the line
                const distFromMouse = Math.abs(ln.getDistanceFromPoint(mouse));

                if (distFromMouse < MOUSE_RANGE_PX) {
                    if (pts[i].brightness < LINE_OPACITY_MAX) pts[i].brightness += LINE_OPACITY_STEP_UP
                } else {
                    if (pts[i].brightness > LINE_OPACITY_MIN) pts[i].brightness -= LINE_OPACITY_STEP_DOWN
                }

                const color = 'rgba(255,255,255,' + pts[i].brightness + ')';
                form.stroke(color).fill(true).line(ln)
            }
        },

        onMouseAction: function (type, x, y) {
            if (type === 'move') {
                mouse.set(x, y)
            }
        },

        onTouchAction: function (type, x, y) {
            this.onMouseAction(type, x, y)
        }
    })

    space.bindMouse()
    space.play()
}

floatySpace()

// The canvas is sized once when created, so on resize it is thrown away and rebuilt.
$(window).resize(function () {
    // stop() ends the old space's requestAnimationFrame loop. Without it every resize
    // left another invisible loop running forever (removeAll() only empties its items).
    space.stop()
    space.removeAll()
    $('canvas').remove()
    floatySpace()
})
