export const BOOK_STATUS = {
  WANT_TO_READ: "Want to Read",
  READING: "Reading",
  COMPLETED: "Completed",
} as const;

export const BOOK_STATUS_OPTIONS = [
  BOOK_STATUS.WANT_TO_READ,
  BOOK_STATUS.READING,
  BOOK_STATUS.COMPLETED,
];