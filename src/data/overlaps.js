export const courts = ["5v5_1", "5v5_2", "5v5_3", "7v7_A", "7v7_B"];

export const overlaps = {
  "5v5_1": ["7v7_A"],
  "5v5_2": ["7v7_A", "7v7_B"],
  "5v5_3": ["7v7_B"],
  "7v7_A": ["5v5_1", "5v5_2"],
  "7v7_B": ["5v5_2", "5v5_3"],
};

export const testCases = [
  {
    id: "case-1",
    label: "Case 1",
    bookings: ["5v5_1"],
    expectedBlocked: ["7v7_A"],
  },
  {
    id: "case-2",
    label: "Case 2",
    bookings: ["7v7_A"],
    expectedBlocked: ["5v5_1", "5v5_2"],
  },
  {
    id: "case-3",
    label: "Case 3",
    bookings: ["5v5_1", "5v5_2"],
    expectedBlocked: ["7v7_A", "7v7_B"],
  },
  {
    id: "case-4",
    label: "Case 4",
    bookings: ["7v7_A", "7v7_B"],
    expectedBlocked: ["5v5_1", "5v5_2", "5v5_3"],
  },
];
