"use client";

import { Exercise, ExerciseSet } from "@prisma/client";
import { useTranslations } from "next-intl";
import { CldImage } from "next-cloudinary";
import { Link } from "@/i18n/navigation";

const WorkoutDetailsCard = ({
  exercise,
  sets,
}: {
  exercise: Exercise;
  sets: ExerciseSet[];
}) => {
  const tExercise = useTranslations(exercise.name);
  const t = useTranslations("workoutDetailsCard");
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full p-4 border-b ">
      <div className="flex items-center gap-3">
        <Link
          href={`/exercises/${exercise.name}`}
          className="w-12 h-12 md:w-16 md:h-16 shrink-0 p-2 relative rounded-full bg-muted-foreground/50 overflow-hidden cursor-pointer"
        >
          <CldImage
            src={exercise.imgUrl || "/logo.webp"}
            alt={tExercise("name")}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 16rem"
          />
        </Link>
        <Link
          href={`/exercises/${exercise.name}`}
          className="text-xl text-primary/80 font-semibold cursor-pointer"
        >
          {tExercise("name")}
        </Link>
      </div>
      <div>
        <div className="grid grid-cols-3">
          <span className="uppercase text-muted-foreground">{t("set")}</span>
          <span className="uppercase text-muted-foreground">{t("reps")}</span>
          <span className="uppercase text-muted-foreground">{t("weight")}</span>
        </div>
        {sets.map((set) => (
          <div key={set.id} className="grid grid-cols-3 py-2">
            <span>{set.setNumber}</span>
            <span>{set.reps}</span>
            <span>{set.weight}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkoutDetailsCard;
