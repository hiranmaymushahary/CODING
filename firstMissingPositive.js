
var firstMissingPositive = function(nums) {
    const n = nums.length;

    for(let i = 0 ; i < n ; i++){
        while(
            nums[i] > 0 &&
            nums[i] <= n &&
            nums[nums[i] - 1] !== nums[i]
        ){
            const correct = nums[i] - 1;
            [nums[i],nums[correct]] = [nums[correct] , nums[i]]
        }

    }

    for(let i = 0 ; i<n ; i++){
        if(nums[i] !== i+1) return i +1
    }
    return n + 1;
};


// time complexity : o(n)
// space complexity : o(1)