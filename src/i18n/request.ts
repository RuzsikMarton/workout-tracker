import * as rootParams from "next/root-params";
import { routing } from "./routing";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";

export default getRequestConfig(async ({ locale }) => {
  const requestedLocale = locale ?? (await rootParams.locale());
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  let messages;
  try {
    // Load all message files for the locale
    const common = (await import(`../../messages/${locale}/common.json`))
      .default;

    // Fetch translations from remote source with proper cache control
    const resExercises = await fetch(
      `${process.env.I18N_URL}${locale}/exercises.json`,
      {
        next: { revalidate: 600 },
        cache: "force-cache",
      },
    );

    const remoteExercises = resExercises.ok ? await resExercises.json() : {};

    // Merge all message files
    messages = {
      ...common,
      ...remoteExercises,
    };
  } catch {
    // Fallback to default locale
    const common = (
      await import(`../../messages/${routing.defaultLocale}/common.json`)
    ).default;
    const exercises = (
      await import(`../../messages/${routing.defaultLocale}/exercises.json`)
    ).default;

    messages = {
      ...common,
      ...exercises,
    };
  }

  return {
    locale: requestedLocale,
    messages,
  };
});
