def on_received_number(receivedNumber):
    if receivedNumber == 1:
        neZha.set_motor_speed(neZha.MotorList.M1, 40)
        neZha.set_motor_speed(neZha.MotorList.M4, 40)
    if receivedNumber == 2:
        neZha.set_motor_speed(neZha.MotorList.M1, -30)
        neZha.set_motor_speed(neZha.MotorList.M4, -30)
    if receivedNumber == 3:
        neZha.set_motor_speed(neZha.MotorList.M1, 30)
        neZha.set_motor_speed(neZha.MotorList.M4, 10)
    if receivedNumber == 4:
        neZha.set_motor_speed(neZha.MotorList.M1, 10)
        neZha.set_motor_speed(neZha.MotorList.M4, 30)
    if receivedNumber == 5:
        neZha.set_motor_speed(neZha.MotorList.M1, 100)
        neZha.set_motor_speed(neZha.MotorList.M4, -100)
    if receivedNumber == 6:
        neZha.stop_all_motor()
    if receivedNumber == 7:
        neZha.set_servo_speed(neZha.ServoList.S4, 100)
        neZha.set_servo_angel(neZha.ServoTypeList._180, neZha.ServoList.S4, 0)
        basic.pause(2000)
        neZha.set_servo_angel(neZha.ServoTypeList._180, neZha.ServoList.S4, 45)
        basic.pause(2000)
        neZha.set_servo_angel(neZha.ServoTypeList._180, neZha.ServoList.S4, 0)
    if receivedNumber == 8:
        neZha.set_motor_speed(neZha.MotorList.M1, -100)
        neZha.set_motor_speed(neZha.MotorList.M4, 100)
radio.on_received_number(on_received_number)

radioGroupNum = 27
basic.show_string("" + ("" + str(radioGroupNum)))
joystickbit.init_joystick_bit()
radio.set_group(radioGroupNum)

def on_forever():
    if joystickbit.get_rocker_value(joystickbit.rockerType.X) < 200:
        radio.send_number(4)
        basic.show_arrow(ArrowNames.EAST)
    elif joystickbit.get_rocker_value(joystickbit.rockerType.X) > 800:
        radio.send_number(3)
        basic.show_arrow(ArrowNames.WEST)
    elif joystickbit.get_rocker_value(joystickbit.rockerType.Y) < 200:
        radio.send_number(2)
        basic.show_arrow(ArrowNames.SOUTH)
    elif joystickbit.get_rocker_value(joystickbit.rockerType.Y) > 800:
        radio.send_number(1)
        basic.show_arrow(ArrowNames.NORTH)
    elif joystickbit.get_button(joystickbit.JoystickBitPin.P12):
        radio.send_number(5)
        basic.show_string("C")
    elif joystickbit.get_button(joystickbit.JoystickBitPin.P13):
        radio.send_number(6)
        basic.show_string("D")
    elif joystickbit.get_button(joystickbit.JoystickBitPin.P14):
        radio.send_number(7)
        basic.show_string("E")
    elif joystickbit.get_button(joystickbit.JoystickBitPin.P15):
        radio.send_number(8)
        basic.show_string("F")
    elif not joystickbit.get_button(joystickbit.JoystickBitPin.P13):
        radio.send_number(0)
    elif not joystickbit.get_button(joystickbit.JoystickBitPin.P12):
        radio.send_number(0)
    elif not joystickbit.get_button(joystickbit.JoystickBitPin.P14):
        radio.send_number(0)
    elif not joystickbit.get_button(joystickbit.JoystickBitPin.P15):
        radio.send_number(0)
    else:
        radio.send_number(0)
basic.forever(on_forever)

centred = 0
Loading_x = 0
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