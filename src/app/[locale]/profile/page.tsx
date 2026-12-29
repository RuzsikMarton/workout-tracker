import Last28Days from "@/components/profile/Last28Days";
import UserCard from "@/components/profile/UserCard";
import WorkoutChart from "@/components/profile/WorkoutChart";
import WorkoutTrendsChart from "@/components/profile/WorkoutTrendsChart";
import { requireSessionOrRedirect } from "@/lib/auth-helpers";
import { getUserProfile } from "@/lib/data/get-profile";
import { getTranslations } from "next-intl/server";

const ProfilePage = async () => {
  const session = await requireSessionOrRedirect();
  const [data, t] = await Promise.all([
    getUserProfile(session.user.id),
    getTranslations("profile.page"),
  ]);

  return (
    <main className="page-main app-layout">
      <div className="page-container py-8 md:py-12">
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary dark:text-brand-accent">
            {t("eyebrow")}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            {t("description")}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          <div className="min-w-0 lg:col-span-5">
            <UserCard user={session.user} totalWorkouts={data.totalWorkouts} />
          </div>
          <div className="min-w-0 lg:col-span-7">
            <Last28Days
              data={data.last28}
              workoutCount={data.last28WorkoutCount}
            />
          </div>
          <div className="min-w-0 lg:col-span-5">
            <WorkoutChart workouts={data.last28} />
          </div>
          <div className="min-w-0 lg:col-span-7">
            <WorkoutTrendsChart workouts={data.last28} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProfilePage;
