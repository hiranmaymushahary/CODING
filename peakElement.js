
function findPeakElement(nums) {
    let lo = 0;
    let hi = nums.length - 1;
    let ans = 1

    while (lo <= hi) {

        let mid = lo + Math.floor((hi - lo) / 2);

        if (nums[mid] > nums[mid + 1]) {

            // We are going down, so a peak exists
            // at mid or somewhere on the left side.
            ans = mid 
            hi = mid - 1;

        } else {

            // We are going up, so a peak exists
            // somewhere on the right side.
            lo = mid + 1;
        }
    }

    // lo and hi meet at the peak index
    return lo;
}

// Examples
console.log(findPeakElement([1, 2, 3, 1]));       // 2
console.log(findPeakElement([1, 2, 1, 3, 5, 6, 4])); // 1 or 5