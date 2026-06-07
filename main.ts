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
    basic.showNumber(centred)
}
function Goal_Alignment () {
    PlanetX_AILens.cameraImage()
}
let Loading_x = 0
let centred = 0
PlanetX_AILens.initModule()
PlanetX_AILens.switchfunc(PlanetX_AILens.FuncList.Card)
basic.forever(function () {
    Loading_Alignment()
})
