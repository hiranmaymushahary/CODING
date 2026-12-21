// First index where arr[index] >= target (arr.length if none)
function lowerBound(arr, target) {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (arr[mid] >= target) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

// First index where arr[index] > target (arr.length if none)
function upperBound(arr, target) {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (arr[mid] > target) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

function intersection(nums1, nums2) {
    const a = [...nums1].sort((x, y) => x - y);
    const b = [...nums2].sort((x, y) => x - y);
    const result = [];

    let i = 0;
    while (i < a.length) {
        const value = a[i];

        // walk to the end of this group of equal numbers in a
        let j = i;
        while (j < a.length && a[j] === value) j++;

        // how many times `value` appears in b (two binary searches)
        const countInB = upperBound(b, value) - lowerBound(b, value);

  
        if (countInB > 0) result.push(value);

        i = j; // jump to the next different value
    }
    return result;
}

console.log(intersection([1, 2, 2, 1], [2, 2]));        // [2]
console.log(intersection([4, 9, 5], [9, 4, 9, 8, 4]));  // [4, 9]