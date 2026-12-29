import { PlusIcon } from "@/components/icons";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqProps {
  items: FaqItem[];
  className?: string;
}

// Native <details> accordion: keyboard accessible without client JS.
export function Faq({ items, className = "" }: FaqProps) {
  return (
    <div className={`${className} space-y-3`.trim()}>
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-card border border-line bg-white"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card px-6 py-5 text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-deep [&::-webkit-details-marker]:hidden">
            {item.question}
            <span className="flex size-9 shrink-0 items-center justify-center rounded-pill bg-foam text-sea-deep transition-transform group-open:rotate-45">
              <PlusIcon width={18} height={18} />
            </span>
          </summary>
          <p className="px-6 pb-6 text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
