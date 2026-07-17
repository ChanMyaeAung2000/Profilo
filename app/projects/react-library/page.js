"use client";
import { useState } from "react";
import Link from "next/link";
import { FiCopy, FiCheck, FiExternalLink } from "react-icons/fi";

const components = [
  {
    name: "MyButton",
    description: "A customizable button component with hover effects.",
    props: [
      { name: "children", type: "ReactNode", default: "—" },
      { name: "bgColor", type: "string", default: "#3b82f6" },
      { name: "hoverBgColor", type: "string", default: "#1d4ed8" },
      { name: "textColor", type: "string", default: "#ffffff" },
      { name: "hoverTextColor", type: "string", default: "#e2e8f0" },
    ],
    code: `import { MyButton } from "@chanmyaeoung/react_library";

<MyButton
  bgColor="#7c3aed"
  hoverBgColor="#5b21b6"
  onClick={() => alert("Clicked!")}
>
  Click Me
</MyButton>`,
    demo: (
      <button
        style={{
          "--custom-bg": "#7c3aed",
          "--custom-hover-bg": "#5b21b6",
          "--custom-text": "#ffffff",
          "--custom-hover-text": "#e2e8f0",
        }}
        className="bg-[var(--custom-bg)] hover:bg-[var(--custom-hover-bg)] text-[var(--custom-text)] hover:text-[var(--custom-hover-text)] font-bold py-2 px-6 rounded transition-colors"
        onClick={() => alert("Clicked!")}
      >
        Click Me
      </button>
    ),
  },
  {
    name: "Radio",
    description: "A radio group component with customizable styling.",
    props: [
      { name: "label", type: "string", default: '""' },
      { name: "options", type: "Array<{label, value}>", default: "[]" },
      { name: "value", type: "string", default: '""' },
      { name: "isRequired", type: "boolean", default: "false" },
      { name: "errorMessage", type: "string", default: '""' },
      { name: "styles", type: "object", default: "{...}" },
    ],
    code: `import { Radio } from "@chanmyaeoung/react_library";

<Radio
  label="Select Option"
  options={[
    { label: "Option A", value: "A" },
    { label: "Option B", value: "B" },
  ]}
  value={selected}
  onChange={(val) => setSelected(val)}
/>`,
    demo: null,
  },
  {
    name: "MyTestComponent",
    description: "A simple test component with a styled container.",
    props: [
      { name: "—", type: "—", default: "—" },
    ],
    code: `import { MyTestComponent } from "@chanmyaeoung/react_library";

<MyTestComponent />`,
    demo: (
      <div style={{ padding: "20px", backgroundColor: "#eef6ff", borderRadius: "8px" }}>
        <h2 style={{ color: "#1e40af" }}>This is MyTestComponent</h2>
        <p>Welcome to the new test component in your React library!</p>
      </div>
    ),
  },
];

export default function ReactLibraryShowcase() {
  const [selected, setSelected] = useState("");
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyCode = async (code, index) => {
    await navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 mb-8 text-lg text-dark dark:text-white hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
        >
          ← Back 
        </Link>

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 dark:text-white">
            @chanmyaeoung/react_library
          </h1>
          <p className="text-lg text-dark dark:text-gray-300 max-w-2xl mx-auto mb-8">
            A React component design library built with Rollup, React 19, and Tailwind CSS v4.
            Lightweight, customizable, and easy to use — like a mini MUI.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="bg-zinc-900 dark:bg-zinc-800 text-white px-6 py-3 rounded-lg text-sm font-mono">
              npm install @chanmyaeoung/react_library
            </div>
            <a
              href="https://www.npmjs.com/package/@chanmyaeoung/react_library"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-zinc-300 dark:border-zinc-600 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-400 transition-colors dark:text-white"
            >
              <FiExternalLink /> View on npm
            </a>
          </div>
        </div>

        <div className="space-y-16">
          {components.map((comp, idx) => (
            <section key={comp.name} id={comp.name.toLowerCase()}>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold dark:text-white">{comp.name}</h2>
                <span className="text-gray-900 dark:text-white text-xs bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded-full font-mono">
                  Component
                </span>
              </div>
              <p className="text-gray-900 dark:text-white mb-6">{comp.description}</p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
                    Preview
                  </h3>
                  <div className="border border-zinc-200 dark:border-zinc-700 rounded-xl p-8 flex items-center justify-center min-h-[160px] bg-white dark:bg-zinc-900/50">
                    {comp.demo ? (
                      comp.demo
                    ) : (
                      <RadioDemo selected={selected} setSelected={setSelected} />
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-dark dark:text-white uppercase tracking-wider">
                      Usage
                    </h3>
                    <button
                      onClick={() => copyCode(comp.code, idx)}
                      className="flex items-center gap-1 text-xs dark:text-white text-dark hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                    >
                      {copiedIndex === idx ? (
                        <><FiCheck className="text-green-500 " /> Copied</>
                      ) : (
                        <><FiCopy /> Copy</>
                      )}
                    </button>
                  </div>
                  <pre className="bg-zinc-900 text-zinc-100 rounded-xl p-4 overflow-x-auto text-sm leading-relaxed">
                    <code>{comp.code}</code>
                  </pre>
                </div>
              </div>

              {comp.props[0].name !== "—" && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-dark dark:text-white uppercase tracking-wider mb-3">
                    Props
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-700">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-zinc-800/50 dark:text-white">
                          <th className="text-left px-4 py-3 font-medium">Name</th>
                          <th className="text-left px-4 py-3 font-medium">Type</th>
                          <th className="text-left px-4 py-3 font-medium">Default</th>
                        </tr>
                      </thead>
                      <tbody>
                        {comp.props.map((prop, i) => (
                          <tr key={prop.name} className="border-t border-zinc-200 dark:border-zinc-700">
                            <td className="px-4 py-3 font-mono text-grey-900 dark:text-white">
                              {prop.name}
                            </td>
                            <td className="px-4 py-3 text-gray-900 dark:text-white">{prop.type}</td>
                            <td className="px-4 py-3 font-mono text-gray-900 dark:text-white" >{prop.default}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-20 p-8 rounded-xl bg-gradient-to-r from-violet-900/30 to-black/10 border border-violet-500/20 dark:text-white">
          <h2 className="text-2xl font-bold mb-4">Quick Start</h2>
          <div className="space-y-3 font-mono text-sm">
            <div className="flex items-center gap-2">
              <span className="text-green-400">$</span>
              <span>npm install @chanmyaeoung/react_library</span>
              <button
                onClick={() => copyCode("npm install @chanmyaeoung/react_library", -1)}
                className="ml-auto text-gray-900 dark:text-white hover:text-zinc-400"
              >
                {copiedIndex === -1 ? <FiCheck className="text-green-400" /> : <FiCopy />}
              </button>
            </div>
            <div className="flex items-center gap-2 text-gray-900 dark:text-white">
              <span className="text-green-400">$</span>
              <span>import {"{ MyButton, Radio, MyTestComponent }"} from &quot;@chanmyaeoung/react_library&quot;;</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RadioDemo({ selected, setSelected }) {
  const options = [
    { label: "Option A", value: "A" },
    { label: "Option B", value: "B" },
  ];

  return (
    <div className="w-full max-w-sm">
      <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
        Select Option<span className="text-gray-400 ml-1">(Required)</span>
      </p>
      <div className="p-4 border rounded-md flex flex-wrap items-center gap-4">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setSelected(opt.value)}
            className={`py-1 px-3 dark:text-white rounded-full border flex items-center gap-2 transition-colors ${
              selected === opt.value
                ? "border-violet-500 text-violet-600 dark:text-white"
                : "border-zinc-300 dark:border-zinc-600"
            }`}
          >
            <span
              className={`w-3 h-3 rounded-full border-2 flex items-center justify-center ${
                selected === opt.value ? "border-violet-500" : "border-zinc-400"
              }`}
            >
              {selected === opt.value && (
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
              )}
            </span>
            <span className="text-sm">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
