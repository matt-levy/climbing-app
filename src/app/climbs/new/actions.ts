"use server";

import { createPost } from "@/src/lib/posts";
import { getCurrentUser } from "@/src/lib/current-user";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function shareClimb(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in?next=%2Fclimbs%2Fnew");
  const caption = formData.get("caption");
  const climbName = formData.get("climbName");
  const grade = formData.get("grade");
  const climbingStyle = formData.get("climbingStyle");
  const location = formData.get("location");

  if (typeof caption !== "string" || caption.trim() === "") {
    throw new Error("Please write something about your climb.");
  }
  if (climbName && typeof climbName !== "string") {
    throw new Error("Climb name must be a string.");
  }
  if (grade && typeof grade !== "string") {
    throw new Error("Grade must be a string.");
  }
  if (climbingStyle && typeof climbingStyle !== "string") {
    throw new Error("Climbing style must be a string.");
  }
  if (location && typeof location !== "string") {
    throw new Error("Location must be a string.");
  }

  const cleanCaption = caption.trim();
  const cleanClimbName = climbName ? climbName.trim() : null;
  const cleanGrade = grade ? grade.trim() : null;
  const cleanClimbingStyle = climbingStyle ? climbingStyle.trim() : null;
  const cleanLocation = location ? location.trim() : null;

  if ((cleanClimbName?.length ?? 0) > 120 || (cleanGrade?.length ?? 0) > 20 ||
      (cleanClimbingStyle?.length ?? 0) > 30 || (cleanLocation?.length ?? 0) > 160) {
    throw new Error("One of the climb details is too long.");
  }
  if (cleanClimbingStyle && !["Bouldering", "Sport", "Trad", "Top rope", "Other"].includes(cleanClimbingStyle)) {
    throw new Error("Please choose a valid climbing style.");
  }

  await createPost({
    authorId: user.id,
    caption: cleanCaption,
    climbName: cleanClimbName,
    grade: cleanGrade,
    climbingStyle: cleanClimbingStyle,
    location: cleanLocation,
  });
  revalidatePath("/");
  redirect("/");
}
