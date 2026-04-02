import React, { createContext, useContext, useReducer, ReactNode } from "react";
import { Post, PostsAction, PostsState } from "../types";

const initialState: PostsState = {
  posts: [],
  postsLoaded: false,
};

function postsReducer(state: PostsState, action: PostsAction): PostsState {
  switch (action.type) {
    case "SET_POSTS":
      return {
        ...state,
        posts: action.payload,
        postsLoaded: true,
      };

    case "ADD_POST":
      return {
        ...state,
        posts: [action.payload, ...state.posts],
        postsLoaded: true,
      };

    case "PATCH_POST": {
      const exists = state.posts.some((post: Post) => post.id === action.payload.id);

      if (exists) {
        return {
          ...state,
          posts: state.posts.map((post: Post) =>
            post.id === action.payload.id
              ? { ...post, title: action.payload.title }
              : post
          ),
          postsLoaded: true,
        };
      }

      return {
        ...state,
        posts: [
          {
            id: action.payload.id,
            title: action.payload.title,
            body: "Текст поста отсутствует в локальном списке. Заголовок был изменён через PATCH.",
            userId: 1,
          },
          ...state.posts,
        ],
        postsLoaded: true,
      };
    }

    case "DELETE_POST":
      return {
        ...state,
        posts: state.posts.filter((post: Post) => post.id !== action.payload),
        postsLoaded: true,
      };

    default:
      return state;
  }
}

type PostsContextType = {
  state: PostsState;
  dispatch: React.Dispatch<PostsAction>;
};

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export const PostsProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(postsReducer, initialState);

  return (
    <PostsContext.Provider value={{ state, dispatch }}>
      {children}
    </PostsContext.Provider>
  );
};

export const usePosts = () => {
  const context = useContext(PostsContext);

  if (!context) {
    throw new Error("usePosts must be used within PostsProvider");
  }

  return context;
};

export {};