function search(nums, target) {
    let lo = 0;
    let hi = nums.length - 1;

    while (lo <= hi) {
        let mid = lo + Math.floor((hi - lo) / 2);

        if (nums[mid] === target) return mid;

        // check if mid lies in upper curve or lower curve
        if (nums[mid] >= nums[lo]) {
            // upper curve
            // left part is always sorted, so compare there
            if (target >= nums[lo] && target < nums[mid]) {
                // target is in left part
                hi = mid - 1; // discard right
            } else {
                // target is in right
                lo = mid + 1; // discard left
            }
        } else {
            // lower curve
            // right part is always sorted
            if (target > nums[mid] && target <= nums[hi]) {
                // target is in right
                lo = mid + 1; // discard left
            } else {
                // target is in left
                hi = mid - 1; // discard right
            }
        }
    }

    return -1;
}

// Example test:
console.log(search([4, 5, 6, 7, 0, 1, 2], 0)); // Output: 4

