class Employee {
    constructor() {
        this.baseSalary = 8000000;
        this.percentBonus = 0.10; //bonus 10%
    }
    calculateSalary() {}
}

class FullTimeEmployee extends Employee{
    calculateSalary(percentBonus) {
        console.log(`Budi mendapatkan dengan bonus adalah ${this.baseSalary}`);
    }
}

class PartTimeEmployee extends Employee{
    calculateSalary(bonus) {
        this.baseSalary = 6000000;
        this.bonus = 0.5; // bonus 5%
        this.totalSalary = this.baseSalary * bonus;
        console.log(`Gaji Karyawan Kontrak Sita adalah bonus gaji ${bonus} dengan gaji  ${this.baseSalary}`);
    }
}

const partTime = new PartTimeEmployee();
partTime.calculateSalary();