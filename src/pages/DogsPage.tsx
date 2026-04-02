import React, { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import BreedsList from "../components/BreedsList";
import DogImages from "../components/DogImages";

const DOG_API = "https://dog.ceo/api";

const DogsPage: React.FC = () => {
  const [breed, setBreed] = useState("");
  const [breeds, setBreeds] = useState<string[]>([]);
  const [breedsState, setBreedsState] = useState("Нажмите «Загрузить породы».");
  const [dogsState, setDogsState] = useState("Введите породу и отправьте запрос.");
  const [images, setImages] = useState<string[]>([]);

  const loadBreeds = async () => {
    setBreedsState("Загрузка пород...");
    setBreeds([]);

    try {
      const response = await fetch(`${DOG_API}/breeds/list/all`);
      if (!response.ok) throw new Error();

      const data = await response.json();
      const list = Object.keys(data.message).slice(0, 24);

      if (!list.length) {
        setBreedsState("Породы не найдены.");
        return;
      }

      setBreedsState("");
      setBreeds(list);
    } catch {
      setBreedsState("Ошибка загрузки списка пород.");
    }
  };

  const loadDogImages = async (e: React.FormEvent) => {
    e.preventDefault();

    const normalizedBreed = breed.trim().toLowerCase();
    if (!normalizedBreed) {
      setDogsState("Введите породу.");
      setImages([]);
      return;
    }

    setDogsState("Загрузка изображений...");
    setImages([]);

    try {
      const response = await fetch(`${DOG_API}/breed/${normalizedBreed}/images/random/6`);
      if (!response.ok) throw new Error();

      const data = await response.json();

      if (!data.message || !data.message.length) {
        setDogsState("Изображения не найдены.");
        return;
      }

      setDogsState("");
      setImages(data.message);
    } catch {
      setDogsState("Ошибка загрузки изображений. Возможно, такой породы нет.");
    }
  };

  return (
    <section className="panel">
      <div className="section-head">
        <div>
          <h2>2. Dog API — породы и изображения</h2>
          <p>GET-запросы для списка пород и случайных фото</p>
        </div>
        <Button text="Загрузить породы" onClick={loadBreeds} />
      </div>

      <article className="card">
        <h3>Получить случайные изображения</h3>
        <form onSubmit={loadDogImages} className="inline-form">
          <div className="form-group">
            <label htmlFor="dog-breed">Порода</label>
            <Input
              name="dog-breed"
              value={breed}
              onChange={(e) => setBreed(e.target.value)}
              placeholder="Например: hound"
            />
          </div>
          <Button text="Показать фото" type="submit" className="button-primary" />
        </form>
      </article>

      <article className="card">
        <h3>Список пород</h3>
        <div className="state-box">{breedsState}</div>
        <BreedsList breeds={breeds} />
      </article>

      <article className="card">
        <h3>Фотографии собак</h3>
        <div className="state-box">{dogsState}</div>
        <DogImages images={images} />
      </article>
    </section>
  );
};

export default DogsPage;