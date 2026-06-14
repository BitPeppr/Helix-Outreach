function Loading_Alignment () {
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
        centred = 0
    } else {
    	
    }
}
radio.onReceivedString(function (receivedInputs) {
    let inputs = _py.py_string_split(receivedInputs, ":")
if (parseInt(inputs[0]) == 0) {
        neZha.stopAllMotor()
    }
    if (parseInt(inputs[0]) == 1) {
        neZha.setMotorSpeed(neZha.MotorList.M1, 40)
        neZha.setMotorSpeed(neZha.MotorList.M4, 40)
    }
    if (parseInt(inputs[0]) == 2) {
        neZha.setMotorSpeed(neZha.MotorList.M1, -30)
        neZha.setMotorSpeed(neZha.MotorList.M4, -30)
    }
    if (parseInt(inputs[0]) == 3) {
        neZha.setMotorSpeed(neZha.MotorList.M1, 30)
        neZha.setMotorSpeed(neZha.MotorList.M4, 10)
    }
    if (parseInt(inputs[0]) == 4) {
        neZha.setMotorSpeed(neZha.MotorList.M1, 10)
        neZha.setMotorSpeed(neZha.MotorList.M4, 30)
    }
    if (inputs.indexOf("5") >= 0) {
        neZha.setMotorSpeed(neZha.MotorList.M1, 100)
        neZha.setMotorSpeed(neZha.MotorList.M4, -100)
    }
    if (inputs.indexOf("6") >= 0) {
        neZha.stopAllMotor()
    }
    if (inputs.indexOf("7") >= 0) {
        neZha.setServoSpeed(neZha.ServoList.S4, 100)
        neZha.setServoAngel(neZha.ServoTypeList._180, neZha.ServoList.S4, 0)
        basic.pause(2000)
        neZha.setServoAngel(neZha.ServoTypeList._180, neZha.ServoList.S4, 45)
        basic.pause(2000)
        neZha.setServoAngel(neZha.ServoTypeList._180, neZha.ServoList.S4, 0)
    }
    if (inputs.indexOf("8") >= 0) {
        neZha.setMotorSpeed(neZha.MotorList.M1, -100)
        neZha.setMotorSpeed(neZha.MotorList.M4, 100)
    }
})
let Loading_x = 0
let centred = 0
let inputs3: number[] = []
let inputs22: number[] = []
let inputs32 : string[] = []
let radioGroupNum = 27
basic.showString("" + radioGroupNum)
radio.setGroup(radioGroupNum)
joystickbit.initJoystickBit()
basic.forever(function () {
    let inputs222: number[] = []
    if (joystickbit.getRockerValue(joystickbit.rockerType.X) < 200) {
        inputs222.push(4)
        joystickbit.Vibration_Motor(100)
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.X) > 800) {
        inputs222.push(3)
        joystickbit.Vibration_Motor(100)
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.Y) < 200) {
        inputs222.push(2)
        joystickbit.Vibration_Motor(100)
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.Y) > 800) {
        inputs222.push(1)
        joystickbit.Vibration_Motor(100)
    }
    if (joystickbit.getButton(joystickbit.JoystickBitPin.P12)) {
        inputs222.push(5)
        joystickbit.Vibration_Motor(100)
    }
    if (joystickbit.getButton(joystickbit.JoystickBitPin.P13)) {
        inputs222.push(6)
        joystickbit.Vibration_Motor(100)
    }
    if (joystickbit.getButton(joystickbit.JoystickBitPin.P14)) {
        inputs222.push(7)
        joystickbit.Vibration_Motor(100)
    }
    if (joystickbit.getButton(joystickbit.JoystickBitPin.P15)) {
        inputs222.push(8)
        joystickbit.Vibration_Motor(100)
    }
    if (inputs222.length == 0) {
        inputs222.push(0)
    }
    for (let i of inputs222) {
        inputs32.push("" + i)
    }
    radio.sendString("" + (_py.py_string_join(":", inputs32)))
})
