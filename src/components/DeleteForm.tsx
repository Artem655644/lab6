import React, { useState } from "react";
import Button from "./Button";
import Input from "./Input";

type Props = {
  onDelete: (id: number) => void;
};

const DeleteForm: React.FC<Props> = ({ onDelete }) => {
  const [id, setId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onDelete(Number(id));
    setId("");
  };

  return (
    <article className="card">
      <h3>Удалить пост</h3>
      <form onSubmit={handleSubmit} className="inline-form">
        <div className="form-group">
          <label>ID поста</label>
          <Input
            type="number"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="Например: 1"
          />
        </div>
        <Button text="Отправить DELETE" type="submit" className="button-danger" />
      </form>
    </article>
  );
};

export default DeleteForm;