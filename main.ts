function Loading_Alignment () {
    centred = 0
    PlanetX_AILens.cameraImage()
    if (PlanetX_AILens.letterCard(PlanetX_AILens.letterCards.E) && centred < 4) {
        Loading_x = PlanetX_AILens.CardData(PlanetX_AILens.Cardstatus.X)
        if (Loading_x < 70) {
            centred = 0
            neZha.setMotorSpeed(neZha.MotorList.M4, -10)
            neZha.setMotorSpeed(neZha.MotorList.M1, 0)
        } else if (Loading_x > 130) {
            centred = 0
            neZha.setMotorSpeed(neZha.MotorList.M1, -10)
            neZha.setMotorSpeed(neZha.MotorList.M4, 0)
        } else {
            neZha.stopAllMotor()
            centred += 1
        }
    } else if (PlanetX_AILens.letterCard(PlanetX_AILens.letterCards.E) && centred >= 4) {
        neZha.setMotorSpeed(neZha.MotorList.M1, 30)
        neZha.setMotorSpeed(neZha.MotorList.M4, 30)
        basic.pause(2000)
        neZha.stopAllMotor()
    } else {
    	
    }
}
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        neZha.setMotorSpeed(neZha.MotorList.M1, 40)
        neZha.setMotorSpeed(neZha.MotorList.M4, 40)
    }
    if (receivedNumber == 2) {
        neZha.setMotorSpeed(neZha.MotorList.M1, -30)
        neZha.setMotorSpeed(neZha.MotorList.M4, -30)
    }
    if (receivedNumber == 3) {
        neZha.setMotorSpeed(neZha.MotorList.M1, 30)
        neZha.setMotorSpeed(neZha.MotorList.M4, 10)
    }
    if (receivedNumber == 4) {
        neZha.setMotorSpeed(neZha.MotorList.M1, 10)
        neZha.setMotorSpeed(neZha.MotorList.M4, 30)
    }
    if (receivedNumber == 5) {
        neZha.setMotorSpeed(neZha.MotorList.M1, 100)
        neZha.setMotorSpeed(neZha.MotorList.M4, -100)
    }
    if (receivedNumber == 6) {
        neZha.stopAllMotor()
    }
    if (receivedNumber == 7) {
        neZha.setServoSpeed(neZha.ServoList.S4, 100)
        neZha.setServoAngel(neZha.ServoTypeList._180, neZha.ServoList.S4, 0)
        basic.pause(2000)
        neZha.setServoAngel(neZha.ServoTypeList._180, neZha.ServoList.S4, 45)
        basic.pause(2000)
        neZha.setServoAngel(neZha.ServoTypeList._180, neZha.ServoList.S4, 0)
    }
    if (receivedNumber == 8) {
        neZha.setMotorSpeed(neZha.MotorList.M1, -100)
        neZha.setMotorSpeed(neZha.MotorList.M4, 100)
    }
    if (receivedNumber == 10) {
        Loading_Alignment()
    }
})
let Loading_x = 0
let centred = 0
let radioGroupNum = 27
basic.showString("" + radioGroupNum)
joystickbit.initJoystickBit()
radio.setGroup(radioGroupNum)
basic.forever(function () {
    if (joystickbit.getRockerValue(joystickbit.rockerType.X) < 200) {
        radio.sendNumber(4)
        basic.showArrow(ArrowNames.East)
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.X) > 800) {
        radio.sendNumber(3)
        basic.showArrow(ArrowNames.West)
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.Y) < 200) {
        radio.sendNumber(2)
        basic.showArrow(ArrowNames.South)
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.Y) > 800) {
        radio.sendNumber(1)
        basic.showArrow(ArrowNames.North)
    } else if (joystickbit.getButton(joystickbit.JoystickBitPin.P12)) {
        radio.sendNumber(5)
        basic.showString("C")
    } else if (joystickbit.getButton(joystickbit.JoystickBitPin.P13)) {
        radio.sendNumber(6)
        basic.showString("D")
    } else if (joystickbit.getButton(joystickbit.JoystickBitPin.P14)) {
        radio.sendNumber(7)
        basic.showString("E")
    } else if (joystickbit.getButton(joystickbit.JoystickBitPin.P15)) {
        radio.sendNumber(8)
        basic.showString("F")
    } else if (!(joystickbit.getButton(joystickbit.JoystickBitPin.P13))) {
        radio.sendNumber(0)
    } else if (!(joystickbit.getButton(joystickbit.JoystickBitPin.P12))) {
        radio.sendNumber(0)
    } else if (!(joystickbit.getButton(joystickbit.JoystickBitPin.P14))) {
        radio.sendNumber(0)
    } else if (!(joystickbit.getButton(joystickbit.JoystickBitPin.P15))) {
        radio.sendNumber(0)
    } else if (input.buttonIsPressed(Button.A)) {
        radio.sendNumber(10)
    } else {
        radio.sendNumber(0)
    }
})
