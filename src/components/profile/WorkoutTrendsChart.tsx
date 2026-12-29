"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../ui/chart";
import { ChartWorkout } from "@/types";
import { BarChart3, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";

function formatWorkoutData(workouts: ChartWorkout[]) {
  const days: { [key: string]: { volume: number; duration: number } } = {};

  // aggregate workouts by day
  workouts.forEach((workout) => {
    const workoutDate = new Date(workout.createdAt);
    const dateKey = workoutDate.toISOString().split("T")[0]; // YYYY-MM-DD

    if (!days[dateKey]) {
      days[dateKey] = { volume: 0, duration: 0 };
    }

    days[dateKey].volume += workout.totalVolume || 0;
    days[dateKey].duration += workout.duration || 0;
  });

  //convert to array
  return Object.entries(days)
    .map(([dateKey, data]) => {
      const date = new Date(dateKey);
      return {
        date: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        fullDate: dateKey,
        volume: data.volume,
        duration: Math.round(data.duration / 60), // convert to minutes
      };
    })
    .sort((a, b) => a.fullDate.localeCompare(b.fullDate)); // sort by date
}

const WorkoutTrendsChart = ({ workouts }: { workouts: ChartWorkout[] }) => {
  const t = useTranslations("profile.workoutTrendsChart");
  const periodT = useTranslations("profile.last28Days");

  const chartConfig = {
    volume: {
      label: t("volume"),
      color: "var(--chart-3)",
    },
    duration: {
      label: t("duration"),
      color: "var(--brand-hover)",
    },
  } satisfies ChartConfig;
  const chartData = formatWorkoutData(workouts);

  return (
    <section className="h-full rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-brand-primary/10 p-2.5 text-brand-primary dark:text-brand-accent">
            <TrendingUp className="size-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              {t("title")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {periodT("title")}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span
              className="size-2 rounded-full bg-chart-3"
              aria-hidden="true"
            />
            {t("volume")}
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="size-2 rounded-full bg-brand-hover"
              aria-hidden="true"
            />
            {t("duration")}
          </span>
        </div>
      </div>
      {workouts.length === 0 ? (
        <div className="flex h-56 flex-col items-center justify-center text-center text-muted-foreground">
          <BarChart3 className="mb-3 size-8" aria-hidden="true" />
          <p className="font-semibold text-foreground">{t("noData")}</p>
          <p className="mt-1 text-sm">
            {t.rich("description", { br: () => <br /> })}
          </p>
        </div>
      ) : (
        <div className="mt-5">
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-56 w-full"
          >
            <AreaChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tick={{ fontSize: 12 }}
              />
              <YAxis
                yAxisId="left"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12 }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12 }}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={(_, payload) => {
                      if (payload && payload[0]) {
                        return payload[0].payload.date;
                      }
                      return "";
                    }}
                  />
                }
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="volume"
                stroke={chartConfig.volume.color}
                fill={chartConfig.volume.color}
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="duration"
                stroke={chartConfig.duration.color}
                fill={chartConfig.duration.color}
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        </div>
      )}
    </section>
  );
};

export default WorkoutTrendsChart;
