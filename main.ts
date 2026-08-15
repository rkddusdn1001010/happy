input.onButtonPressed(Button.A, function () {
    변수 = 1
})
input.onButtonPressed(Button.B, function () {
    변수 = 0
})
let 변수 = 0
변수 = 0
basic.forever(function () {
    if (변수 == 1) {
        if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == maqueen.readPatrol(maqueen.Patrol.PatrolRight) && maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 0) {
            maqueen.motorStop(maqueen.Motors.All)
        } else {
            if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == maqueen.readPatrol(maqueen.Patrol.PatrolRight)) {
                maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 100)
            } else {
                if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) < maqueen.readPatrol(maqueen.Patrol.PatrolRight)) {
                    maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, 150)
                    maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, 50)
                } else {
                    if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) > maqueen.readPatrol(maqueen.Patrol.PatrolRight)) {
                        maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, 50)
                        maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, 150)
                    }
                }
            }
            if (maqueen.Ultrasonic() <= 7) {
                maqueen.motorStop(maqueen.Motors.All)
            }
        }
    } else {
        maqueen.motorStop(maqueen.Motors.All)
    }
})
