// Finds the first index where arr[index] >= x
function lower_bound(arr, x) {

    let lo = 0;
    let hi = arr.length - 1;

    // If no element is found, return arr.length
    let ans = arr.length;

    while (lo <= hi) {

        // Find the middle index
        let mid = lo + Math.floor((hi - lo) / 2);

        // If middle element is smaller than x,
        // search in the right half
        if (arr[mid] < x) {
            lo = mid + 1;
        } 

        // Otherwise, we found a possible answer.
        // Store it and search on the left side
        else {
            ans = mid;
            hi = mid - 1;
        }
    }

    // Return the first index where element >= x
    return ans;
}


// Finds the first index where arr[index] > x
function upper_bound(arr, x) {

    let lo = 0;
    let hi = arr.length - 1;

    // If no element is found, return arr.length
    let ans = arr.length;

    while (lo <= hi) {

        // Find the middle index
        let mid = lo + Math.floor((hi - lo) / 2);

        // If middle element is smaller than or equal to x,
        // search in the right half
        if (arr[mid] <= x) {
            lo = mid + 1;
        } 

        // Otherwise, we found a possible answer.
        // Store it and search on the left side
        else {
            ans = mid;
            hi = mid - 1;
        }
    }

    // Return the first index where element > x
    return ans;
}


// Finds common elements in both arrays, including duplicates
function intersects(nums1, nums2) {

    // Copy and sort both arrays in ascending order
    const a = [...nums1].sort((x, y) => x - y);
    const b = [...nums2].sort((x, y) => x - y);

    // Stores the common elements
    const result = [];

    // Start from the first index of array a
    let i = 0;

    // Continue until we reach the end of array a
    while (i < a.length) {

        // Get the current number
        const value = a[i];

        // Start counting from the current index
        let j = i;

        // Move j forward while the same number appears
        while (j < a.length && a[j] === value) {
            j++;
        }

        // Calculate how many times value appears in array a
        const countInA = j - i;

        // Find how many times value appears in array b
        // Upper Bound - Lower Bound = Frequency
        const countInB = upper_bound(b, value) - lower_bound(b, value);

        // Take the smaller frequency because we need
        // the number of occurrences common to both arrays
        const times = Math.min(countInA, countInB);

        // Add the common number to result the required number of times
        for (let t = 0; t < times; t++) {
            result.push(value);
        }

        // Move i to the next different number
        // Skip the duplicates we have already counted
        i = j;
    }

    // Return the final intersection array
    return result;
}


console.log(intersects([1, 2, 2, 1], [2, 2]));


console.log(intersects([4, 9, 5], [9, 4, 9, 8, 4]));
