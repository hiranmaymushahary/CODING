function canPaintBoards(A, C, mid) {
    let painters = 1;
    let unitsPainted = 0;

    for (let i = 0; i < C.length; i++) {
        if (unitsPainted + C[i] <= mid) {
            unitsPainted += C[i];
        } else {
            painters++;
            unitsPainted = C[i];
        }

        if (painters > A) {
            return false;
        }
    }

    return true;
}

function paint(A, B, C) {
    let lo = 0;
    let hi = 0;

    for (let i = 0; i < C.length; i++) {
        if (C[i] > lo) {
            lo = C[i];
        }
        hi += C[i];
    }

    let ans = 1;

    while (lo <= hi) {
        let mid = lo + Math.floor((hi - lo) / 2);

        if (canPaintBoards(A, C, mid)) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }

    return (BigInt(ans) * BigInt(B) % 10000003n).toString();
}

// --- Test Cases ---
console.log("Example 1:", paint(2, 1, [10, 20, 30, 40])); // Expected: 60
console.log("Example 2:", paint(2, 5, [1, 10]));          // Expected: 50
console.log("Example 3:", paint(3, 2, [10, 20, 30, 40])); // Expected: 80