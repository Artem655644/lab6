import React, { useState } from "react";
import Button from "./Button";
import Input from "./Input";

type Props = {
  onPatch: (id: number, title: string) => void;
};

const PatchForm: React.FC<Props> = ({ onPatch }) => {
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPatch(Number(id), title);
    setId("");
    setTitle("");
  };

  return (
    <article className="card">
      <h3>Изменить пост</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>ID поста</label>
          <Input
            type="number"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="Например: 1"
          />
        </div>

        <div className="form-group">
          <label>Новый заголовок</label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Новый заголовок"
          />
        </div>

        <Button text="Отправить PATCH" type="submit" className="button-primary" />
      </form>
    </article>
  );
};

export default PatchForm;