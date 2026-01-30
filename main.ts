input.onGesture(Gesture.Shake, function () {
    radio.sendString("Hurricane")
    basic.showIcon(IconNames.No)
})
radio.setGroup(10)
radio.setTransmitPower(7)
basic.forever(function () {
    if (input.acceleration(Dimension.X) > 15) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
        basic.pause(100)
    }
})
