function rgb(r, g, b) {
  return { r: r, g: g, b: b };
}

function interpolateTwoColors(n, low, high, lowColor, highColor) {
  let highness = (n - low) / (high - low);

  let newR = lowColor.r + highness * (highColor.r - lowColor.r);
  let newG = lowColor.g + highness * (highColor.g - lowColor.g);
  let newB = lowColor.b + highness * (highColor.b - lowColor.b);

  return { r: newR, g: newG, b: newB };
}

function interpolateColors(n, low, high, lowColor, highColor, ...midColors) {
  let allColors = [lowColor, ...midColors, highColor];
  let numColors = allColors.length;
  let colorDistance = (high - low) / (numColors - 1);
  let lowIndex = Math.floor(((n - low) / (high - low)) * (numColors - 1));

  if (lowIndex >= numColors - 1) {
    lowIndex = numColors - 2;
  } else if (lowIndex < 0) {
    lowIndex = 0;
  }

  let lowValue = low + lowIndex * colorDistance;
  let highValue = lowValue + colorDistance;

  return interpolateTwoColors(
    n,
    lowValue,
    highValue,
    allColors[lowIndex],
    allColors[lowIndex + 1],
  );
}

export function getScoreBackground(resultItem, wordlist) {
  let average = 0;
  for (const word of resultItem) {
    if (wordlist.scores[word] !== undefined) {
      average += wordlist.scores[word];
    }
  }
  average /= resultItem.length;

  if (
    average === 0 &&
    resultItem.every((x) => wordlist.scores[x] === undefined)
  ) {
    return {};
  }

  let color = interpolateColors(
    average,
    1,
    100,
    rgb(235, 84, 189),
    rgb(57, 175, 10),
    rgb(48, 155, 215),
  );

  return {
    backgroundColor: `rgb(${color.r}, ${color.g}, ${color.b})`, //
  };
}
