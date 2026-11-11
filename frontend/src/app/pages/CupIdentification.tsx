import { useState } from "react";
import type { FormEvent } from "react";
import { Layout } from "../components/layout/Layout";
import "../styles/CupIdentification.css";

const cupNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function CupIdentification() {
  const [selectedCup, setSelectedCup] = useState<number | null>(null);
  const [drink, setDrink] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (selectedCup === null || !drink.trim() || !date) {
      setMessage("Valitse lasin numero ja täytä molemmat kentät.");
      return;
    }

    const formattedDate = date.split("-").reverse().join(".");

    setMessage(
      `Testi: lasi ${selectedCup}, juoma ${drink.trim()}, päivämäärä ${formattedDate}. Tietoja ei vielä tallenneta.`,
    );
  }

  return (
    <div className="cup-page">
      <Layout>
        <div className="cup-page__main">
          {/* Rakennamme sivun sisällön tänne */}
          <h1 className="cup-page__sr-only">Lasin tunnistus</h1>

          <form onSubmit={handleSubmit} onChange={() => setMessage("")}>
            <fieldset className="cup-page__selection">
              <legend className="cup-page__sr-only">
                Valitse lasin numero
              </legend>

              <div className="cup-page__selection-row">
                <span className="cup-page__label" aria-hidden="true">
                  Lasi
                </span>

                <div className="cup-page__numbers">
                  {cupNumbers.map((number) => (
                    <label className="cup-page__number" key={number}>
                      <input
                        type="radio"
                        name="cupNumber"
                        value={number}
                        checked={selectedCup === number}
                        onChange={() => setSelectedCup(number)}
                        required
                      />
                      <span>{number}</span>
                    </label>
                  ))}
                </div>
              </div>
            </fieldset>

            <div className="cup-page__fields">
              <div className="cup-page__field">
                <label htmlFor="cup-drink">Juoma lasissa:</label>

                <input
                  id="cup-drink"
                  name="drink"
                  type="text"
                  value={drink}
                  onChange={(event) => setDrink(event.target.value)}
                  maxLength={100}
                  required
                />
              </div>

              <div className="cup-page__field">
                <label htmlFor="cup-date">Päivämäärä:</label>

                <input
                  id="cup-date"
                  name="date"
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  required
                />
              </div>
            </div>

            <div className="cup-page__actions">
              <a className="cup-page__button" href="/">
                Takaisin
              </a>

              <button
                className="cup-page__button cup-page__button--submit"
                type="submit"
              >
                Lähetä
              </button>
            </div>

            <p className="cup-page__message" role="status">
              {message}
            </p>
          </form>
        </div>
      </Layout>
    </div>
  );
}
