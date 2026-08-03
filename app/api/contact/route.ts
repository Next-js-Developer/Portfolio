import { NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as ContactPayload | null;

  if (!body?.name?.trim() || !body?.email?.trim() || !body?.message?.trim()) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(body.email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  // TODO: wire up real delivery before deploying, e.g.:
  //   - Resend (https://resend.com) with an API route call, or
  //   - Formspree/Getform as a drop-in form backend, or
  //   - Nodemailer via an SMTP provider.
  // For now this just validates and logs server-side so the form is fully
  // wired end-to-end and ready for a provider to be dropped in.
  console.info("[contact] message received", { name: body.name, email: body.email });

  return NextResponse.json({ ok: true });
}
