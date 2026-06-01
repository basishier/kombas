basic.forever(function () {
    if (input.compassHeading() <= 45 && input.compassHeading() > 135) {
        basic.showArrow(ArrowNames.North)
    }
})
basic.forever(function () {
    if (input.compassHeading() <= 135 && input.compassHeading() > 225) {
        basic.showArrow(ArrowNames.North)
    }
})
