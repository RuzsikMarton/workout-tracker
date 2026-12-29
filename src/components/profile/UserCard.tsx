"use client";

import { User } from "better-auth";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";
import { Sheet, SheetTrigger } from "../ui/sheet";
import EditUser from "./EditUser";
import { CalendarDays, Dumbbell, Mail, Pencil, UserRound } from "lucide-react";

const UserCard = ({
  user,
  totalWorkouts,
}: {
  user: User;
  totalWorkouts: number;
}) => {
  const t = useTranslations("profile.userCard");
  return (
    <section className="h-full rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          {t("title")}
        </h2>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full active:scale-95 transition-transform duration-150"
            >
              <Pencil aria-hidden="true" />
              {t("editButton")}
            </Button>
          </SheetTrigger>
          <EditUser currentUser={{ name: user.name, email: user.email }} />
        </Sheet>
      </div>
      <div className="mt-6 flex items-center gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary dark:text-brand-accent">
          <UserRound className="size-7" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{t("nameLabel")}</p>
          <p className="break-words text-xl font-bold tracking-tight">
            {user.name}
          </p>
        </div>
      </div>
      <div className="mt-6 space-y-4 border-t border-border pt-5">
        <div className="flex items-start gap-3">
          <Mail
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{t("emailLabel")}</p>
            <p className="break-all text-sm font-medium">{user.email}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CalendarDays
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs text-muted-foreground">{t("joinedLabel")}</p>
            <p className="text-sm font-medium">
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between gap-4 rounded-xl bg-muted/60 px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Dumbbell className="size-4" aria-hidden="true" />
          {t("totalWorkoutsLabel")}
        </div>
        <span className="text-xl font-bold tabular-nums">{totalWorkouts}</span>
      </div>
    </section>
  );
};

export default UserCard;
