PlanetX_AILens.init_module()
PlanetX_AILens.switchfunc(PlanetX_AILens.FuncList.BALL)

def on_forever():
    PlanetX_AILens.camera_image()
    if PlanetX_AILens.ball_color(PlanetX_AILens.ballColorList.RED):
        basic.show_icon(IconNames.HEART)
    else:
        basic.show_icon(IconNames.NO)
basic.forever(on_forever)





'''
1. Blue ball on blue base-board never works, no matter angle.
2. Red ball on red base-board works sparingly; the camera sees the base-board as more orange-y, and so from certain angles it may distinguish the ball - though not of high enough reliability to be useful.
'''