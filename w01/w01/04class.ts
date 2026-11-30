class StudentFull{
    public id: string;
    private name: string,
    private gpa: number;

    constructor(a: string, b: number) {
        this.id = a;
        this.gpa = b;
        this.name = c;
    }

    public intronduce(): string {
        return `รหัสนักศึกษา ${this.id} ชื่อ ${this.name} เกรดเฉลี่ย ${this.gpa}`;
    } 
}

const s1 = new StudentFull("674245001",3.25,"Somchai");
const s2 = new StudentFull("674245002",2.25,"Sompon");
console.log(s1.intronduce());
console.log(s2.intronduce());


class StudentShort{
    constructor(
        public id: string,
        private name: string,
        private gpa:number
    ){}

    public intronduce():string{
        return `รหัสนักศึกษา ${this.id} ชื่อ ${this.name} เกรดเฉลี่ย ${this.gpa}`;
    }
}
const s3 = new StudentFull("674245001",3.25,"Somchai");
const s4 = new StudentFull("674245002",2.25,"Sompon");
console.log(s3.intronduce());
console.log(s4.intronduce());