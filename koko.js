// Can Koko finish all the bananas within h hours if she eats k bananas per hour?
function canFinish(piles, h, mid ) {
    let hoursNeeded = 0;

    for (const pile of piles) {
       
        hoursNeeded += Math.ceil(pile / mid);
    }

    return hoursNeeded <= h;
}

function minEatingSpeed(piles, h) {
    let low = 1;                    // slowest possible speed
    let high = Math.max(...piles);  // fastest speed we would ever need
    let ans = 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (canFinish(piles, h, mid)) {

            ans = mid
            high = mid - 1;      
        } else {
            low = mid + 1;    // mid is too slow, so we need a faster speed
        }
    }

    return ans; 
}

console.log(minEatingSpeed([3, 6, 7, 11], 8));        // 4
console.log(minEatingSpeed([30, 11, 23, 4, 20], 5));  // 30
