var input = [
  1,
  2,
  3,
  [4],
  [5, 6, [7], [8, [9, [10]]]],
  11,
  12,
  13,
  [14, [[[[[15, [16]]]]]]],
  17,
  18,
  [19, [20, [21, [22, [23, [24, [[[[[25]]]]]]]]]]],
];

const temp = [];
const n = input.length;

function flatten(input, idx, n) {
  if (idx == n) return;
  if (input[idx] instanceof Number) {
    temp.push(input[idx]);
    flatten(input, idx + 1, n);
  }

  temp.push(...flatten(input[idx], 0, n));
}

const res = flatten(input, 0, n);

console.log(res);

// [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25]
