/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */

function lower_bound(arr , x) {
    lo = 0;
    hi = arr.length - 1;
    
    let ans = arr.length;
    
    while(lo <= hi){
        let mid = lo + Math.floor((hi - lo)/2);
        if(arr[mid] < x){
            lo = mid + 1
        } else{
            ans = mid;
            hi = mid -1;
        }

    }
    return ans;


}

function upper_bound(arr , x){
    lo = 0;
    hi = arr.length - 1;
    ans = arr.length;

    while(lo <= hi){
        let mid = lo + Math.floor((hi - lo)/2);

        if(arr[mid] <= x){
            lo = mid + 1;
        } else{
            ans = mid;
            hi = mid - 1;
        }
    }

    return ans;
}

var searchRange = function(nums, target) {

    let lb = lower_bound(nums , target);
    if(lb >= nums.length || nums[lb] != target){
        return[-1 ,-1];
    }

    let ub = upper_bound(nums , target);
    return [lb , ub - 1];
    
};