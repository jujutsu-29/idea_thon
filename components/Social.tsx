import { FadeIn } from "./animated/fade-in";

export default function Social() {
    return (
        <section className="container mx-auto px-4 py-20">
        <FadeIn>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm text-muted-foreground mb-8">TRUSTED BY INNOVATIVE TEAMS AT</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-50">
              {["TechCorp", "InnovateLab", "StartupHub", "CreativeTeam"].map((company) => (
                <div key={company} className="text-2xl font-bold text-muted-foreground">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>
    );
    }