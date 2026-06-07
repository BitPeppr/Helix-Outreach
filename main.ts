PlanetX_AILens.initModule()
PlanetX_AILens.switchfunc(PlanetX_AILens.FuncList.Ball)
basic.forever(function on_forever() {
    PlanetX_AILens.cameraImage()
    if (PlanetX_AILens.ballColor(PlanetX_AILens.ballColorList.Red)) {
        basic.showIcon(IconNames.Heart)
    } else {
        basic.showIcon(IconNames.No)
    }
    
})
/** 
1. Blue ball on blue base-board never works, no matter angle.
2. Red ball on red base-board works sparingly; the camera sees the base-board as more orange-y, and so from certain angles it may distinguish the ball - though not of high enough reliability to be useful.

 */
