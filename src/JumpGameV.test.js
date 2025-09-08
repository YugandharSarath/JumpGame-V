import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import JumpGameV from './JumpGameV';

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

describe('Jump Game V Algorithm', () => {
    test('Example 1: Basic case', () => {
        const arr = [6,4,14,6,8,13,9,7,10,6,12];
        const d = 2;
        const result = jumpGameV(arr, d);
        expect(result).toBe(4);
    });

    test('Example 2: All equal heights', () => {
        const arr = [3,3,3,3,3];
        const d = 3;
        const result = jumpGameV(arr, d);
        expect(result).toBe(1);
    });

    test('Example 3: Strictly decreasing', () => {
        const arr = [7,6,5,4,3,2,1];
        const d = 1;
        const result = jumpGameV(arr, d);
        expect(result).toBe(7);
    });

    test('Single element array', () => {
        const arr = [42];
        const d = 1;
        const result = jumpGameV(arr, d);
        expect(result).toBe(1);
    });

    test('Large jump distance', () => {
        const arr = [10,8,6,4,2];
        const d = 10;
        const result = jumpGameV(arr, d);
        expect(result).toBe(5);
    });

    test('Complex path finding', () => {
        const arr = [15,13,11,12,10,8,6,4,2,14];
        const d = 3;
        const result = jumpGameV(arr, d);
        expect(result).toBeGreaterThan(1);
    });

    test('Edge case: minimum constraints', () => {
        const arr = [1];
        const d = 1;
        const result = jumpGameV(arr, d);
        expect(result).toBe(1);
    });
});

describe('JumpGameV Component', () => {
    test('renders correctly with default values', () => {
        render(<JumpGameV />);

        expect(screen.getByText('Jump Game V')).toBeInTheDocument();
        expect(screen.getByText('Hard')).toBeInTheDocument();
        expect(screen.getByTestId('array-input')).toBeInTheDocument();
        expect(screen.getByTestId('d-input')).toBeInTheDocument();
        expect(screen.getByTestId('calculate-button')).toBeInTheDocument();
    });

    test('calculates result correctly for valid input', async () => {
        render(<JumpGameV />);

        const arrayInput = screen.getByTestId('array-input');
        const dInput = screen.getByTestId('d-input');
        const calculateButton = screen.getByTestId('calculate-button');

        fireEvent.change(arrayInput, { target: { value: '[6,4,14,6,8,13,9,7,10,6,12]' } });
        fireEvent.change(dInput, { target: { value: '2' } });

        fireEvent.click(calculateButton);

        await waitFor(() => {
            const resultValue = screen.getByTestId('result-value');
            expect(resultValue).toHaveTextContent('4');
        });
    });

    test('shows error for invalid array format', async () => {
        render(<JumpGameV />);

        const arrayInput = screen.getByTestId('array-input');
        const calculateButton = screen.getByTestId('calculate-button');

        fireEvent.change(arrayInput, { target: { value: 'invalid' } });
        fireEvent.click(calculateButton);

        await waitFor(() => {
            const errorMessage = screen.getByTestId('error-message');
            expect(errorMessage).toBeInTheDocument();
        });
    });

    test('shows error for empty array', async () => {
        render(<JumpGameV />);

        const arrayInput = screen.getByTestId('array-input');
        const calculateButton = screen.getByTestId('calculate-button');

        fireEvent.change(arrayInput, { target: { value: '' } });
        fireEvent.click(calculateButton);

        await waitFor(() => {
            const errorMessage = screen.getByTestId('error-message');
            expect(errorMessage).toHaveTextContent('Array cannot be empty');
        });
    });

    test('shows error for array length > 1000', async () => {
        render(<JumpGameV />);

        const arrayInput = screen.getByTestId('array-input');
        const calculateButton = screen.getByTestId('calculate-button');

        const largeArray = Array(1001).fill(1).join(',');
        fireEvent.change(arrayInput, { target: { value: `[${largeArray}]` } });
        fireEvent.click(calculateButton);

        await waitFor(() => {
            const errorMessage = screen.getByTestId('error-message');
            expect(errorMessage).toHaveTextContent('Array length must be ≤ 1000');
        });
    });

    test('shows error for elements outside valid range', async () => {
        render(<JumpGameV />);

        const arrayInput = screen.getByTestId('array-input');
        const calculateButton = screen.getByTestId('calculate-button');

        fireEvent.change(arrayInput, { target: { value: '[100001]' } });
        fireEvent.click(calculateButton);

        await waitFor(() => {
            const errorMessage = screen.getByTestId('error-message');
            expect(errorMessage).toHaveTextContent('Array elements must be between 1 and 100000');
        });
    });

    test('shows error for invalid d value', async () => {
        render(<JumpGameV />);

        const dInput = screen.getByTestId('d-input');
        const calculateButton = screen.getByTestId('calculate-button');

        fireEvent.change(dInput, { target: { value: '0' } });
        fireEvent.click(calculateButton);

        await waitFor(() => {
            const errorMessage = screen.getByTestId('error-message');
            expect(errorMessage).toHaveTextContent('d must be between 1 and array length');
        });
    });

    test('handles input changes correctly', () => {
        render(<JumpGameV />);

        const arrayInput = screen.getByTestId('array-input');
        const dInput = screen.getByTestId('d-input');

        fireEvent.change(arrayInput, { target: { value: '[1,2,3]' } });
        fireEvent.change(dInput, { target: { value: '3' } });

        expect(arrayInput.value).toBe('[1,2,3]');
        expect(dInput.value).toBe('3');
    });

    test('displays examples section', () => {
        render(<JumpGameV />);

        expect(screen.getByText('Examples')).toBeInTheDocument();
        expect(screen.getByText('Example 1')).toBeInTheDocument();
        expect(screen.getByText('Example 2')).toBeInTheDocument();
        expect(screen.getByText('Example 3')).toBeInTheDocument();
    });

    test('shows visualization for small arrays', async () => {
        render(<JumpGameV />);

        const arrayInput = screen.getByTestId('array-input');
        fireEvent.change(arrayInput, { target: { value: '[5,4,3,2,1]' } });

        expect(screen.getByText('Array Visualization')).toBeInTheDocument();
    });

    test('clears error when valid input is provided', async () => {
        render(<JumpGameV />);

        const arrayInput = screen.getByTestId('array-input');
        const calculateButton = screen.getByTestId('calculate-button');

        fireEvent.change(arrayInput, { target: { value: 'invalid' } });
        fireEvent.click(calculateButton);

        await waitFor(() => {
            expect(screen.getByTestId('error-message')).toBeInTheDocument();
        });

        fireEvent.change(arrayInput, { target: { value: '[1,2,3]' } });
        fireEvent.click(calculateButton);

        await waitFor(() => {
            expect(screen.queryByTestId('error-message')).not.toBeInTheDocument();
        });
    });
});