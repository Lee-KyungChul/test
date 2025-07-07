/* 
    01. 클래스 기본 문법 
    동일한 종류의 객체를 여러 개 생성해야 하는 경우 객체 리터럴을 여러 개 생성하기 보다
    클래스 문법을 통해 동일한 종류의 객체를 재생성할 수 있다.
*/

// 01. 클래스 선언
class Student {

    // 생성자를 통해 인스턴스 생성 및 초기화
    // 생성자는 1개 이상 정의 될 수 없으며 생략할 경우 암묵적으로 정의된다.
    // 암묵적으로 this를 반환하므로 반환문은 작성하지 않는다.
    constructor(name) {
        this.group = 1; // 고정 값으로 인스턴스 초기화
        this.name = name;
    }

    // 프로토타입 메서드
    introduce() {
        console.log(`안녕하세요. 저는 ${this.group}반 학생 ${this.name} 입니다.`);
    }
}

let student = new Student('홍길동');    // 인수로 초기값을 전달해서 객체 생성
student.introduce();

console.log(typeof Student);            // 클래스는 함수의 한 종류이다.
console.log(Student === Student.prototype.constructor);     // 정확하게는 생성자 메서드와 동일하다.
console.log(Student.prototype.introduce);                   // 클래스 내부에 정의한 메서드는 클래스.prototype에 저장된다.
console.log(Object.getOwnPropertyNames(Student.prototype)); // 현재 프로토타입에는 constructor, introduce 두 개의 메서드가 있다.

// 생성자 함수 - 클래스 문법과 유사하게 기능하는 것처럼 보이는 생성자 함수를 사용할 수도 있다.
function Teacher(name) {
    this.group = 1;
    this.name = name;
}

Teacher.prototype.introduce = function() {
    console.log(`안녕하세요. 저는 ${this.group}반 교사 ${this.name} 입니다.`);
}

let teacher = new Teacher('유관순');
teacher.introduce();

new Student();
Teacher();