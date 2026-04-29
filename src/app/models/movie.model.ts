export interface Actor {
  name: string;
  character: string;
  photo: string;
}

export interface Comment {
  id: number;
  author: string;
  text: string;
  rating: number;
  date: string;
  avatar: string;
}

export interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string[];
  rating: number;
  director: string;
  synopsis: string;
  longSynopsis: string;
  poster: string;
  backdrop: string;
  releaseDate: string;
  duration: number;
  actors: Actor[];
  photos: string[];
  review: string;
  comments: Comment[];
  featured?: boolean;
}
