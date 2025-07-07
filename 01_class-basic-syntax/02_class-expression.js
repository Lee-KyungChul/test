/* 02. 클래스 표현식 */

// 1. 익명 클래스 표현식
let Driver = class {

    startEngine() {
        console.log('차에 시동을 걸었습니다. 출발합니다!');
    }
};

new Driver().startEngine();

// 2. 기명 클래스 표현식
let Car = class Vehicle {

    drive() {
        console.log('주행 중입니다!');
    }
};

new Car().drive();

// 3. 클래스 동적 생성
function stopper(message) {

    // 클래스를 선언하고 이를 반환한다.
    return class {
        
        stopDrive() {
            console.log(message);
        }
    };
}

let EngineStopper = stopper('시동을 끕니다');
new EngineStopper().stopDrive();