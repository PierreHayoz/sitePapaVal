import { Fragment } from "react";
import ListeIllustree from "@/components/ui/ListeIllustree";
import Losange from "@/components/ui/Losange";
import Section from "@/components/ui/Section";

export default function Listes({ section }) {
  return (
    <Section section={section}>
      <div className="mx-auto max-w-4xl">
        {section.groupes.map((groupe, i) => (
          <Fragment key={groupe.id}>
            {i > 0 && <Losange />}
            <ListeIllustree {...groupe} inverse={i % 2 === 1} />
          </Fragment>
        ))}
      </div>
    </Section>
  );
}
