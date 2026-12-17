export const cleanMetaTitle = (word: string) => {
  // Keeps ordinary punctuation: without %, $ and ’ titles lose their meaning
  const regExpTitle = /[^a-zA-Zа-яА-Я0-9\s,'’"\-–—:#&.%$?!()+/]+/g;
  const result = word.replace(regExpTitle, '');
  return result.trim();
};
