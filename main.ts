input.onButtonPressed(Button.A, function () {
    basic.showString("¡Hola!")
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(50)
})
basic.forever(function () {
    basic.showIcon(IconNames.Heart)
    basic.pause(100)
    basic.showIcon(IconNames.SmallHeart)
    basic.pause(100)
})
