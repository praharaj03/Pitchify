import StartupCard from "@/components/StartupCard";
import { getAuthorStartups } from "@/lib/startups";

export default async function UserStartups({ id }: { id: string }) {
  const startups = await getAuthorStartups(id);
  return startups.length ? startups.map((startup) => <StartupCard key={startup._id} post={startup} />) : <li className="no-result rounded-xl border border-dashed border-black/20 p-8">No pitches yet. A new idea is on its way.</li>;
}
