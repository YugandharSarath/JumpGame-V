# Jump Game V - Solution

## Step-by-Step Explanation

The problem can be solved using **Dynamic Programming with Memoization**. We use DFS (Depth-First Search) to explore all possible paths and memoize results to avoid redundant calculations.

### Algorithm Steps

1. **Initialize**: Create a memoization array to store results for each index
2. **DFS Function**: For each starting index, calculate the maximum number of indices reachable
3. **Jump Validation**: Check if jump from index `i` to `j` is valid:
   - `arr[i] > arr[j]` (destination must be lower)
   - All intermediate heights between `i` and `j` must be lower than `arr[i]`
   - Jump distance must be within `d`
4. **Try All Directions**: From each index, try jumping both left and right
5. **Combine Results**: Take the maximum result across all possible starting indices

## Dry Run Example

Let's trace through Example 1: `arr = [6,4,14,6,8,13,9,7,10,6,12], d = 2`

**Array visualization:**
```
Index:  0  1   2  3  4   5  6  7   8  9  10
Value:  6  4  14  6  8  13  9  7  10  6  12
```

**Starting from index 10 (value = 12):**
- Can jump to index 8 (value = 10): 12 > 10 ✓, distance = 2 ≤ d ✓, intermediate index 9 (value = 6) < 12 ✓
- From index 8, can jump to index 6 (value = 9): 10 > 9 ✓, distance = 2 ≤ d ✓, intermediate index 7 (value = 7) < 10 ✓
- From index 6, can jump to index 7 (value = 7): 9 > 7 ✓, distance = 1 ≤ d ✓
- From index 7, no further valid jumps

**Path**: 10 → 8 → 6 → 7 = **4 indices**

## Optimized JavaScript Solution

```javascript
function jumpGameV(arr, d) {
    const n = arr.length;
    const memo = new Array(n).fill(-1);

    const dfs = (i) => {
        if (memo[i] !== -1) {
            return memo[i];
        }

        let maxJumps = 1; 

        for (let j = i + 1; j <= Math.min(i + d, n - 1); j++) {
            if (arr[j] >= arr[i]) break; 

            let valid = true;
            for (let k = i + 1; k < j; k++) {
                if (arr[k] >= arr[i]) {
                    valid = false;
                    break;
                }
            }

            if (valid) {
                maxJumps = Math.max(maxJumps, 1 + dfs(j));
            }
        }

        for (let j = i - 1; j >= Math.max(i - d, 0); j--) {
            if (arr[j] >= arr[i]) break; 

            let valid = true;
            for (let k = i - 1; k > j; k--) {
                if (arr[k] >= arr[i]) {
                    valid = false;
                    break;
                }
            }

            if (valid) {
                maxJumps = Math.max(maxJumps, 1 + dfs(j));
            }
        }

        memo[i] = maxJumps;
        return maxJumps;
    };

    let result = 1;
    for (let i = 0; i < n; i++) {
        result = Math.max(result, dfs(i));
    }

    return result;
}
```

## Complexity Analysis

### Time Complexity: O(n² × d)
- We have `n` possible starting positions
- For each position, we explore up to `2d` directions (left and right)
- For each potential jump, we validate up to `d` intermediate positions
- With memoization, each position is computed only once
- Total: O(n × d × d) = O(n × d²), but in worst case it's O(n² × d)

### Space Complexity: O(n)
- Memoization array: O(n)
- Recursion stack depth: O(n) in worst case
- Total: O(n)

## Alternative Optimized Approach

For better performance, we can optimize the intermediate height checking:

```javascript
function jumpGameVOptimized(arr, d) {
    const n = arr.length;
    const memo = new Array(n).fill(-1);

    const dfs = (i) => {
        if (memo[i] !== -1) return memo[i];

        let maxJumps = 1;

        for (let j = i + 1; j <= Math.min(i + d, n - 1) && arr[j] < arr[i]; j++) {
            maxJumps = Math.max(maxJumps, 1 + dfs(j));
        }

        for (let j = i - 1; j >= Math.max(i - d, 0) && arr[j] < arr[i]; j--) {
            maxJumps = Math.max(maxJumps, 1 + dfs(j));
        }

        return memo[i] = maxJumps;
    };

    let result = 1;
    for (let i = 0; i < n; i++) {
        result = Math.max(result, dfs(i));
    }
    return result;
}
```

This optimization works because if we encounter a height ≥ current height while scanning, we can stop immediately - all positions beyond that point are unreachable due to the intermediate obstacle.

## Key Insights

1. **Memoization is crucial** - Without it, time complexity becomes exponential
2. **Early termination** - Stop scanning when we hit a blocking height
3. **Bidirectional search** - Check both left and right directions from each position
4. **Global optimization** - Try starting from every possible index to find the global maximum