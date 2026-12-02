// Problema 1: Se citeste un numar intreg. Se afiseaza urmatorul numar.
function nextNumber(number) {
  return number + 1;
}

console.log("1. Urmatorul numar");
console.log(nextNumber(3));
console.log(nextNumber(-4));

// Output:
// 1. Urmatorul numar
// 4
// -3

// Problema 2: Se citeste un numar intreg. Se afiseaza opusul lui.
function oppositeNumber(number) {
  return number === 0 ? 0 : -number;
}

console.log("\n2. Opusul numarului");
console.log(oppositeNumber(3));
console.log(oppositeNumber(-4));
console.log(oppositeNumber(0));

// Output:
// 2. Opusul numarului
// -3
// 4
// 0

// Problema 3: Se citeste un numar intreg. Se afiseaza daca este pozitiv, negativ sau nul.
function describeNumber(number) {
  if (number > 0) {
    return "S-a introdus o valoare pozitiva";
  }

  if (number < 0) {
    return "S-a introdus o valoare negativa";
  }

  return "S-a introdus o valoare nula";
}

console.log("\n3. Semnul numarului");
console.log(describeNumber(3));
console.log(describeNumber(-4));
console.log(describeNumber(0));

// Output:
// 3. Semnul numarului
// S-a introdus o valoare pozitiva
// S-a introdus o valoare negativa
// S-a introdus o valoare nula

// Problema 4: Se citesc doua numere. Se interschimba valorile celor doua variabile.
function swapNumbers(first, second) {
  [first, second] = [second, first];
  return [first, second];
}

console.log("\n4. Interschimbarea numerelor");
console.log(swapNumbers(3, 2).join(" "));
console.log(swapNumbers(-3, 2).join(" "));

// Output:
// 4. Interschimbarea numerelor
// 2 3
// 2 -3

// Problema 5: Se citesc doua numere. Se afiseaza suma si produsul lor.
function sumAndProduct(first, second) {
  return {
    sum: first + second,
    product: first * second,
  };
}

console.log("\n5. Suma si produsul numerelor");
for (const [first, second] of [[3, 2], [-3, 2], [0, 2]]) {
  const result = sumAndProduct(first, second);
  console.log(`Suma este ${result.sum}`);
  console.log(`Produsul este ${result.product}`);
}

// Output:
// 5. Suma si produsul numerelor
// Suma este 5
// Produsul este 6
// Suma este -1
// Produsul este -6
// Suma este 2
// Produsul este 0

// Problema 6: Se citesc doua numere. Se afiseaza valoarea minima si valoarea maxima.
function minimumAndMaximum(first, second) {
  return {
    minimum: Math.min(first, second),
    maximum: Math.max(first, second),
  };
}

console.log("\n6. Valoarea minima si maxima");
for (const [first, second] of [[4, 2], [-6, 2]]) {
  const result = minimumAndMaximum(first, second);
  console.log(`Valoarea minima: ${result.minimum}`);
  console.log(`Valoarea maxima: ${result.maximum}`);
}

// Output:
// 6. Valoarea minima si maxima
// Valoarea minima: 2
// Valoarea maxima: 4
// Valoarea minima: -6
// Valoarea maxima: 2

// Problema 7: Se citeste o distanta in mile. Se afiseaza distanta in kilometri.
function milesToKilometers(miles) {
  if (miles < 0) {
    return "Distanta invalida";
  }

  return `${miles} mile = ${miles * 1.60934} km`;
}

console.log("\n7. Conversia milelor in kilometri");
console.log(milesToKilometers(10));
console.log(milesToKilometers(-10));

// Output:
// 7. Conversia milelor in kilometri
// 10 mile = 16.0934 km
// Distanta invalida

// Problema 8: Se citesc doua numere. Se afiseaza rezultatul impartirii sau mesajul de eroare.
function divide(dividend, divisor) {
  if (divisor === 0) {
    return "Operatie imposibila; impartitorul este nul";
  }

  return `Rezultatul impartirii este ${dividend / divisor}`;
}

console.log("\n8. Impartirea numerelor");
console.log(divide(4, 2));
console.log(divide(-6, 2));
console.log(divide(3, 0));

// Output:
// 8. Impartirea numerelor
// Rezultatul impartirii este 2
// Rezultatul impartirii este -3
// Operatie imposibila; impartitorul este nul

// Problema 9: Se citesc distanta si durata. Se calculeaza viteza medie, cu verificarea valorilor invalide.
function averageSpeed(distance, duration) {
  if (distance < 0 || duration < 0) {
    return "Distanta parcursa si durata trebuie sa fie pozitive";
  }

  if (duration === 0) {
    return "Felicitari! Se pare ca ai inventat teleportarea!";
  }

  return `Viteza medie a fost ${distance / duration} km/ora`;
}

console.log("\n9. Viteza medie");
for (const [distance, duration] of [[100, 2], [60, 0], [-30, 3], [30, -3], [-30, -3]]) {
  console.log(averageSpeed(distance, duration));
}

// Output:
// 9. Viteza medie
// Viteza medie a fost 50 km/ora
// Felicitari! Se pare ca ai inventat teleportarea!
// Distanta parcursa si durata trebuie sa fie pozitive
// Distanta parcursa si durata trebuie sa fie pozitive
// Distanta parcursa si durata trebuie sa fie pozitive

// Problema 10: Se citesc a si b pentru ecuatia ax + b = 0. Se afiseaza solutia.
function solveLinearEquation(a, b) {
  const equation = `Ecuatia: ${a}*X + ${b} = 0`;

  if (a === 0) {
    return {
      equation,
      solution: b === 0 ? "Solutie: multimea Reala" : "Ecuatia nu are solutie",
    };
  }

  return {
    equation,
    solution: `Solutie: X = ${-b / a}`,
  };
}

console.log("\n10. Ecuatia de gradul 1");
for (const [a, b] of [[2, 4], [0, 0], [0, 2]]) {
  const result = solveLinearEquation(a, b);
  console.log(result.equation);
  console.log(result.solution);
}

// Output:
// 10. Ecuatia de gradul 1
// Ecuatia: 2*X + 4 = 0
// Solutie: X = -2
// Ecuatia: 0*X + 0 = 0
// Solutie: multimea Reala
// Ecuatia: 0*X + 2 = 0
// Ecuatia nu are solutie

// Problema 11: Se citesc a, b si c pentru ecuatia ax^2 + bx + c = 0. Se afiseaza solutiile reale.
function solveQuadraticEquation(a, b, c) {
  if (a === 0) {
    if (b === 0) {
      return c === 0 ? "Solutie: Multimea Reala" : "Ecuatia nu are solutii reale";
    }

    return `Solutie: X=${-c / b}`;
  }

  const discriminant = b ** 2 - 4 * a * c;

  if (discriminant < 0) {
    return "Ecuatia nu are solutii reale";
  }

  if (discriminant === 0) {
    return `Solutie: X=${-b / (2 * a)}`;
  }

  const firstSolution = (-b - Math.sqrt(discriminant)) / (2 * a);
  const secondSolution = (-b + Math.sqrt(discriminant)) / (2 * a);
  const [x1, x2] = [firstSolution, secondSolution].sort((first, second) => first - second);

  return `Solutii: X1=${x1}, X2=${x2}`;
}

console.log("\n11. Ecuatia de gradul 2");
for (const [a, b, c] of [[2, 1, 2], [2, 4, 2], [1, 1, -6], [0, 0, 0]]) {
  console.log(solveQuadraticEquation(a, b, c));
}

// Output:
// 11. Ecuatia de gradul 2
// Ecuatia nu are solutii reale
// Solutie: X=-1
// Solutii: X1=-3, X2=2
// Solutie: Multimea Reala

// Problema 12: Se citeste un intreg pozitiv. Se afiseaza crescator numerele de la 1 pana la el.
function listPositiveNumbersUpTo(number) {
  if (!Number.isInteger(number) || number < 1) {
    return "Valoarea trebuie sa fie un numar intreg pozitiv";
  }

  return Array.from({ length: number }, (_, index) => index + 1).join(" ");
}

console.log("\n12. Numere pozitive pana la valoarea citita");
console.log(listPositiveNumbersUpTo(5));

// Output:
// 12. Numere pozitive pana la valoarea citita
// 1 2 3 4 5

// Problema 13: Se citeste un intreg pozitiv. Se afiseaza descrescator numerele de la n - 1 pana la 0.
function listDescendingNumbersBelow(number) {
  if (!Number.isInteger(number) || number < 1) {
    return "Valoarea trebuie sa fie un numar intreg pozitiv";
  }

  return Array.from({ length: number }, (_, index) => number - index - 1).join(" ");
}

console.log("\n13. Numere descrescatoare mai mici decat valoarea citita");
console.log(listDescendingNumbersBelow(5));

// Output:
// 13. Numere descrescatoare mai mici decat valoarea citita
// 4 3 2 1 0

// Problema 14: Se citesc doua valori crescatoare. Se afiseaza numerele strict dintre ele sau un mesaj.
function listNumbersBetween(first, second) {
  const numbers = [];

  for (let number = first + 1; number < second; number += 1) {
    numbers.push(number);
  }

  return numbers.length > 0
    ? numbers.join(" ")
    : "Nu exista nici o valoare de afisat";
}

console.log("\n14. Numerele dintre cele doua valori");
for (const [first, second] of [[-2, 4], [3, 4], [4, 4]]) {
  console.log(listNumbersBetween(first, second));
}

// Output:
// 14. Numerele dintre cele doua valori
// -1 0 1 2 3
// Nu exista nici o valoare de afisat
// Nu exista nici o valoare de afisat

// Problema 15: Se citesc doua valori crescatoare. Se afiseaza toate numerele din interval, inclusiv capetele.
function listNumbersInRange(first, second) {
  const numbers = [];

  for (let number = first; number <= second; number += 1) {
    numbers.push(number);
  }

  return numbers.join(" ");
}

console.log("\n15. Numerele din intervalul inclusiv");
for (const [first, second] of [[-2, 4], [3, 4], [4, 4]]) {
  console.log(listNumbersInRange(first, second));
}

// Output:
// 15. Numerele din intervalul inclusiv
// -2 -1 0 1 2 3 4
// 3 4
// 4

// Problema 16: Se citesc doua valori crescatoare. Se afiseaza numerele pare din interval, inclusiv capetele.
function listEvenNumbersInRange(first, second) {
  const numbers = [];

  for (let number = first; number <= second; number += 1) {
    if (number % 2 === 0) {
      numbers.push(number);
    }
  }

  return numbers.length > 0 ? numbers.join(" ") : "Nici o valoare de afisat";
}

console.log("\n16. Numerele pare din interval");
for (const [first, second] of [[-3, 3], [3, 4], [3, 3]]) {
  console.log(listEvenNumbersInRange(first, second));
}

// Output:
// 16. Numerele pare din interval
// -2 0 2
// 4
// Nici o valoare de afisat

// Problema 17: Se citesc doua valori in orice ordine. Se afiseaza toate numerele dintre minim si maxim, inclusiv.
function listNumbersBetweenAnyValues(first, second) {
  const minimum = Math.min(first, second);
  const maximum = Math.max(first, second);
  const numbers = [];

  for (let number = minimum; number <= maximum; number += 1) {
    numbers.push(number);
  }

  return numbers.join(" ");
}

console.log("\n17. Numerele din interval indiferent de ordinea valorilor");
for (const [first, second] of [[-3, 3], [3, -3], [3, 3]]) {
  console.log(listNumbersBetweenAnyValues(first, second));
}

// Output:
// 17. Numerele din interval indiferent de ordinea valorilor
// -3 -2 -1 0 1 2 3
// -3 -2 -1 0 1 2 3
// 3

// Problema 18: Se citesc numere intregi pana la 0. Se afiseaza suma numerelor introduse.
function sumUntilZero(...numbers) {
  let sum = 0;

  for (const number of numbers) {
    if (number === 0) {
      break;
    }

    sum += number;
  }

  return `Suma numerelor introduse este ${sum}`;
}

console.log("\n18. Suma numerelor pana la introducerea lui 0");
console.log(sumUntilZero(-3, 2, 5, -1, 0));
console.log(sumUntilZero(5, 10, -3, -5, -2, 0));
console.log(sumUntilZero(0));

// Output:
// 18. Suma numerelor pana la introducerea lui 0
// Suma numerelor introduse este 3
// Suma numerelor introduse este 5
// Suma numerelor introduse este 0

// Problema 19: Se citeste n pozitiv. Se afiseaza primii n termeni Fibonacci fara a folosi tablouri.
function fibonacciTerms(count) {
  if (!Number.isInteger(count) || count < 1) {
    return "Valoarea trebuie sa fie un numar intreg pozitiv";
  }

  let first = 0;
  let second = 1;
  let sequence = "";

  for (let index = 0; index < count; index += 1) {
    sequence += `${index === 0 ? "" : " "}${first}`;
    const next = first + second;
    first = second;
    second = next;
  }

  return sequence;
}

console.log("\n19. Primele N numere din sirul Fibonacci");
console.log(fibonacciTerms(8));
console.log(fibonacciTerms(1));
console.log(fibonacciTerms(4));

// Output:
// 19. Primele N numere din sirul Fibonacci
// 0 1 1 2 3 5 8 13
// 0
// 0 1 1 2

// Problema 20: Se citeste un numar pozitiv. Se afiseaza termenii Fibonacci mai mici sau egali cu acesta.
function fibonacciUpTo(maximum) {
  if (!Number.isInteger(maximum) || maximum < 1) {
    return "Valoarea trebuie sa fie un numar intreg pozitiv";
  }

  let first = 0;
  let second = 1;
  let sequence = "";

  while (first <= maximum) {
    sequence += `${sequence === "" ? "" : " "}${first}`;
    const next = first + second;
    first = second;
    second = next;
  }

  return sequence;
}

console.log("\n20. Numerele Fibonacci mai mici sau egale cu valoarea citita");
console.log(fibonacciUpTo(13));
console.log(fibonacciUpTo(1));
console.log(fibonacciUpTo(6));

// Output:
// 20. Numerele Fibonacci mai mici sau egale cu valoarea citita
// 0 1 1 2 3 5 8 13
// 0 1 1
// 0 1 1 2 3 5

// Problema 21: Se citeste un numar. Se afiseaza toti divizorii lui.
function listDivisors(number) {
  if (!Number.isInteger(number)) {
    return "Valoarea trebuie sa fie un numar intreg";
  }

  if (number === 0) {
    return "Divizorii lui 0 nu pot fi enumerati";
  }

  const absoluteNumber = Math.abs(number);
  let divisors = "";

  for (let divisor = 1; divisor <= absoluteNumber; divisor += 1) {
    if (absoluteNumber % divisor === 0) {
      divisors += `${divisors === "" ? "" : " "}${divisor}`;
    }
  }

  return divisors;
}

console.log("\n21. Divizorii numarului");
console.log(listDivisors(12));
console.log(listDivisors(11));
console.log(listDivisors(9));

// Output:
// 21. Divizorii numarului
// 1 2 3 4 6 12
// 1 11
// 1 3 9

// Problema 22: Se citeste un numar. Se stabileste daca este prim.
function isPrime(number) {
  if (!Number.isInteger(number) || number < 2) {
    return false;
  }

  for (let divisor = 2; divisor <= Math.sqrt(number); divisor += 1) {
    if (number % divisor === 0) {
      return false;
    }
  }

  return true;
}

// Problema 22: Se afiseaza daca numarul primit este prim sau nu.
function describePrime(number) {
  return isPrime(number) ? "Numarul este prim" : "Numarul nu este prim";
}

console.log("\n22. Verificarea unui numar prim");
console.log(describePrime(1));
console.log(describePrime(2));
console.log(describePrime(16));

// Output:
// 22. Verificarea unui numar prim
// Numarul nu este prim
// Numarul este prim
// Numarul nu este prim

// Problema 23: Se citesc numere pana la 0. Pentru fiecare numar se afiseaza daca este prim.
function checkPrimesUntilZero(...numbers) {
  let results = "";

  for (const number of numbers) {
    if (number === 0) {
      break;
    }

    results += `${results === "" ? "" : "\n"}${describePrime(number)}`;
  }

  return results;
}

console.log("\n23. Verificarea numerelor prime pana la introducerea lui 0");
console.log(checkPrimesUntilZero(1, 15, 2, 10, 0));

// Output:
// 23. Verificarea numerelor prime pana la introducerea lui 0
// Numarul nu este prim
// Numarul nu este prim
// Numarul este prim
// Numarul nu este prim

// Problema 24: Se citeste un sir de numere intregi. Se afiseaza minimul.
function findMinimum(numbers) {
  if (numbers.length === 0) {
    return "Sirul nu contine valori";
  }

  let minimum = numbers[0];
  for (const number of numbers) {
    if (number < minimum) {
      minimum = number;
    }
  }

  return minimum;
}

console.log("\n24. Minimul sirului");
console.log(findMinimum([4, 5, 3, 0, -3, 1]));

// Output:
// 24. Minimul sirului
// -3

// Problema 25: Se citeste un sir de numere intregi. Se afiseaza maximul.
function findMaximum(numbers) {
  if (numbers.length === 0) {
    return "Sirul nu contine valori";
  }

  let maximum = numbers[0];
  for (const number of numbers) {
    if (number > maximum) {
      maximum = number;
    }
  }

  return maximum;
}

console.log("\n25. Maximul sirului");
console.log(findMaximum([4, 5, 3, 0, -3, 1]));

// Output:
// 25. Maximul sirului
// 5

// Problema 26: Se citeste un sir de numere intregi. Se afiseaza minimele locale, inclusiv la capetele sirului.
function findLocalMinimums(numbers) {
  const minimums = [];

  for (let index = 0; index < numbers.length; index += 1) {
    const isFirstMinimum = index === 0 && numbers.length > 1 && numbers[index] < numbers[index + 1];
    const isLastMinimum =
      index === numbers.length - 1 &&
      numbers.length > 1 &&
      numbers[index] < numbers[index - 1];
    const isMiddleMinimum =
      index > 0 &&
      index < numbers.length - 1 &&
      numbers[index] < numbers[index - 1] &&
      numbers[index] < numbers[index + 1];

    if (isFirstMinimum || isLastMinimum || isMiddleMinimum) {
      minimums.push(numbers[index]);
    }
  }

  return minimums.length > 0 ? minimums.join(", ") : "Nu exista minime locale";
}

console.log("\n26. Minimele locale ale sirului");
console.log(findLocalMinimums([4, 1, 3, 0, -3, 1]));
console.log(findLocalMinimums([0, 2, 4, 2, 3, 1]));

// Output:
// 26. Minimele locale ale sirului
// 1, -3
// 0, 2, 1

// Problema 27: Se citeste n strict pozitiv. Se genereaza sirul Fibonacci cu n elemente.
function generateFibonacciSequence(count) {
  if (!Number.isInteger(count) || count < 1) {
    return "Valoarea trebuie sa fie un numar intreg pozitiv";
  }

  const sequence = [];
  let first = 0;
  let second = 1;

  for (let index = 0; index < count; index += 1) {
    sequence.push(first);
    [first, second] = [second, first + second];
  }

  return sequence.join(", ");
}

console.log("\n27. Sirul Fibonacci cu N elemente");
console.log(generateFibonacciSequence(9));
console.log(generateFibonacciSequence(1));
console.log(generateFibonacciSequence(2));

// Output:
// 27. Sirul Fibonacci cu N elemente
// 0, 1, 1, 2, 3, 5, 8, 13, 21
// 0
// 0, 1

// Problema 28: Se citeste un sir de valori numerice. Se afiseaza suma elementelor.
function sumNumbers(numbers) {
  let sum = 0;

  for (const number of numbers) {
    sum += number;
  }

  return sum;
}

console.log("\n28. Suma elementelor sirului");
console.log(sumNumbers([4, 5, 3, 0, -3, 1]));

// Output:
// 28. Suma elementelor sirului
// 10

// Problema 29: Se citeste un sir numeric. Se afiseaza elementele mai mici decat media aritmetica.
function numbersBelowAverage(numbers) {
  if (numbers.length === 0) {
    return "Sirul nu contine valori";
  }

  const average = sumNumbers(numbers) / numbers.length;
  return numbers.filter((number) => number < average).join(", ");
}

console.log("\n29. Valorile mai mici decat media aritmetica");
console.log(numbersBelowAverage([4, 0, 7, -3, 3, 1]));

// Output:
// 29. Valorile mai mici decat media aritmetica
// 0, -3, 1

// Problema 30: Se citeste un sir de caractere. Se numara aparitiile caracterului "a".
function countLetterA(text) {
  return (text.match(/a/gi) || []).length;
}

console.log("\n30. Numarul aparitiilor caracterului a");
console.log(countLetterA("Ana are mere"));

// Output:
// 30. Numarul aparitiilor caracterului a
// 3

// Problema 31: Se citeste un sir de caractere. Se afiseaza pozitiile caracterului "a".
function positionsOfLetterA(text) {
  const positions = [];

  for (let index = 0; index < text.length; index += 1) {
    if (text[index].toLowerCase() === "a") {
      positions.push(index);
    }
  }

  return positions.join(" ");
}

console.log("\n31. Pozitiile caracterului a");
console.log(positionsOfLetterA("programare"));
console.log(positionsOfLetterA("algoritmica"));

// Output:
// 31. Pozitiile caracterului a
// 5 7
// 0 10

// Problema 32: Se citeste o propozitie. Se afiseaza numarul de cuvinte.
function countWords(sentence) {
  const words = sentence.trim().split(/\s+/);
  return sentence.trim() === "" ? 0 : words.length;
}

console.log("\n32. Numarul de cuvinte din propozitie");
console.log(countWords("Imi place sa fac programare"));
console.log(countWords("Vreau sa fiu programator!"));

// Output:
// 32. Numarul de cuvinte din propozitie
// 5
// 4

// Problema 33: Se citeste un sir de caractere. Se afiseaza procentajul vocalelor, ignorand spatiile albe.
function vowelPercentage(text) {
  const characters = text.replace(/\s/g, "");
  if (characters.length === 0) {
    return "Nu exista caractere pentru calcul";
  }

  const vowels = (characters.match(/[aeiouăâî]/gi) || []).length;
  return `${(vowels / characters.length) * 100}%`;
}

console.log("\n33. Procentajul vocalelor");
console.log(vowelPercentage("Ana are mere"));

// Output:
// 33. Procentajul vocalelor
// 60%

// Problema 34: Se citeste un sir de stringuri. Se numara aparitiile caracterului "a".
function countLetterAInStrings(strings) {
  let count = 0;

  for (const text of strings) {
    count += countLetterA(text);
  }

  return count;
}

console.log("\n34. Numarul aparitiilor caracterului a in siruri de stringuri");
console.log(countLetterAInStrings(["Ana", "are", "mere"]));

// Output:
// 34. Numarul aparitiilor caracterului a in siruri de stringuri
// 3
