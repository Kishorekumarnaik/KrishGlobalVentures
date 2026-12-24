import { motion } from "framer-motion";
import { Mail, Send, ShieldCheck } from "lucide-react";
import { useId, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Engraving } from "../components/Engraving";
import { FormStage } from "../components/FormStage";
import { SendError, SentLine } from "../components/SealedEnvelope";
import { Glow, Reveal, RisingPanel, SectionHeading, Stagger, staggerItem } from "../components/motion";
import { INBOX } from "../data/site";
import { isEmail } from "../lib/submit";
import { useSubmission } from "../lib/useSubmission";

const ENQUIRY_TYPES = [
  "General Enquiry",
  "Business Partnership",
  "Investment Enquiry",
  "Media Enquiry",
  "Career Enquiry",
  "Other",
];

const GUIDE = [
  ["General", "Use the form for any group-level conversation."],
  ["Ventures", "For Alpha Auron, Skrionix.AI or Heroic Kart, mention the venture in your message."],
  ["Careers", "Use Career Enquiry or visit the Careers section to register your interest."],
];

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  org: "",
  country: "",
  type: ENQUIRY_TYPES[0],
  message: "",
  trap: "",
};

const input =
  "w-full rounded-xl bg-white px-4 py-3.5 text-sm text-[#171512] placeholder:text-[#302a23]/45 ring-1 ring-[#171512]/15 outline-none transition-all duration-300 hover:ring-[#171512]/30 focus:ring-2 focus:ring-[#b69a72] focus:shadow-[0_14px_34px_-18px_rgba(154,127,92,0.8)]";

function Field({ label, children }: { label: string; children: (id: string) => ReactNode }) {
  const id = useId();
  return (
    <div className="group">
      <label
        htmlFor={id}
        className="mb-1.5 block font-display text-[10px] font-bold tracking-[0.2em] text-[#302a23]/75 transition-all duration-300 group-focus-within:tracking-[0.26em] group-focus-within:text-[#80684a]"
      >
        {label}
      </label>
      {children(id)}
    </div>
  );
}

export function Contact() {
  const [values, setValues] = useState(EMPTY);
  const { phase, error, mailto, submit, reject, reset } = useSubmission(2400);

  const update =
    (key: keyof typeof EMPTY) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValues((current) => ({ ...current, [key]: event.target.value }));

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!values.name.trim() || !values.email.trim() || !values.message.trim()) {
      reject("Please complete your name, email and message.");
      return;
    }
    if (!isEmail(values.email)) {
      reject("Please enter a valid business email address.");
      return;
    }
    submit({
      subject: `KGV website — ${values.type} from ${values.name.trim()}`,
      fields: {
        form: "Contact — Connect With The KGV Group",
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        organisation: values.org.trim(),
        country: values.country.trim(),
        "enquiry type": values.type,
        message: values.message.trim(),
      },
      trap: values.trap,
    });
  };

  return (
    <RisingPanel id="contact" behind="#f5efe4" className="py-24 sm:py-32">
      <Glow className="-left-32 top-0 h-96 w-96" tint="bg-[#b69a72]/15" />
      <Engraving seed={13.7} tone="dark" y={0.5} opacity={0.75} />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading dark eyebrow="CONTACT" title={["Connect With", "The KGV Group."]} />
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-md leading-relaxed text-white/75">
                Whether you are an entrepreneur, a business, an investor or a member of the media — every enquiry is read
                and responded to with care. Share a few details and our team will be in touch.
              </p>
            </Reveal>
            <Stagger className="mt-8 space-y-4" delay={0.15} gap={0.12}>
              <motion.a
                variants={staggerItem}
                href={`mailto:${INBOX}`}
                className="group flex gap-4 rounded-2xl bg-[#25211d] p-5 ring-1 ring-[#b69a72]/40 transition-colors hover:bg-[#302a23] hover:ring-[#b69a72]"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#b69a72] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
                <span className="min-w-0">
                  <span className="block font-display text-[12px] font-extrabold tracking-[0.18em] text-[#e5d1b6]">EMAIL</span>
                  <span className="mt-1 block break-words text-sm text-white/80 underline decoration-[#b69a72]/60 underline-offset-4">
                    {INBOX}
                  </span>
                </span>
              </motion.a>
              {GUIDE.map(([title, text]) => (
                <motion.div
                  key={title}
                  variants={staggerItem}
                  className="flex gap-4 rounded-2xl bg-[#25211d]/90 p-5 ring-1 ring-white/10"
                >
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#b69a72]" />
                  <div>
                    <p className="font-display text-[12px] font-extrabold tracking-[0.18em] text-[#e5d1b6]">
                      {title.toUpperCase()}
                    </p>
                    <p className="mt-1 text-sm text-white/70">{text}</p>
                  </div>
                </motion.div>
              ))}
            </Stagger>
            <Reveal delay={0.2}>
              <p className="mt-8 text-xs leading-relaxed text-white/55">
                For Alpha Auron corporate enquiries, please use the official channels listed in its venture profile.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.15} from="flip">
              <div className="relative overflow-hidden rounded-[28px] bg-[#f5efe4] p-7 text-[#171512] sm:p-10">
                <FormStage
                  phase={phase}
                  sendingLabel="SEALING YOUR ENQUIRY"
                  form={
                    <form onSubmit={onSubmit} noValidate>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="FULL NAME *">
                          {(id) => (
                            <input
                              id={id}
                              name="name"
                              autoComplete="name"
                              value={values.name}
                              onChange={update("name")}
                              placeholder="Your full name"
                              className={input}
                            />
                          )}
                        </Field>
                        <Field label="BUSINESS EMAIL *">
                          {(id) => (
                            <input
                              id={id}
                              name="email"
                              type="email"
                              autoComplete="email"
                              value={values.email}
                              onChange={update("email")}
                              placeholder="you@company.com"
                              className={input}
                            />
                          )}
                        </Field>
                        <Field label="PHONE NUMBER">
                          {(id) => (
                            <input
                              id={id}
                              name="phone"
                              type="tel"
                              autoComplete="tel"
                              value={values.phone}
                              onChange={update("phone")}
                              placeholder="+91 ..."
                              className={input}
                            />
                          )}
                        </Field>
                        <Field label="ORGANISATION">
                          {(id) => (
                            <input
                              id={id}
                              name="organisation"
                              autoComplete="organization"
                              value={values.org}
                              onChange={update("org")}
                              placeholder="Company / organisation"
                              className={input}
                            />
                          )}
                        </Field>
                        <Field label="COUNTRY">
                          {(id) => (
                            <input
                              id={id}
                              name="country"
                              autoComplete="country-name"
                              value={values.country}
                              onChange={update("country")}
                              placeholder="Country"
                              className={input}
                            />
                          )}
                        </Field>
                        <Field label="ENQUIRY TYPE">
                          {(id) => (
                            <select id={id} name="type" value={values.type} onChange={update("type")} className={input}>
                              {ENQUIRY_TYPES.map((type) => (
                                <option key={type}>{type}</option>
                              ))}
                            </select>
                          )}
                        </Field>
                      </div>
                      <div className="mt-4">
                        <Field label="MESSAGE *">
                          {(id) => (
                            <textarea
                              id={id}
                              name="message"
                              value={values.message}
                              onChange={update("message")}
                              rows={5}
                              placeholder="Tell us about your opportunity, question or idea..."
                              className={`${input} resize-none`}
                            />
                          )}
                        </Field>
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
                      {error && <SendError message={error} mailto={mailto} />}
                      <button
                        type="submit"
                        className="sheen group mt-6 flex w-full items-center justify-center gap-2 bg-[#171512] px-6 py-4 font-display text-[12px] font-bold tracking-[0.22em] text-[#f5efe4] transition-colors hover:bg-[#302a23] active:scale-[0.99]"
                      >
                        <Send className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:rotate-12" />
                        SEND ENQUIRY
                      </button>
                      <p className="mt-3 text-center text-[11px] text-[#302a23]/65">
                        Your enquiry goes directly to the KGV leadership inbox.
                      </p>
                    </form>
                  }
                  success={
                    <>
                      <SentLine className="font-serif-display mt-5 text-4xl font-medium">Enquiry Received.</SentLine>
                      <SentLine className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#302a23]/80">
                        Thank you, {values.name.trim().split(" ")[0] || "friend"}. Your {values.type.toLowerCase()} is on
                        its way to the KGV team, who will respond to {values.email.trim()} shortly.
                      </SentLine>
                      <SentLine>
                        <button
                          onClick={() => {
                            setValues(EMPTY);
                            reset();
                          }}
                          className="mt-7 font-display text-[11px] font-bold tracking-[0.2em] text-[#80684a] underline underline-offset-4 hover:text-[#171512]"
                        >
                          SEND ANOTHER ENQUIRY
                        </button>
                      </SentLine>
                    </>
                  }
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </RisingPanel>
  );
}
