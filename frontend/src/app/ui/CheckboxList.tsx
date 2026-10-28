import { useState } from "react";
import { CheckboxComponent } from "../ui/Checkbox";

export const CheckboxList = () => {
  const [isChecked, setIsChecked] = useState({
    alcoholic: false,
    solventLike: false,
    floral: false,
    currantLike: false,
    caramelly: false,
    grassy: false,
    tallowFattyAcid: false,
    diacetyl: false,
    tartButyricAcid: false,
    medicinalPhenolic: false,
    sewageLike: false,
    hydrogenSulfide: false,
    sulfurous: false,
    cookedVeg: false,
    oniony: false,
    grainyNotes: false,
    wort: false,
    burntToasted: false,
    oxidized: false,
    citrus: false,
    acetaldehyde: false,
    vanilla: false,
    roughRawBitter: false,
    musty: false,
    astringency: false,
    metallic: false,
    lightStruck: false,
    sour: false,
    vinegary: false,
    cheesyIsovalericAcid: false,
  });

  return (
    <div>
      <CheckboxComponent
        text="Alcoholic, fusel notes"
        isChecked={isChecked.alcoholic}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, alcoholic: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Solvent-like"
        isChecked={isChecked.solventLike}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, solventLike: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Floral"
        isChecked={isChecked.floral}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, floral: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Currant-like"
        isChecked={isChecked.currantLike}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, currantLike: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Caramelly"
        isChecked={isChecked.caramelly}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, caramelly: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Grassy"
        isChecked={isChecked.grassy}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, grassy: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Tallow, fatty acid"
        isChecked={isChecked.tallowFattyAcid}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, tallowFattyAcid: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Diacetyl"
        isChecked={isChecked.diacetyl}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, diacetyl: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Tart, butyric acid"
        isChecked={isChecked.tartButyricAcid}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, tartButyricAcid: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Medicinal, phenolic"
        isChecked={isChecked.medicinalPhenolic}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, medicinalPhenolic: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Sewage-like (mercaptan)"
        isChecked={isChecked.sewageLike}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, sewageLike: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Hydrogen sulfide"
        isChecked={isChecked.hydrogenSulfide}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, hydrogenSulfide: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Sulfurous, SO2"
        isChecked={isChecked.sulfurous}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, sulfurous: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Cooked vegetables, DMS"
        isChecked={isChecked.cookedVeg}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, cookedVeg: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Oniony"
        isChecked={isChecked.oniony}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, oniony: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Grainy notes"
        isChecked={isChecked.grainyNotes}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, grainyNotes: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Wort"
        isChecked={isChecked.wort}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, wort: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Burnt, toasted"
        isChecked={isChecked.burntToasted}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, burntToasted: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Oxidized (paper, bread, honey, sherry)"
        isChecked={isChecked.oxidized}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, oxidized: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Citrus"
        isChecked={isChecked.citrus}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, citrus: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Acetaldehyde"
        isChecked={isChecked.acetaldehyde}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, acetaldehyde: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Vanilla"
        isChecked={isChecked.vanilla}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, vanilla: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Rough, raw, bitter"
        isChecked={isChecked.roughRawBitter}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, roughRawBitter: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Musty"
        isChecked={isChecked.musty}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, musty: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Astringency"
        isChecked={isChecked.astringency}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, astringency: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Metallic"
        isChecked={isChecked.metallic}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, metallic: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Light-struck"
        isChecked={isChecked.lightStruck}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, lightStruck: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Sour"
        isChecked={isChecked.sour}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, sour: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Vinegary"
        isChecked={isChecked.vinegary}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, vinegary: checked }))
        }
      ></CheckboxComponent>
      <CheckboxComponent
        text="Cheesy, isovaleric acid"
        isChecked={isChecked.cheesyIsovalericAcid}
        onChange={(checked) =>
          setIsChecked((prev) => ({ ...prev, cheesyIsovalericAcid: checked }))
        }
      ></CheckboxComponent>
    </div>
  );
};
