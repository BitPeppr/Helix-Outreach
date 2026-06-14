def Loading_Alignment():
    global Loading_x, centred
    PlanetX_AILens.camera_image()
    if PlanetX_AILens.letter_card(PlanetX_AILens.letterCards.E) and centred < 4:
        Loading_x = PlanetX_AILens.card_data(PlanetX_AILens.Cardstatus.X)
        if Loading_x < 70:
            centred = 0
            neZha.set_motor_speed(neZha.MotorList.M4, -10)
            neZha.set_motor_speed(neZha.MotorList.M1, 0)
        elif Loading_x > 130:
            centred = 0
            neZha.set_motor_speed(neZha.MotorList.M1, -10)
            neZha.set_motor_speed(neZha.MotorList.M4, 0)
        else:
            neZha.stop_all_motor()
            centred += 1
    elif PlanetX_AILens.letter_card(PlanetX_AILens.letterCards.E) and centred >= 4:
        neZha.set_motor_speed(neZha.MotorList.M1, 30)
        neZha.set_motor_speed(neZha.MotorList.M4, 30)
        basic.pause(2000)
        neZha.stop_all_motor()
        centred = 0
    else:
        pass

def on_received_string(receivedInputs):
    inputs = receivedInputs.split(":")
    if int(inputs[0]) == 0:
        neZha.stop_all_motor()
    if int(inputs[0]) == 1:
        neZha.set_motor_speed(neZha.MotorList.M1, 40)
        neZha.set_motor_speed(neZha.MotorList.M4, 40)
    if int(inputs[0]) == 2:
        neZha.set_motor_speed(neZha.MotorList.M1, -30)
        neZha.set_motor_speed(neZha.MotorList.M4, -30)
    if int(inputs[0]) == 3:
        neZha.set_motor_speed(neZha.MotorList.M1, 30)
        neZha.set_motor_speed(neZha.MotorList.M4, 10)
    if int(inputs[0]) == 4:
        neZha.set_motor_speed(neZha.MotorList.M1, 10)
        neZha.set_motor_speed(neZha.MotorList.M4, 30)
    if inputs.index_of("5") >= 0:
        neZha.set_motor_speed(neZha.MotorList.M1, 100)
        neZha.set_motor_speed(neZha.MotorList.M4, -100)
    if inputs.index_of("6") >= 0:
        neZha.stop_all_motor()
    if inputs.index_of("7") >= 0:
        neZha.set_servo_speed(neZha.ServoList.S4, 100)
        neZha.set_servo_angel(neZha.ServoTypeList._180, neZha.ServoList.S4, 0)
        basic.pause(2000)
        neZha.set_servo_angel(neZha.ServoTypeList._180, neZha.ServoList.S4, 45)
        basic.pause(2000)
        neZha.set_servo_angel(neZha.ServoTypeList._180, neZha.ServoList.S4, 0)
    if inputs.index_of("8") >= 0:
        neZha.set_motor_speed(neZha.MotorList.M1, -100)
        neZha.set_motor_speed(neZha.MotorList.M4, 100)
radio.on_received_string(on_received_string)

Loading_x = 0
centred = 0
inputs3: List[number] = []
inputs22: List[number] = []
inputs32: List[str] = []
radioGroupNum = 27
basic.show_string("" + str(radioGroupNum))
radio.set_group(radioGroupNum)
joystickbit.init_joystick_bit()

def on_forever():
    inputs222: List[number] = []
    if joystickbit.get_rocker_value(joystickbit.rockerType.X) < 200:
        inputs222.append(4)
        joystickbit.Vibration_Motor(100)
    elif joystickbit.get_rocker_value(joystickbit.rockerType.X) > 800:
        inputs222.append(3)
        joystickbit.Vibration_Motor(100)
    elif joystickbit.get_rocker_value(joystickbit.rockerType.Y) < 200:
        inputs222.append(2)
        joystickbit.Vibration_Motor(100)
    elif joystickbit.get_rocker_value(joystickbit.rockerType.Y) > 800:
        inputs222.append(1)
        joystickbit.Vibration_Motor(100)
    if joystickbit.get_button(joystickbit.JoystickBitPin.P12):
        inputs222.append(5)
        joystickbit.Vibration_Motor(100)
    if joystickbit.get_button(joystickbit.JoystickBitPin.P13):
        inputs222.append(6)
        joystickbit.Vibration_Motor(100)
    if joystickbit.get_button(joystickbit.JoystickBitPin.P14):
        inputs222.append(7)
        joystickbit.Vibration_Motor(100)
    if joystickbit.get_button(joystickbit.JoystickBitPin.P15):
        inputs222.append(8)
        joystickbit.Vibration_Motor(100)
    if len(inputs222) == 0:
        inputs222.append(0)
    for i in inputs222:
        inputs32.append("" + str(i))
    radio.send_string("" + (":".join(inputs32)))
basic.forever(on_forever)
