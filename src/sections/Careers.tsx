import { motion } from "framer-motion";
import { Briefcase, FileCheck, Send, Upload, X } from "lucide-react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Engraving } from "../components/Engraving";
import { FormStage } from "../components/FormStage";
import { SendError, SentLine } from "../components/SealedEnvelope";
import { Glow, Reveal, SectionHeading, Stagger, staggerItem } from "../components/motion";
import { MAX_FILE_BYTES, isEmail } from "../lib/submit";
import { useSubmission } from "../lib/useSubmission";

const field =
  "w-full rounded-xl bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/45 ring-1 ring-white/15 outline-none transition-all duration-300 hover:ring-white/30 focus:bg-white/10 focus:ring-2 focus:ring-[#b69a72]";

const EMPTY = { name: "", email: "", interest: "", trap: "" };

export function Careers() {
  const [values, setValues] = useState(EMPTY);
  const [resume, setResume] = useState<File | null>(null);
  const picker = useRef<HTMLInputElement>(null);
  const { phase, error, mailto, submit, reject, reset } = useSubmission(2400);

  const update = (key: keyof typeof EMPTY) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  const pickResume = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    event.target.value = "";
    if (file && file.size > MAX_FILE_BYTES) {
      reject("That file is over 10 MB. Please choose a smaller resume.");
      return;
    }
    setResume(file);
    reset();
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!values.name.trim() || !isEmail(values.email)) {
      reject("Please enter your full name and a valid email address.");
      return;
    }
    submit({
      subject: `KGV career application — ${values.name.trim()}`,
      fields: {
        form: "Careers — Register Your Interest",
        name: values.name.trim(),
        email: values.email.trim(),
        "area of interest": values.interest || "Not specified",
        resume: resume ? `Attached: ${resume.name}` : "Not provided",
      },
      file: resume,
      trap: values.trap,
    });
  };

  return (
    <section id="careers" className="relative overflow-clip bg-[#ede2d1] py-24 sm:py-32">
      <Glow className="right-1/4 top-0 h-[26rem] w-[26rem]" tint="bg-[#f5efe4]" />
      <Engraving pattern="rosette" x={0.08} y={0.7} size={0.72} seed={1.2} opacity={0.8} />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="CAREERS" title={["Build Your Future", "With Us."]} />
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-xl leading-relaxed text-[#302a23]/85">
                Explore opportunities to contribute, learn and grow across the businesses within the KGV ecosystem.
              </p>
            </Reveal>
            <Reveal delay={0.22} from="left">
              <div className="mt-8 rounded-[24px] bg-[#f5efe4] p-7 ring-1 ring-[#171512]/10">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#171512] text-[#f5efe4]">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-sm font-extrabold tracking-[0.14em] text-[#171512]">
                    CURRENT OPENINGS
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#302a23]/80">
                  There are no published vacancies at this time. Only genuine, verified positions are listed here — we
                  never advertise roles we cannot honour. Register your interest below and we will reach out when a
                  suitable opportunity opens across Alpha Auron, Skrionix.AI or Heroic Kart.
                </p>
                <Stagger className="mt-5 flex flex-wrap gap-2" delay={0.2}>
                  {["Long-term Thinking", "Discipline", "Learning Culture", "Ownership", "Growth"].map((value) => (
                    <motion.span
                      key={value}
                      variants={staggerItem}
                      className="rounded-full bg-[#ede2d1] px-3 py-1.5 text-[11px] font-medium text-[#302a23]"
                    >
                      {value}
                    </motion.span>
                  ))}
                </Stagger>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} from="right">
            <div className="relative overflow-hidden rounded-[28px] bg-[#171512] p-8 text-[#f5efe4] sm:p-10">
              <Engraving seed={3.3} tone="dark" y={0.7} opacity={0.42} />
              <div className="relative">
                <FormStage
                  phase={phase}
                  dark
                  sendingLabel="SENDING YOUR APPLICATION"
                  form={
                    <>
                      <h3 className="font-serif-display text-3xl font-medium">Register Your Interest</h3>
                      <p className="mt-2 text-sm text-white/65">
                        Share your details and resume. We review every application personally.
                      </p>
                      <form className="mt-7 space-y-4" onSubmit={onSubmit} noValidate>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <input
                            required
                            name="name"
                            autoComplete="name"
                            aria-label="Full name"
                            placeholder="Full name"
                            value={values.name}
                            onChange={update("name")}
                            className={field}
                          />
                          <input
                            required
                            type="email"
                            name="email"
                            autoComplete="email"
                            aria-label="Email address"
                            placeholder="Email address"
                            value={values.email}
                            onChange={update("email")}
                            className={field}
                          />
                        </div>
                        <select
                          name="interest"
                          aria-label="Area of interest"
                          value={values.interest}
                          onChange={update("interest")}
                          className={`${field} [&>option]:text-[#171512]`}
                        >
                          <option value="" disabled>
                            Area of interest
                          </option>
                          <option>Financial Technology (Alpha Auron)</option>
                          <option>Artificial Intelligence (Skrionix.AI)</option>
                          <option>Digital Commerce (Heroic Kart)</option>
                          <option>Group Operations</option>
                        </select>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => picker.current?.click()}
                            className={`flex w-full items-center justify-center gap-3 rounded-xl border border-dashed px-12 py-4 text-sm transition-colors ${resume ? "border-[#b69a72] bg-[#b69a72]/10 text-white" : "border-white/25 text-white/70 hover:border-[#b69a72] hover:text-white"}`}
                          >
                            {resume ? (
                              <>
                                <FileCheck className="h-4 w-4 shrink-0 text-[#b69a72]" />
                                <span className="truncate">{resume.name}</span>
                              </>
                            ) : (
                              <>
                                <Upload className="h-4 w-4" /> Upload resume (PDF)
                              </>
                            )}
                          </button>
                          {resume && (
                            <button
                              type="button"
                              aria-label="Remove resume"
                              onClick={() => setResume(null)}
                              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          )}
                          <input
                            ref={picker}
                            type="file"
                            accept=".pdf,.doc,.docx"
                            className="hidden"
                            onChange={pickResume}
                            tabIndex={-1}
                          />
                        </div>
                        <input
                          type="text"
                          name="_honey"
                          value={values.trap}
                          onChange={update("trap")}
                          className="hidden"
                          tabIndex={-1}
                          autoComplete="off"
                          aria-hidden="true"
                        />
                        {error && <SendError message={error} mailto={mailto} dark />}
                        <button
                          type="submit"
                          className="sheen group flex w-full items-center justify-center gap-2 bg-[#f5efe4] px-6 py-4 font-display text-[11px] font-bold tracking-[0.22em] text-[#171512] transition-colors hover:bg-[#e5d1b6] active:scale-[0.99]"
                        >
                          <Send className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:rotate-12" />
                          SUBMIT APPLICATION
                        </button>
                        <p className="text-center text-[11px] text-white/50">
                          Your details are used only for recruitment purposes.
                        </p>
                      </form>
                    </>
                  }
                  success={
                    <>
                      <SentLine className="font-serif-display mt-2 text-4xl font-medium">Application Received.</SentLine>
                      <SentLine className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/65">
                        Thank you for your interest in The KGV Group. Our team will be in touch when a relevant
                        opportunity opens.
                      </SentLine>
                      <SentLine>
                        <button
                          onClick={() => {
                            setValues(EMPTY);
                            setResume(null);
                            reset();
                          }}
                          className="mt-6 font-display text-[11px] font-bold tracking-[0.2em] text-[#cbb99f] underline underline-offset-4 hover:text-white"
                        >
                          SEND ANOTHER APPLICATION
                        </button>
                      </SentLine>
                    </>
                  }
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
