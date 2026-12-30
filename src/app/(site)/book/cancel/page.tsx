import Link from "next/link";
import { z } from "zod";
import { CancelCall } from "@/components/site/CancelCall";
import { pageMeta } from "@/lib/seo";
import { getBooking } from "@/lib/store";

export const metadata = pageMeta("Cancel a Call | Rebuilth", "Cancel a call you booked with Rebuilth.", "/book/cancel", false);
export const dynamic = "force-dynamic";

export default async function Cancel({ searchParams }: { searchParams: Promise<{ id?: string | string[] }> }) {
  const id = z.uuid().safeParse((await searchParams).id);
  let booking: Awaited<ReturnType<typeof getBooking>> | null = null;
  let down = false;
  if (id.success) { try { booking = await getBooking(id.data); } catch { down = true; } }
  const upcoming = booking?.status === "confirmed" && new Date(booking.starts_at) > new Date();
  return (
    <section className="phero"><div className="wrap grid12">
      <h1 className="t1 t1-page">Cancel your call</h1>
      <div className="c7">
        {id.success && booking && upcoming ? <CancelCall id={id.data} when={booking.starts_at} /> : (
          <div className="stack">
            <p className="lead">{down ? "We can't look up your call right now. Try this link again in a few minutes." : booking?.status === "cancelled" ? "This call is already cancelled." : "There's no upcoming call behind this link. Open it again from your email or calendar."}</p>
            <div className="row"><Link href="/book" className="btn">Pick a new time</Link></div>
          </div>
        )}
      </div>
    </div></section>
  );
}
