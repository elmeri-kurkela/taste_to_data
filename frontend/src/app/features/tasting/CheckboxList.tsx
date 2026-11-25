import { useEffect, useState } from "react";
import { CheckboxComponent } from "../../ui/Checkbox";
import { initialCheckboxValues, type CheckboxValues } from "./checkboxValues";

type CheckboxListProps = {
  onChange?: (values: CheckboxValues) => void;
  initialValues?: CheckboxValues;
};

const options: { key: keyof CheckboxValues; text: string }[] = [
  { key: "alcoholicFuselNotes", text: "Alkoholimainen, sikunamainen" },
  { key: "solventLike", text: "Liuotinmainen" },
  { key: "floral", text: "Kukkamainen" },
  { key: "currantLike", text: "Herukkamainen" },
  { key: "caramelly", text: "Karamellimainen" },
  { key: "grassy", text: "Ruohomainen" },
  { key: "tallowFattyAcid", text: "Talimainen, rasvahappo" },
  { key: "diacetyl", text: "Diasetyyli" },
  { key: "tartButyricAcid", text: "Härski, voihappo" },
  { key: "medicinalPhenolic", text: "Lääkemäinen, fenolimainen" },
  { key: "sewageLike", text: "Viemärimäinen (merkaptaani)" },
  { key: "hydrogenSulfide", text: "Rikkivety" },
  { key: "sulfurous", text: "Rikkimäinen, SO2" },
  { key: "cookedVegetables", text: "Keitetyt vihannekset, DMS" },
  { key: "oniony", text: "Sipulimainen" },
  { key: "grainyNotes", text: "Viljamainen" },
  { key: "wort", text: "Vierre" },
  { key: "burntToasted", text: "Palanut, paahtunut" },
  { key: "oxidized", text: "Hapettunut (paperi, leipä, hunaja, sherry)" },
  { key: "citrus", text: "Citrus" },
  { key: "acetaldehyde", text: "Asetaldehydi" },
  { key: "vanilla", text: "Vanilijainen" },
  { key: "roughRawBitter", text: "Karkea, raaka, kitkerä" },
  { key: "musty", text: "Tunkkainen" },
  { key: "astringency", text: "Astringoiva" },
  { key: "metallic", text: "Metallinen" },
  { key: "lightStruck", text: "Valon maku" },
  { key: "sour", text: "Hapan" },
  { key: "vinegary", text: "Etikkamainen" },
  { key: "cheesyIsovalericAcid", text: "Juustomainen, isovaleriaanahappo" },
];
export const CheckboxList = ({
  onChange,
  initialValues = initialCheckboxValues,
}: CheckboxListProps) => {
  const [isChecked, setIsChecked] = useState<CheckboxValues>(
    initialValues,
  );

  // Lift the complete checkbox object to TastingForm for API submission.
  useEffect(() => {
    onChange?.(isChecked);
  }, [isChecked, onChange]);

  return (
    <div className="checkbox-list">
      {options.map(({ key, text }) => (
        <div
          key={key}
          className={`checkbox-card ${isChecked[key] ? "checkbox-card--checked" : ""}`}
        >
          <CheckboxComponent
            text={text}
            isChecked={isChecked[key]}
            onChange={(checked) =>
              setIsChecked((prev) => ({ ...prev, [key]: checked }))
            }
          />
        </div>
      ))}
    </div>
  );
};
