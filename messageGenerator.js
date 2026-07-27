// Random Fortune Generator
// Combines three independently randomized pieces of data into one message.

const openers = [
  'Today, the universe whispers that',
  'A little bird told me that',
  'The stars have aligned to reveal that',
  'Deep in your heart, you already know that',
  'Somewhere, a fortune cookie confirms that',
  'Your future self wants you to know that',
];

const subjects = [
  'your next big idea',
  'an unexpected friendship',
  'a bold decision',
  'the coffee you drink tomorrow',
  'a forgotten dream',
  'your sense of humor',
  'a stranger you have not met yet',
  'that project you keep putting off',
];

const outcomes = [
  'will change everything for the better.',
  'is about to surprise you.',
  'holds more power than you realize.',
  'will lead to an adventure worth telling.',
  'is quietly preparing you for something great.',
  'deserves your full attention this week.',
  'will bring good luck your way.',
];

const emojis = ['✨', '🔮', '🍀', '🌟', '🪐', '🌈', '🎲'];

function getRandomElement(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

function generateMessage() {
  const opener = getRandomElement(openers);
  const subject = getRandomElement(subjects);
  const outcome = getRandomElement(outcomes);
  const emoji = getRandomElement(emojis);

  return `${opener} ${subject} ${outcome} ${emoji}`;
}

console.log(generateMessage());
