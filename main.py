def Loading_Alignment():
    global Loading_x, centred
    PlanetX_AILens.camera_image()
    if PlanetX_AILens.letter_card(PlanetX_AILens.letterCards.E) and centred < 4:
        Loading_x = PlanetX_AILens.card_data(PlanetX_AILens.Cardstatus.X)
        if Loading_x < 70:
            centred = 0
            for index in range(1):
                neZha.set_motor_speed(neZha.MotorList.M4, -10)
                neZha.set_motor_speed(neZha.MotorList.M1, 0)
        elif Loading_x > 130:
            centred = 0
            for index2 in range(1):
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
    basic.show_number(centred)
def Goal_Alignment():
    PlanetX_AILens.camera_image()
Loading_x = 0
centred = 0
PlanetX_AILens.init_module()
PlanetX_AILens.switchfunc(PlanetX_AILens.FuncList.CARD)

def on_forever():
    Loading_Alignment()
basic.forever(on_forever)
