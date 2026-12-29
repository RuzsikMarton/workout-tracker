"use client";

import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../ui/chart";
import { ChartWorkout } from "@/types/workouts";
import { useTranslations } from "next-intl";
import { ChartColumnIncreasing } from "lucide-react";

function getLast28Chart(workouts: ChartWorkout[], t: (key: string) => string) {
  const now = new Date();

  const buckets = [
    { label: t("week1"), count: 0 },
    { label: t("week2"), count: 0 },
    { label: t("week3"), count: 0 },
    { label: t("week4"), count: 0 },
  ];

  for (const workout of workouts) {
    const diffMs = now.getTime() - new Date(workout.createdAt).getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays >= 0 && diffDays < 28) {
      const bucketIndex = Math.floor(diffDays / 7);
      buckets[bucketIndex].count += 1;
    }
  }

  return buckets;
}

const WorkoutChart = ({ workouts }: { workouts: ChartWorkout[] }) => {
  const t = useTranslations("profile.workoutChart");
  const periodT = useTranslations("profile.last28Days");
  const chartData = getLast28Chart(workouts, t);

  const chartConfig = {
    count: {
      label: t("countLabel"),
      color: "var(--brand-hover)",
    },
  } satisfies ChartConfig;

  return (
    <section className="h-full rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-6">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-brand-primary/10 p-2.5 text-brand-primary dark:text-brand-accent">
          <ChartColumnIncreasing className="size-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{t("title")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {periodT("title")}
          </p>
        </div>
      </div>
      <div className="mt-5">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-56 w-full"
        >
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 20,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tick={{ fontSize: 12 }}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar
              dataKey={"count"}
              fill={chartConfig.count.color}
              radius={8}
              maxBarSize={48}
            >
              <LabelList
                position={"top"}
                offset={8}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </div>
    </section>
  );
};

export default WorkoutChart;
