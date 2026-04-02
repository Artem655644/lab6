import React, { useState } from "react";
import Button from "./Button";
import Input from "./Input";

type Props = {
  onAdd: (title: string, body: string) => void;
};

const PostForm: React.FC<Props> = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(title, body);
    setTitle("");
    setBody("");
  };

  return (
    <article className="card">
      <h3>Создать пост</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Заголовок</label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Введите заголовок"
          />
        </div>

        <div className="form-group">
          <label>Текст поста</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Введите текст"
          />
        </div>

        <Button text="Отправить POST" type="submit" className="button-primary" />
      </form>
    </article>
  );
};

export default PostForm;