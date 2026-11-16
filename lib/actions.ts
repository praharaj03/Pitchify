"use server";

import { auth } from "@/auth";
import slugify from "slugify";
import { writeClient } from "@/sanity/lib/write-client";
import { formSchema } from "./validation";
import type { PitchActionState } from "./startup-types";
import { revalidatePath } from "next/cache";

export const createPitch = async (
  _state: PitchActionState,
  form: FormData,
  pitch: string,
): Promise<PitchActionState> => {
  const session = await auth();

  if (!session?.id)
    return {
      error: "Please sign in before submitting a pitch.",
      status: "ERROR",
    };

  const validation = formSchema.safeParse({
    title: form.get("title"), description: form.get("description"),
    category: form.get("category"), link: form.get("link"), pitch,
  });
  if (!validation.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of validation.error.issues) {
      const key = String(issue.path[0]);
      (fieldErrors[key] ??= []).push(issue.message);
    }
    return { error: "Please check the highlighted fields.", status: "ERROR", fieldErrors };
  }
  const { title, description, category, link, pitch: content } = validation.data;

  const slug = slugify(title, { lower: true, strict: true }) || "startup";

  try {
    const startup = {
      title,
      description,
      category,
      image: link,
      slug: {
        _type: "slug",
        current: slug,
      },
      author: {
        _type: "reference",
        _ref: session?.id,
      },
      pitch: content,
      views: 0,
    };

    const result = await writeClient.create({ _type: "startup", ...startup });

    revalidatePath("/");
    revalidatePath(`/user/${session.id}`);
    return {
      _id: result._id,
      error: "",
      status: "SUCCESS",
    };
  } catch {
    console.error("Pitch creation failed. Check the Sanity write token and dataset permissions.");

    return {
      error: "We couldn't save your pitch. Please try again.",
      status: "ERROR",
    };
  }
};
