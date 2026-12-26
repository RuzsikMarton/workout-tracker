"use client";

import { useExercisePicker } from "@/lib/providers/ExercisePickerProvider";
import { ExercisePrisma } from "@/types";
import { useTranslations } from "next-intl";
import { CldImage } from "next-cloudinary";
import { cn } from "@/lib/utils";

const SheetExerciseCard = ({
  exercise,
  disabled,
}: {
  exercise: ExercisePrisma;
  disabled?: boolean;
}) => {
  const { toggleSelectExercise, isSelected } = useExercisePicker();
  const selected = isSelected(exercise.id);
  const t = useTranslations(exercise.name);

  return (
    <button
      onClick={() => toggleSelectExercise(exercise.id)}
      className={"w-full border-b last:border-0 cursor-pointer"}
      disabled={disabled}
    >
      <div
        className={cn(
          "flex-start p-4 gap-4 transition-colors",
          selected
            ? "bg-red-700/5 hover:bg-red-700/15 border-l-4 border-l-red-700 ml-1"
            : !selected && disabled
              ? "opacity-50"
              : "hover:bg-muted-foreground/10",
        )}
      >
        <div className="flex-center w-16 h-16 shrink-0 rounded-full overflow-hidden bg-border">
          {" "}
          <CldImage
            src={exercise.imgUrl || "/logo.webp"}
            alt={exercise.name}
            width={64}
            height={64}
            sizes="(max-width: 768px) 100vw, 64px"
            className="object-cover rounded-full"
          />
        </div>

        <p className="flex-1 min-w-0">{t("name")}</p>
      </div>
    </button>
  );
};

export default SheetExerciseCard;
