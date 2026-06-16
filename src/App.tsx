import { useState } from "react";
import CharacterCard from "./components/CharacterCard";
import "./App.css";

type CharacterInput = {
  name: string;
  job: string;
  personality: string;
};

type CharacterStatus = {
  name: string;
  job: string;
  personality: string;
  hp: number;
  attack: number;
  magic: number;
  speed: number;
};

function App() {
  const [characters, setCharacters] = useState<CharacterInput[]>([
    { name: "", job: "戦士", personality: "熱血" },
    { name: "", job: "黒魔道士", personality: "冷静" },
    { name: "", job: "白魔道士", personality: "やさしい" },
  ]);

  const [createdCharacters, setCreatedCharacters] = useState<CharacterStatus[]>([]);

  function handleChange(
    index: number,
    field: "name" | "job" | "personality",
    value: string
  ) {
    const newCharacters = [...characters];

    newCharacters[index] = {
      ...newCharacters[index],
      [field]: value,
    };

    setCharacters(newCharacters);
  }

  function getJobStatus(job: string) {
    if (job === "戦士") {
      return { hp: 120, attack: 85, magic: 10, speed: 40 };
    }

    if (job === "黒魔道士") {
      return { hp: 70, attack: 25, magic: 100, speed: 45 };
    }

    if (job === "白魔道士") {
      return { hp: 80, attack: 30, magic: 90, speed: 50 };
    }

    if (job === "シーフ") {
      return { hp: 85, attack: 55, magic: 25, speed: 100 };
    }

    if (job === "竜騎士") {
      return { hp: 105, attack: 75, magic: 20, speed: 70 };
    }

    return { hp: 90, attack: 50, magic: 50, speed: 50 };
  }

  function getPersonalityBonus(personality: string) {
    if (personality === "熱血") {
      return { hp: 20, attack: 15, magic: -5, speed: 0 };
    }

    if (personality === "冷静") {
      return { hp: 0, attack: 0, magic: 15, speed: 5 };
    }

    if (personality === "やさしい") {
      return { hp: 10, attack: -5, magic: 20, speed: 0 };
    }

    if (personality === "せっかち") {
      return { hp: -5, attack: 5, magic: 0, speed: 20 };
    }

    if (personality === "怠け者") {
      return { hp: 30, attack: -10, magic: -10, speed: -15 };
    }

    return { hp: 0, attack: 0, magic: 0, speed: 0 };
  }

  function getRandomBonus() {
    return Math.floor(Math.random() * 21) - 10;
  }

  function createStatus(character: CharacterInput): CharacterStatus {
    const jobStatus = getJobStatus(character.job);
    const personalityBonus = getPersonalityBonus(character.personality);

    return {
      name: character.name,
      job: character.job,
      personality: character.personality,
      hp: Math.max(0, jobStatus.hp + personalityBonus.hp + getRandomBonus()),
      attack: Math.max(
        0,
        jobStatus.attack + personalityBonus.attack + getRandomBonus()
      ),
      magic: Math.max(
        0,
        jobStatus.magic + personalityBonus.magic + getRandomBonus()
      ),
      speed: Math.max(
        0,
        jobStatus.speed + personalityBonus.speed + getRandomBonus()
      ),
    };
  }

  function handleCreate() {
    const newCreatedCharacters = characters.map((character, index) => {
      if (character.name === "") {
        return createStatus({
          ...character,
          name: `${index + 1}人目の名無し`,
        });
      }

      return createStatus(character);
    });

    setCreatedCharacters(newCreatedCharacters);
  }

  return (
    <main className="app">
      <h1>伝説のパーティ作成</h1>
      <p className="lead">
        3人の名前・職業・性格を決めて、冒険に出る前のステータスを作成します。
      </p>

      <div className="form-area">
        {characters.map((character, index) => (
          <div className="form-card" key={index}>
            <h2>{index + 1}人目</h2>

            <div className="form-group">
              <label htmlFor={`name-${index}`}>名前</label>
              <input
                id={`name-${index}`}
                type="text"
                value={character.name}
                onChange={(event) => {
                  handleChange(index, "name", event.target.value);
                }}
              />
            </div>

            <div className="form-group">
              <label htmlFor={`job-${index}`}>職業</label>
              <select
                id={`job-${index}`}
                value={character.job}
                onChange={(event) => {
                  handleChange(index, "job", event.target.value);
                }}
              >
                <option value="戦士">戦士</option>
                <option value="黒魔道士">黒魔道士</option>
                <option value="白魔道士">白魔道士</option>
                <option value="シーフ">シーフ</option>
                <option value="竜騎士">竜騎士</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor={`personality-${index}`}>性格</label>
              <select
                id={`personality-${index}`}
                value={character.personality}
                onChange={(event) => {
                  handleChange(index, "personality", event.target.value);
                }}
              >
                <option value="熱血">熱血</option>
                <option value="冷静">冷静</option>
                <option value="やさしい">やさしい</option>
                <option value="せっかち">せっかち</option>
                <option value="怠け者">怠け者</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      <button className="create-button" onClick={handleCreate}>
        パーティを作成する
      </button>

      {createdCharacters.length > 0 && (
        <section className="result-area">
          <h2>作成されたパーティ</h2>

          <div className="character-list">
            {createdCharacters.map((character) => (
              <CharacterCard character={character} key={character.name} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default App;