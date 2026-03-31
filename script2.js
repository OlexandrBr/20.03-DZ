class ExtendedDate extends Date {

  getTextDate() {
    const months = [
      "січня","лютого","березня","квітня",
      "травня","червня","липня","серпня",
      "вересня","жовтня","листопада","грудня"
    ];

    return this.getDate() + " " + months[this.getMonth()];
  }

  isFutureOrToday() {
    const today = new Date();
    today.setHours(0,0,0,0);

    const check = new Date(this);
    check.setHours(0,0,0,0);

    return check >= today;
  }

  isLeapYear() {
    const year = this.getFullYear();
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  }

  getNextDate() {
    const next = new Date(this);
    next.setDate(this.getDate() + 1);
    return next;
  }
}

function checkDate() {
  const value = document.getElementById("dateInput").value;

  if (!value) {
    alert("Вибери дату");
    return;
  }
  const d = new Date(value);
  const myDate = new ExtendedDate(
    d.getFullYear(),
    d.getMonth(),
    d.getDate()
  );

  const out = document.getElementById("output");

  out.innerHTML = "";

  out.innerHTML += "<div>Дата: " + myDate.getTextDate() + "</div>";
  out.innerHTML += "<div>Майбутня або сьогодні: " + myDate.isFutureOrToday() + "</div>";
  out.innerHTML += "<div>Високосний рік: " + myDate.isLeapYear() + "</div>";

  const next = myDate.getNextDate();
  out.innerHTML += "<div>Наступна дата: " + next.toLocaleDateString() + "</div>";
}