function prepare(boxes) {
  const boxStorage = [...boxes];
  return function (item) {
    return boxStorage.pop() + item + `, boxes left` + boxStorage.length;
  };
}

const packChoclate = prepare(Array.from(`🎁🎁🎁🎁🎁🎁🎁`))
const packCandy = prepare(Array.from(`🎁🎁🎁🎁🎁🎁🎁`))

console.log(packCandy('🍬'));
console.log(packChoclate('🍫'));
console.log(packCandy('🍬'));
console.log(packChoclate('🍫'));

