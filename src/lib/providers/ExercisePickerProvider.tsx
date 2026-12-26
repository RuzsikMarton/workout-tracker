"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import SheetExerciseCard from "@/components/workouts/shared/SheetExerciseCard";
import SheetExerciseFilter from "@/components/workouts/shared/SheetExerciseFilter";
import { ExercisePrisma } from "@/types";
import { useSearchParams } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useTransition,
} from "react";
import { createWorkoutExerciseAction } from "../actions/workouts";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { CircleAlertIcon } from "lucide-react";

type Ctx = {
  open: () => void;
  close: () => void;
  exercises: ExercisePrisma[];
  toggleSelectExercise: (id: string) => void;
  selectedExercises: Set<string>;
  isSelected: (id: string) => boolean;
  isFilterPending: boolean;
  startFilterTransition: (callback: () => void) => void;
};

const ExercisePickerContext = createContext<Ctx | null>(null);

export const useExercisePicker = () => {
  const ctx = useContext(ExercisePickerContext);
  if (!ctx) {
    throw new Error(
      "useExercisePicker must be used within an ExercisePickerProvider",
    );
  }
  return ctx;
};

export function ExercisePickerProvider({
  workoutId,
  exercises,
  existingCount,
  children,
}: {
  workoutId: string;
  exercises: ExercisePrisma[];
  existingCount: number;
  children: React.ReactNode;
}) {
  const t = useTranslations("workoutSheet");
  const errorT = useTranslations("errors.codes");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedExercises, setSelectedExercises] = useState<Set<string>>(
    new Set(),
  );
  const [pending, setPending] = useState(false);
  const [isFilterPending, startFilterTransition] = useTransition();

  const searchParams = useSearchParams();
  const equipment = searchParams.get("equipment") || "";
  const muscleGroup = searchParams.get("muscleGroup") || "";

  const toggleSelectExercise = useCallback(
    (id: string) => {
      setSelectedExercises((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          if (existingCount + next.size < 10) {
            next.add(id);
            return next;
          }
          return prev;
        }
        return next;
      });
    },
    [existingCount],
  );

  const isSelected = useCallback(
    (id: string) => {
      return selectedExercises.has(id);
    },
    [selectedExercises],
  );

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value: Ctx = useMemo(() => {
    return {
      open,
      close,
      exercises,
      toggleSelectExercise,
      selectedExercises,
      isSelected,
      isFilterPending,
      startFilterTransition,
    };
  }, [
    open,
    close,
    exercises,
    toggleSelectExercise,
    selectedExercises,
    isSelected,
    isFilterPending,
  ]);

  const filteredExercises = useMemo(() => {
    return exercises.filter((exercise) => {
      const matchesMuscle =
        !muscleGroup || exercise.muscleGroup.includes(muscleGroup);
      const matchesEquipment =
        !equipment || exercise.equipment.includes(equipment);
      return matchesMuscle && matchesEquipment;
    });
  }, [exercises, equipment, muscleGroup]);

  const handleAddSelected = async () => {
    try {
      setPending(true);
      const exerciseIds = Array.from(selectedExercises);
      const res = await createWorkoutExerciseAction(workoutId, exerciseIds);
      if (!res.ok) {
        if (res.code) {
          toast.error(errorT(res.code));
        } else {
          toast.error("Failed to add exercises. Please try again.");
        }
        return;
      }
      setSelectedExercises(new Set());
      close();
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <ExercisePickerContext.Provider value={value}>
      {children}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent
          className="bg-zinc-50 dark:bg-secondary max-h-screen overflow-y-scroll"
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <SheetHeader className="text-center">
            <SheetTitle className="text-xl text-muted-foreground dark:text-white uppercase underline underline-offset-4 decoration-red-700 font-stretch-50%">
              {t("title")}
            </SheetTitle>
            <SheetDescription>{t("subtitle")}</SheetDescription>
          </SheetHeader>
          <div>
            <SheetExerciseFilter />
            <div className="flex flex-col items-center mt-4">
              {isFilterPending ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                filteredExercises.map((exercise) => (
                  <SheetExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    disabled={
                      pending ||
                      (!isSelected(exercise.id) &&
                        existingCount + selectedExercises.size >= 10)
                    }
                  />
                ))
              )}
            </div>
          </div>
          {!!selectedExercises.size && (
            <div className="sticky bottom-10 left-0 right-0 px-4">
              {existingCount + selectedExercises.size >= 10 && (
                <div className="flex items-center px-2 py-1 mb-2 border border-amber-600 rounded-lg bg-amber-600/20 text-amber-500">
                  <CircleAlertIcon className="inline mr-1 size-4" />
                  <span className="text-sm">{t("max_10")}</span>
                </div>
              )}
              <Button
                className="w-full hover:bg-primary disabled:opacity-100 disabled:bg-foreground"
                size={"lg"}
                onClick={handleAddSelected}
                disabled={pending}
              >
                {pending ? t("adding") : t("addButton")}
                <span className="ml-2 inline-block rounded-full bg-badge-bg text-primary px-2 py-0.5 text-xs font-semibold">
                  {selectedExercises.size}
                </span>
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </ExercisePickerContext.Provider>
  );
}
