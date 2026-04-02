export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface PostsState {
  posts: Post[];
  postsLoaded: boolean;
}

export type PostsAction =
  | { type: "SET_POSTS"; payload: Post[] }
  | { type: "ADD_POST"; payload: Post }
  | { type: "PATCH_POST"; payload: { id: number; title: string } }
  | { type: "DELETE_POST"; payload: number };

export interface ButtonProps {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}

export interface InputProps {
  value: string | number;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void;
  placeholder?: string;
  type?: string;
  name?: string;
}

export interface DogResponse {
  message: string[] | Record<string, unknown>;
  status: string;
}

export interface WeatherResponse {
  current_weather?: {
    temperature: number;
    windspeed: number;
  };
}

export {};