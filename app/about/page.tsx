import type { Metadata } from "next";
import Portrait from "@/components/Portrait";
import { principles } from "@/lib/realestate";

export const metadata: Metadata = {
  title: "About us",
  description: "Banji Alabi & Co is a Lekki law firm with a particular strength in real estate and conveyancing.",
};

const timeline: [string, string, string][] = [
  ["Today", "Principal Partner, Banji Alabi & Co", "Head office in Lekki, Lagos."],
  ["1990 to 2014", "Chevron Nigeria Limited", "Twenty-four years of corporate discipline, oil sector commercial expertise and strategic training."],
  ["Institution building", "Chairman, Governing Council, Rufus Giwa Polytechnic, Owo", "The first alumnus appointed to the role, and the first reappointed for a second term."],
  ["Memberships", "Nigerian Bar Association, Chartered Institute of Taxation of Nigeria, Lagos Polo Club", "Executive training in law, oil and gas, taxation and leadership in the United States, the United Kingdom and Dubai."],
];

const education: [string, string][] = [
  ["Barrister at Law (B.L)", "Nigerian Law School, Lagos"],
  ["Bachelor of Laws (LL.B)", "Lagos State University"],
  ["Higher National Diploma, Accountancy", "Yaba College of Technology, Lagos"],
  ["Ordinary National Diploma, Accountancy", "Ondo State Polytechnic, Owo (now Rufus Giwa Polytechnic)"],
];

const competencies = [
  "True federalism and constitutional reform",
  "Oil and gas economy and cash-call management",
  "Taxation, revenue generation and fiscal federalism",
  "Real estate and infrastructure",
  "Institution building and corporate governance",
  "Peace building and leadership in crisis",
];

export default function About() {
  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">About us</p>
        <h1 className="h1">Property at the centre. Breadth around it.</h1>
        <p className="lead">Banji Alabi &amp; Co advises individuals, families and businesses from its head office in Lekki, Lagos.</p>
      </div>

      <div className="wrap sect split" style={{ paddingTop: 24 }}>
        <div className="reading muted">
          <p>
            Banji Alabi, Esq. is a Barrister and Solicitor of the Supreme Court of Nigeria and the principal partner of Banji Alabi &amp; Co. The firm has a special bias for real estate, revenue generation and tax consultancy, and oil and gas advisory, and it has developed estates as well as advising on them.
          </p>
          <p>
            The firm was established with other seasoned professionals, including his wife and co-principal, Mrs Omolola Banji-Alabi, a Chartered Banker and former staff of Union Homes and Oceanic Bank.
          </p>
          <p>His submission to the National Conference argued for true federalism and resource control.</p>
        </div>
        <div>
          <Portrait file="banji-alabi" name="Banji Alabi, Esq." />
          <p className="muted" style={{ marginTop: 10, fontSize: "0.9rem" }}>Banji Alabi, Esq., principal partner</p>
        </div>
      </div>

      <div className="alt">
        <div className="wrap sect">
          <p className="eyebrow">Career and standing</p>
          <h2 className="h2" style={{ marginTop: 14 }}>Experience that shapes the advice.</h2>
          <ul className="timeline">
            {timeline.map(([when, title, text]) => (
              <li key={title}>
                <span className="when">{when}</span>
                <div><b>{title}</b><span className="muted">{text}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap sect split even">
        <div>
          <h2 className="h2">Education.</h2>
          <ul className="list" style={{ marginTop: 36 }}>
            {education.map(([t, d]) => (
              <li key={t}><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="h2">Competencies.</h2>
          <ul className="chips" style={{ marginTop: 36 }}>
            {competencies.map((c) => (<li key={c}>{c}</li>))}
          </ul>
        </div>
      </div>

      <div className="rule">
        <div className="wrap sect">
          <p className="eyebrow">Our approach</p>
          <h2 className="h2" style={{ marginTop: 14 }}>Clear. Careful. Prompt.</h2>
          <ul className="cols">
            {principles.map(([t, d]) => (<li key={t}><h3>{t}</h3><p>{d}</p></li>))}
          </ul>
        </div>
      </div>
    </>
  );
}
