"use server";

import { createPost } from "@/src/lib/posts";

export async function shareClimb(formData: FormData) {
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

  await createPost({
    // Maya's seeded user ID, for local development.
    authorId: "10000000-0000-4000-8000-000000000001",
    caption: cleanCaption,
    climbName: cleanClimbName,
    grade: cleanGrade,
    climbingStyle: cleanClimbingStyle,
    location: cleanLocation,
  });
}
