// ── Задание 1───────────────────────────────────────

abstract class Animal {
    name: string

    constructor(name: string) {
        this.name = name
    }


    abstract makeSound(): string
}

class Dog extends Animal {
    makeSound(): string {
        return 'Bark'
    }
}

class Cat extends Animal {
    makeSound(): string {
        return 'Meow'
    }
}

console.log('=== Задание 1 ===')
const animals: Animal[] = [
    new Dog('Rex'),
    new Cat('Whiskers'),
    new Dog('Buddy'),
]

animals.forEach(animal => {
    console.log(`${animal.name}: ${animal.makeSound()}`)
})


// ── Задание 2────────────────────────────────────

abstract class Shape {
    abstract calculateArea(): number
}

abstract class ColoredShape extends Shape {
    abstract color: string
}

class ColoredCircle extends ColoredShape {
    color:  string
    radius: number

    constructor(color: string, radius: number) {
        super()
        this.color  = color
        this.radius = radius
    }

    calculateArea(): number {
        return Math.PI * this.radius * this.radius
    }
}

class ColoredRectangle extends ColoredShape {
    color:  string
    width:  number
    height: number

    constructor(color: string, width: number, height: number) {
        super()
        this.color  = color
        this.width  = width
        this.height = height
    }

    calculateArea(): number {
        return this.width * this.height
    }
}

console.log('\n=== Задание 2 ===')
const circle    = new ColoredCircle('red', 5)
const rectangle = new ColoredRectangle('blue', 4, 6)

console.log(`Круг    | цвет: ${circle.color}    | площадь: ${circle.calculateArea().toFixed(2)}`)
console.log(`Прямоугол | цвет: ${rectangle.color} | площадь: ${rectangle.calculateArea()}`)


// ── Задание 3 ────────────────

abstract class Appliance {
    name: string

    constructor(name: string) {
        this.name = name
    }

    abstract turnOn():  void
    abstract turnOff(): void
}

class WashingMachine extends Appliance {
    turnOn():  void { console.log(`${this.name}: запускает стирку`) }
    turnOff(): void { console.log(`${this.name}: стирка завершена`) }
}

class Refrigerator extends Appliance {
    turnOn():  void { console.log(`${this.name}: начинает охлаждение`) }
    turnOff(): void { console.log(`${this.name}: охлаждение остановлено`) }
}

console.log('\n=== Задание 3 ===')
const appliances: Appliance[] = [
    new WashingMachine('Стиральная машина'),
    new Refrigerator('Холодильник'),
]

appliances.forEach(appliance => {
    appliance.turnOn()
    appliance.turnOff()
})


// ── Задание 4──────────────

abstract class Account {
    protected balance: number
    name: string

    constructor(name: string, initialBalance: number) {
        this.name    = name
        this.balance = initialBalance
    }

    abstract deposit(amount: number):  void
    abstract withdraw(amount: number): void

    getBalance(): number {
        return this.balance
    }
}

class SavingsAccount extends Account {
    private interestRate: number

    constructor(name: string, initialBalance: number, interestRate: number) {
        super(name, initialBalance)
        this.interestRate = interestRate
    }

    deposit(amount: number): void {
        const interest = amount * (this.interestRate / 100)
        this.balance  += amount + interest
        console.log(`${this.name}: пополнение ${amount}₽ + проценты ${interest.toFixed(2)}₽ = баланс ${this.balance.toFixed(2)}₽`)
    }

    withdraw(amount: number): void {
        if (amount > this.balance) {
            console.log(`${this.name}: недостаточно средств`)
            return
        }
        this.balance -= amount
        console.log(`${this.name}: снятие ${amount}₽, остаток ${this.balance.toFixed(2)}₽`)
    }
}

class CheckingAccount extends Account {
    private commission: number

    constructor(name: string, initialBalance: number, commission: number) {
        super(name, initialBalance)
        this.commission = commission
    }

    deposit(amount: number): void {
        this.balance += amount
        console.log(`${this.name}: пополнение ${amount}₽, баланс ${this.balance}₽`)
    }

    withdraw(amount: number): void {
        const fee   = amount * (this.commission / 100)
        const total = amount + fee
        if (total > this.balance) {
            console.log(`${this.name}: недостаточно средств (нужно ${total.toFixed(2)}₽ с комиссией)`)
            return
        }
        this.balance -= total
        console.log(`${this.name}: снятие ${amount}₽ + комиссия ${fee.toFixed(2)}₽, остаток ${this.balance.toFixed(2)}₽`)
    }
}

console.log('\n=== Задание 4 ===')
const savings  = new SavingsAccount('Сберегательный', 1000, 5)
const checking = new CheckingAccount('Расчётный', 1000, 2)

savings.deposit(500)
savings.withdraw(200)

checking.deposit(500)
checking.withdraw(200)


// ── Задание 5────────────────────────────────────

abstract class Media {
    title: string

    constructor(title: string) {
        this.title = title
    }

    abstract play(): void
}

class AudioMedia extends Media {
    play(): void {
        console.log(`Playing audio: ${this.title}`)
    }
}

class VideoMedia extends Media {
    play(): void {
        console.log(`Playing video: ${this.title}`)
    }
}

console.log('\n=== Задание 5 ===')
const mediaList: Media[] = [
    new AudioMedia('Bohemian Rhapsody'),
    new VideoMedia('The Matrix'),
    new AudioMedia('Stairway to Heaven'),
    new VideoMedia('Inception'),
]

mediaList.forEach(media => media.play())
