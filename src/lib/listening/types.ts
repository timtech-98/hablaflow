export type ListeningRating = "understood" | "not_understood";

export interface ListeningAttempt {
  itemId: string;
  rating: ListeningRating;
}
