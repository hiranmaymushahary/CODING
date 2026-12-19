
function findMin(nums) {
    let n = nums.length;
    let lo = 0;
    let hi = n - 1;

    while (lo <= hi) {
        let mid = lo + Math.floor((hi - lo) / 2);

        if (nums[lo] <= nums[hi]) return nums[lo];

        if (mid - 1 >= 0 && nums[mid] < nums[mid - 1]) {
            return nums[mid];
        }

        if (mid + 1 < n && nums[mid + 1] < nums[mid]) {
            return nums[mid + 1];
        }

        if (nums[lo] < nums[mid]) {
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }

    return -1;
}

// Example tests:
console.log(findMin([4, 5, 6, 7, 0, 1, 2])); // Output: 0
console.log(findMin([11, 13, 15, 17]));      // Output: 11
console.log(findMin([2, 1]));                // Output: 1