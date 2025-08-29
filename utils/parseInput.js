function parseData(dataArray) {
  const alphabets = [];            // array of whole alphabet-only strings (uppercased)
  const evenNumbers = [];          // numbers as strings
  const oddNumbers = [];           // numbers as strings
  const specialCharacters = [];    // everything else
  let sum = 0;

  // flatten of individual alphabet chars (in order they appear) for concat_string
  const alphaCharsFlat = [];

  for (const item of dataArray) {
    const str = String(item);

    // collect letters for concat_string (order preserved)
    const letters = str.match(/[A-Za-z]/g) || [];
    alphaCharsFlat.push(...letters);

    if (/^\d+$/.test(str)) {
      // pure digits -> number
      const num = parseInt(str, 10);
      sum += num;
      if (num % 2 === 0) evenNumbers.push(str);
      else oddNumbers.push(str);
    } else if (/^[A-Za-z]+$/.test(str)) {
      // pure letters -> alphabets array (uppercase)
      alphabets.push(str.toUpperCase());
    } else {
      // mixed or contains special chars -> special
      specialCharacters.push(str);
    }
  }

  // build concat_string:
  // - reverse the flattened alphabet chars
  // - alternate caps starting with UPPER for the first char
  const reversed = alphaCharsFlat.reverse();
  const concatString = reversed
    .map((ch, idx) => (idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
    .join('');

  return {
    alphabets,
    evenNumbers,
    oddNumbers,
    specialCharacters,
    sum,
    concatString
  };
}

module.exports = { parseData };
