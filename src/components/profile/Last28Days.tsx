"use client";

import { Last28DaysWorkoutDataType } from "@/types/workouts";
import { useTranslations } from "next-intl";
import { Activity, Clock3, Dumbbell, Layers3 } from "lucide-react";

const Last28Days = ({
  data,
  workoutCount,
}: {
  data: Last28DaysWorkoutDataType[];
  workoutCount: number;
}) => {
  const t = useTranslations("profile.last28Days");

  const stats = [
    { label: t("workoutLabel"), value: workoutCount, icon: Activity },
    {
      label: t("volumeLabel"),
      value: data.reduce((sum, workout) => sum + workout.totalVolume, 0),
      unit: "kg",
      icon: Dumbbell,
    },
    {
      label: t("durationLabel"),
      value: Math.round(
        data.reduce((sum, workout) => sum + (workout.duration ?? 0), 0) / 60,
      ),
      unit: "min",
      icon: Clock3,
    },
    {
      label: t("exercisesLabel"),
      value: data.reduce(
        (sum, workout) => sum + workout._count.workoutExercises,
        0,
      ),
      icon: Layers3,
    },
  ];

  return (
    <section className="h-full rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold tracking-tight">{t("title")}</h2>
      {!data.length && (
        <p className="mt-2 text-sm text-muted-foreground">{t("noData")}</p>
      )}
      <div className="mt-5 grid grid-cols-2 gap-3">
        {stats.map(({ label, value, unit, icon: Icon }) => (
          <div key={label} className="min-w-0 rounded-xl bg-muted/60 p-4">
            <Icon
              className="mb-3 size-4 text-brand-primary dark:text-brand-accent"
              aria-hidden="true"
            />
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 break-words text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
              {value}{" "}
              {unit && (
                <span className="text-sm font-medium text-muted-foreground">
                  {unit}
                </span>
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Last28Days;
