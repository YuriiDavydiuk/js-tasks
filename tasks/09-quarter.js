const min = Math.floor(Math.random() * 60);

if (min <= 59 && min > 45) {
  alert(`${min} входить в четверту чверть`);
} else if (min <= 45 && min > 30) {
    alert(`${min} входить в третю чверть`);
} else if (min <= 30 && min > 15) {
    alert(`${min} входить в другу чверть`);
} else {
    alert(`${min} входить в першу чверть`);
}
