import type { Metadata } from "next";
import Portrait from "@/components/Portrait";
import { team } from "@/lib/team";

export const metadata: Metadata = {
  title: "People",
  description: "The lawyers and principals of Banji Alabi & Co.",
};

export default function People() {
  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">People</p>
        <h1 className="h1">The people behind the advice.</h1>
      </div>
      <div className="wrap" style={{ paddingBottom: 110 }}>
        <ul className="people" style={{ marginTop: 0 }}>
          {team.map((m) => (
            <li key={m.slug}>
              <Portrait file={m.photo} name={m.name} />
              <h2>{m.name}</h2>
              <p className="role">{m.role}</p>
              <p className="bio">{m.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
