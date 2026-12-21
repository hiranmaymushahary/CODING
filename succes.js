var successfulPairs = function(spells, potions, success) {

    potions.sort((a, b) => a - b);

    const m = potions.length;
    const pairs = [];

    // 2. Check each spell one by one
    for (let i = 0; i < spells.length; i++) {
        const spell = spells[i];
        let lo = 0;
        let hi = m - 1;
        let firstIdx = m; // assume NO potion works yet (m - m = 0)

        // 3. Binary search for the FIRST potion index that works
        while (lo <= hi) {
            const mid = lo + Math.floor((hi - lo) / 2);

            if (spell * potions[mid] >= success) {
                firstIdx = mid; // works! Save this index
                hi = mid - 1;   // go LEFT to see if a weaker potion also works
            } else {
                lo = mid + 1;   // too weak! Go RIGHT to try stronger potions
            }
        }

        // 4. Count all potions from firstIdx to the end
        pairs.push(m - firstIdx);
    }

    return pairs;
};