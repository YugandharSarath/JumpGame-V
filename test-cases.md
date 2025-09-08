# Jump Game V - Test Cases

## Test Case 1: Basic Example
**Input:**
```
arr = [6,4,14,6,8,13,9,7,10,6,12]
d = 2
```
**Expected Output:** `4`
**Explanation:** Start at index 10, path: 10 → 8 → 6 → 7

## Test Case 2: All Equal Heights
**Input:**
```
arr = [3,3,3,3,3]
d = 3
```
**Expected Output:** `1`
**Explanation:** Cannot jump anywhere due to equal heights constraint

## Test Case 3: Strictly Decreasing
**Input:**
```
arr = [7,6,5,4,3,2,1]
d = 1
```
**Expected Output:** `7`
**Explanation:** Start at index 0, can visit all indices sequentially

## Test Case 4: Single Element
**Input:**
```
arr = [42]
d = 1
```
**Expected Output:** `1`
**Explanation:** Only one element exists, so maximum is 1

## Test Case 5: No Valid Jumps
**Input:**
```
arr = [1,2,1,2,1]
d = 1
```
**Expected Output:** `1`
**Explanation:** Each element can only reach higher or equal elements, preventing any valid jumps

## Test Case 6: Large Jump Distance
**Input:**
```
arr = [10,8,6,4,2]
d = 10
```
**Expected Output:** `5`
**Explanation:** Can jump from any position to any lower position, start at index 0

## Test Case 7: Complex Path
**Input:**
```
arr = [15,13,11,12,10,8,6,4,2,14]
d = 3
```
**Expected Output:** `6`
**Explanation:** Multiple possible paths, find the longest one

## Test Case 8: Minimum Constraints
**Input:**
```
arr = [1]
d = 1
```
**Expected Output:** `1`
**Explanation:** Minimum possible input size

## Test Case 9: Barriers Block Long Path
**Input:**
```
arr = [5,1,9,2,8,3,7,4,6]
d = 2
```
**Expected Output:** `3`
**Explanation:** High barriers prevent longer paths

## Test Case 10: Optimal Start Position
**Input:**
```
arr = [2,1,4,3,6,5,8,7]
d = 2
```
**Expected Output:** `4`
**Explanation:** Need to find the optimal starting position for maximum path length

## Edge Cases Summary

1. **Boundary Conditions**: Single element, all equal elements
2. **Maximum Constraints**: Large arrays (up to 1000 elements), maximum values
3. **Path Blocking**: High intermediate elements preventing jumps
4. **Optimal Strategy**: Cases where starting position significantly affects result
5. **Distance Limits**: Cases where jump distance `d` is the limiting factor

## Performance Test Cases

For arrays approaching the constraint limits:
- Array length: 1000 elements
- Element values: up to 100,000
- Jump distance: up to array length
