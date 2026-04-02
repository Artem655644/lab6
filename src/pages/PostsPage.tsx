import React, { useEffect, useState } from "react";
import { usePosts } from "../store/postsStore";
import { Post } from "../types";
import Button from "../components/Button";
import PostForm from "../components/PostForm";
import PatchForm from "../components/PatchForm";
import DeleteForm from "../components/DeleteForm";
import PostsList from "../components/PostsList";

const POSTS_API = "https://jsonplaceholder.typicode.com/posts";

const PostsPage: React.FC = () => {
  const { state, dispatch } = usePosts();
  const [postsStateText, setPostsStateText] = useState("Нажмите «Загрузить посты».");
  const [crudResult, setCrudResult] = useState("Пока запросы не выполнялись.");
  const [crudResultClass, setCrudResultClass] = useState("result-box");

  const showCrudResult = (text: string, isError = false) => {
    setCrudResult(text);
    setCrudResultClass(isError ? "result-box error" : "result-box success");
  };

  const loadPosts = async () => {
    setPostsStateText("Загрузка постов...");

    try {
      const response = await fetch(`${POSTS_API}?_limit=6`);
      if (!response.ok) throw new Error();

      const posts: Post[] = await response.json();
      dispatch({ type: "SET_POSTS", payload: posts });
      setPostsStateText(`Отображается постов: ${posts.length}`);
    } catch {
      setPostsStateText("Ошибка загрузки постов.");
    }
  };

  useEffect(() => {
    if (!state.posts.length && !state.postsLoaded) return;

    if (!state.posts.length) {
      setPostsStateText("Список постов пуст.");
      return;
    }

    setPostsStateText(`Отображается постов: ${state.posts.length}`);
  }, [state.posts, state.postsLoaded]);

  const handleAdd = async (title: string, body: string) => {
    if (!title.trim() || !body.trim()) {
      showCrudResult("Заполните заголовок и текст поста.", true);
      return;
    }

    showCrudResult("Отправка POST-запроса...");

    try {
      const response = await fetch(POSTS_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
        },
        body: JSON.stringify({
          title,
          body,
          userId: 1,
        }),
      });

      if (!response.ok) throw new Error();

      const result = await response.json();

      const newPost: Post = {
        id: Number(result.id) || Date.now(),
        title,
        body,
        userId: 1,
      };

      dispatch({ type: "ADD_POST", payload: newPost });
      showCrudResult(`POST выполнен успешно. Создан пост с id: ${newPost.id}`);
    } catch {
      showCrudResult("Ошибка при POST-запросе.", true);
    }
  };

  const handlePatch = async (id: number, title: string) => {
    if (!id || !title.trim()) {
      showCrudResult("Укажите ID поста и новый заголовок.", true);
      return;
    }

    showCrudResult("Отправка PATCH-запроса...");

    try {
      const response = await fetch(`${POSTS_API}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
        },
        body: JSON.stringify({ title }),
      });

      if (!response.ok) throw new Error();

      await response.json();

      const exists = state.posts.some((post: Post) => post.id === id);

      dispatch({
        type: "PATCH_POST",
        payload: { id, title },
      });

      if (exists) {
        showCrudResult(`PATCH выполнен успешно. Пост ${id} обновлён.`);
      } else {
        showCrudResult(
          `PATCH выполнен успешно. Пост ${id} не был загружен ранее, поэтому добавлен в список локально.`
        );
      }
    } catch {
      showCrudResult("Ошибка при PATCH-запросе.", true);
    }
  };

  const handleDelete = async (id: number) => {
    if (!id) {
      showCrudResult("Укажите ID поста для удаления.", true);
      return;
    }

    showCrudResult("Отправка DELETE-запроса...");

    try {
      const response = await fetch(`${POSTS_API}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error();

      const existedBefore = state.posts.some((post: Post) => post.id === id);

      dispatch({
        type: "DELETE_POST",
        payload: id,
      });

      if (existedBefore) {
        showCrudResult(`DELETE выполнен успешно. Пост с id ${id} удалён из списка.`);
      } else {
        showCrudResult(
          `DELETE выполнен успешно. Пост с id ${id} не был найден среди загруженных карточек, но запрос отправлен.`
        );
      }
    } catch {
      showCrudResult("Ошибка при DELETE-запросе.", true);
    }
  };

  return (
    <section className="panel">
      <div className="section-head">
        <div>
          <h2>1. JSONPlaceholder — посты</h2>
          <p>GET, POST, PATCH, DELETE</p>
        </div>
        <Button text="Загрузить посты" onClick={loadPosts} />
      </div>

      <div className="two-column">
        <PostForm onAdd={handleAdd} />
        <PatchForm onPatch={handlePatch} />
      </div>

      <DeleteForm onDelete={handleDelete} />

      <article className="card">
        <h3>Результат HTTP-запросов</h3>
        <div className={crudResultClass}>{crudResult}</div>
      </article>

      <article className="card">
        <h3>Список постов</h3>
        <div className="state-box">{postsStateText}</div>
        <PostsList />
      </article>
    </section>
  );
};

export default PostsPage;