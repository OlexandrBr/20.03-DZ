class Marker {
  constructor(color, ink) {
    this.color = color;
    this.ink = ink; // у відсотках
  }

  print(text) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
      if (this.ink <= 0) break;

      const char = text[i];
      result += char;

      if (char !== " ") {
        this.ink -= 0.4;     // Зробив 0.4 думаю не сильно страшно))
      }
    }
    const div = document.createElement("div");
    div.style.color = this.color;
    div.textContent = result;
    document.getElementById("output").appendChild(div);
  }
}

class RefillableMarker extends Marker {
  refill(amount) {
    this.ink += amount;

    if (this.ink > 100) {
      this.ink = 100;
    }
  }
}

const marker = new Marker("blue", 10);
marker.print("Хочу 12 за це завдання будь ласка)");

const refillMarker = new RefillableMarker("red", 5);

refillMarker.print("Маркер закінчився(");
refillMarker.refill(50);
refillMarker.print("Купив новий маркер і все чудово");