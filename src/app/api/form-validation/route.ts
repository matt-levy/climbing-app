import { validateAuthField } from "../../../lib/auth-form-validation";

// Validate form requirements only; never disclose whether an account exists.
export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || !("field" in body) || !("value" in body) ||
        (body.field !== "name" && body.field !== "email") || typeof body.value !== "string" || body.value.length > 1000) {
      return Response.json({ error: "Invalid validation request." }, { status: 400 });
    }
    return Response.json({ error: validateAuthField(body.field, body.value) });
  } catch {
    return Response.json({ error: "Invalid validation request." }, { status: 400 });
  }
}
