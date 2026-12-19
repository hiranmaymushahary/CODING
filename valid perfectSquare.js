/**
 * @param {number} num
 * @return {boolean}
 */
var isPerfectSquare = function(num) {
    let lo = 1;
    let hi = num;

    while(lo <= hi){
        let mid = lo + Math.floor((hi-lo)/2);
        let square = mid * mid;
        if(square === num) return true;
        else if(square < num){
            lo = mid + 1;
        } else{
            hi = mid - 1
        }
    }

    return false;
};

// 367