
function countInvalidTriplets(arr) {
    arr.sort((a, b) => a - b);

    let n = arr.length;
    let count = 0;

    for (let i = 0; i < n - 2; i++) {

        for (let j = i + 1; j < n - 1; j++) {

            let target = arr[i] + arr[j];

            let lo = j + 1;
            let hi = n;

            while (lo < hi) {
                let mid = lo + Math.floor((hi - lo) / 2);

                if (arr[mid] >= target) {
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }

            count += n - lo;
        }
    }

    return count;
}

// Example
let arr = [4, 2, 10];

console.log(countInvalidTriplets(arr));

// o(n^2logn)