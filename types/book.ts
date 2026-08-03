export interface Book {
  _id: string;
  title: string;
  author: string;
  tags: string[];
  status:
    | "Want to Read"
    | "Reading"
    | "Completed";

  owner: string;

  createdAt: string;

  updatedAt: string;
}

export interface CreateBookPayload {
  title: string;
  author: string;
  tags: string[];
  status: Book["status"];
}