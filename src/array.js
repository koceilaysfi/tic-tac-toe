/**
 * Checks if all elements of subArray are present in mainArray.
 * @param {Array} mainArray
 * @param {Array} subArray
 * @returns {Boolean}
 */
const containsAllElements = (mainArray, subArray) => {
  const mainSet = new Set(mainArray);
  return subArray.every((element) => mainSet.has(element));
};

/**
 * Checks if the target array contains all elements of at least one array in a list.
 * @param {Array<Array>} listOfArrays
 * @param {Array} targetArray
 * @returns {Boolean}
 */
export const isTargetArrayContainingAny = (listOfArrays, targetArray) =>
  listOfArrays.some((array) => containsAllElements(targetArray, array));

/**
 * Returns the array of elements present in the source array but not in the excluded array.
 *
 * @param {Array<*>} sourceArray
 * @param {Array<*>} excludedArray
 * @returns {Array<*>}
 */
export const arraysDifference = (sourceArray, excludedArray) => {
  return sourceArray.filter((item) => !excludedArray.includes(item));
};

/**
 * Returns an array of unique IDs from multiple arrays,
 * prioritized so that the most selective IDs appear first.
 * @param {Array<Array<any>>} listOfIdArrays
 * @param {Array<any>} referenceCombination
 * @returns {Array<any>}
 */
export const selectIdsByPriority = (listOfIdArrays, referenceCombination) => {
  const firstDegreeIds = [];
  const secondDegreeIds = [];
  const thirdDegreeIds = [];

  for (const idsArray of listOfIdArrays) {
    const difference = arraysDifference(idsArray, referenceCombination);
    const diffLength = difference.length;

    if (diffLength === 1) {
      firstDegreeIds.unshift(...difference);
    } else if (diffLength === 2) {
      secondDegreeIds.unshift(...difference);
    } else {
      thirdDegreeIds.unshift(...difference);
    }
  }
  const prioritizedIds = new Set([
    ...firstDegreeIds,
    ...secondDegreeIds,
    ...thirdDegreeIds,
  ]);
  return [...prioritizedIds];
};

/**
 * Returns an array of the most unique selective IDs from multiple arrays,
 * @param {Array<Array<any>>} listOfIdArrays
 * @param {Array<any>} referenceCombination
 * @returns {Array<any>}
 */
export const selectIdsFirstPriority = (
  listOfIdArrays,
  referenceCombination
) => {
  const ids = [];
  for (const idsArray of listOfIdArrays) {
    const difference = arraysDifference(idsArray, referenceCombination);
    if (difference.length === 1) {
      ids.unshift(difference[0]);
    }
  }
  const setIds = new Set(ids);
  return [...setIds];
};
