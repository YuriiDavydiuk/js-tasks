function min(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    console.log("Not a number");

    return "Not a number";
  } else {
    console.log(Math.min(a, b));
  }
}

min("88", 9)
min(73, 89);
