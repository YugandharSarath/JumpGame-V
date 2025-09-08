import React, { useState, useMemo } from 'react';

const jumpGameV = (arr, d) => {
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
};

const findOptimalPath = (arr, d) => {
    const n = arr.length;
    const memo = new Array(n).fill(-1);
    const paths = new Array(n).fill(null);

    const dfs = (i) => {
        if (memo[i] !== -1) {
            return { count: memo[i], path: paths[i] };
        }

        let maxJumps = 1;
        let bestPath = [i];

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
                const result = dfs(j);
                if (1 + result.count > maxJumps) {
                    maxJumps = 1 + result.count;
                    bestPath = [i, ...result.path];
                }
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
                const result = dfs(j);
                if (1 + result.count > maxJumps) {
                    maxJumps = 1 + result.count;
                    bestPath = [i, ...result.path];
                }
            }
        }

        memo[i] = maxJumps;
        paths[i] = bestPath;
        return { count: maxJumps, path: bestPath };
    };

    let bestOverall = { count: 1, path: [0] };
    for (let i = 0; i < n; i++) {
        const result = dfs(i);
        if (result.count > bestOverall.count) {
            bestOverall = result;
        }
    }

    return bestOverall.path;
};

const JumpGameV = () => {
    const [arrayInput, setArrayInput] = useState('[6,4,14,6,8,13,9,7,10,6,12]');
    const [dInput, setDInput] = useState('2');
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const [optimalPath, setOptimalPath] = useState([]);

    const parseArray = (input) => {
        try {

            const cleaned = input.replace(/[\[\]]/g, '').trim();
            if (!cleaned) return [];

            const numbers = cleaned.split(',').map(x => {
                const num = parseInt(x.trim());
                if (isNaN(num)) throw new Error('Invalid number');
                return num;
            });

            return numbers;
        } catch (e) {
            throw new Error('Invalid array format. Use format: [1,2,3,4]');
        }
    };

    const calculateResult = () => {
        try {
            setError('');

            const arr = parseArray(arrayInput);
            const d = parseInt(dInput);

            if (arr.length === 0) {
                throw new Error('Array cannot be empty');
            }

            if (arr.length > 1000) {
                throw new Error('Array length must be ≤ 1000');
            }

            if (arr.some(x => x < 1 || x > 100000)) {
                throw new Error('Array elements must be between 1 and 100000');
            }

            if (isNaN(d) || d < 1 || d > arr.length) {
                throw new Error('d must be between 1 and array length');
            }

            const maxJumps = jumpGameV(arr, d);
            const path = findOptimalPath(arr, d);

            setResult(maxJumps);
            setOptimalPath(path);

        } catch (err) {
            setError(err.message);
            setResult(null);
            setOptimalPath([]);
        }
    };

    const examples = [
        {
            title: "Example 1",
            input: "arr = [6,4,14,6,8,13,9,7,10,6,12], d = 2",
            output: "4",
            explanation: "Start at index 10: 10 → 8 → 6 → 7"
        },
        {
            title: "Example 2", 
            input: "arr = [3,3,3,3,3], d = 3",
            output: "1",
            explanation: "Cannot jump anywhere due to equal heights"
        },
        {
            title: "Example 3",
            input: "arr = [7,6,5,4,3,2,1], d = 1", 
            output: "7",
            explanation: "Start at index 0, visit all indices"
        }
    ];

    const currentArray = useMemo(() => {
        try {
            return parseArray(arrayInput);
        } catch {
            return [];
        }
    }, [arrayInput]);

    return (
        <div className="container">
            <div className="header">
                <h1 className="title">Jump Game V</h1>
                <p className="description">
                    Find the maximum number of indices you can visit by jumping between elements,
                    where you can only jump to lower heights within distance d.
                </p>
            </div>

            <div className="input-section">
                <div className="input-group">
                    <label className="input-label" htmlFor="array-input">
                        Array (comma-separated, e.g., [6,4,14,6,8,13,9,7,10,6,12]):
                    </label>
                    <input
                        id="array-input"
                        data-testid="array-input"
                        type="text"
                        className={`input-field ${error && error.includes('array') ? 'error' : ''}`}
                        value={arrayInput}
                        onChange={(e) => setArrayInput(e.target.value)}
                        placeholder="[6,4,14,6,8,13,9,7,10,6,12]"
                    />
                </div>

                <div className="input-group">
                    <label className="input-label" htmlFor="d-input">
                        Maximum Jump Distance (d):
                    </label>
                    <input
                        id="d-input"
                        data-testid="d-input"
                        type="number"
                        className={`input-field ${error && error.includes('d') ? 'error' : ''}`}
                        value={dInput}
                        onChange={(e) => setDInput(e.target.value)}
                        placeholder="2"
                        min="1"
                    />
                </div>

                <button
                    data-testid="calculate-button"
                    className="calculate-btn"
                    onClick={calculateResult}
                >
                    Calculate Maximum Jumps
                </button>

                {error && (
                    <div data-testid="error-message" className="error-message">
                        {error}
                    </div>
                )}
            </div>

            {result !== null && (
                <div className="result-section">
                    <div className="result-title">Maximum Indices You Can Visit</div>
                    <div data-testid="result-value" className="result-value">{result}</div>
                    <div className="result-explanation">
                        {optimalPath.length > 0 && (
                            `Optimal path: ${optimalPath.join(' → ')}`
                        )}
                    </div>
                </div>
            )}

            {currentArray.length > 0 && currentArray.length <= 20 && (
                <div className="visualization">
                    <div className="viz-title">Array Visualization</div>
                    <div className="array-container">
                        {currentArray.map((value, index) => (
                            <div key={index} className="array-element">
                                <div 
                                    className={`element-bar ${optimalPath.includes(index) ? 'path-element' : ''}`}
                                    style={{ height: `${20 + (value / Math.max(...currentArray)) * 80}px` }}
                                >
                                    {value}
                                </div>
                                <div className="element-index">{index}</div>
                            </div>
                        ))}
                    </div>
                    {optimalPath.length > 0 && (
                        <div className="path-info">
                            <strong>Green elements show the optimal path</strong>
                        </div>
                    )}
                </div>
            )}

            <div className="examples">
                <div className="examples-title">Examples</div>
                {examples.map((example, index) => (
                    <div key={index} className="example">
                        <div className="example-title">{example.title}</div>
                        <div className="example-input"><strong>Input:</strong> {example.input}</div>
                        <div className="example-output"><strong>Output:</strong> {example.output}</div>
                        <div className="example-explanation">
                            <strong>Explanation:</strong> {example.explanation}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default JumpGameV;