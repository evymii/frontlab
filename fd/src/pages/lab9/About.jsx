function About() {
  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-xl shadow-sm dark:shadow-none dark:border dark:border-gray-800 p-5 flex flex-col gap-4">
      <h1 className="text-center text-base font-bold text-gray-900 dark:text-white">
        About
      </h1>

      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
        <span className="font-semibold text-gray-900 dark:text-white">
          Mini TaskHub
        </span>{' '}
        is a small React app that combines tasks and notes into a single hub.
      </p>

      <div className="flex flex-col gap-2 text-xs text-gray-600 dark:text-gray-400">
        <Feature
          title="Routing"
          desc="React Router with /tasks, /notes, /about, and 404."
        />
        <Feature
          title="API"
          desc="Initial data is loaded from JSONPlaceholder."
        />
        <Feature
          title="Optimistic UI"
          desc="Create / delete update local state instantly."
        />
        <Feature
          title="Context"
          desc="Light / dark theme is shared via AppContext."
        />
        <Feature
          title="Validation"
          desc="Inline form errors with submit gating."
        />
      </div>

      <p className="text-center text-xs text-gray-400 pt-2">
        Built with React, Tailwind, React Router & Context.
      </p>
    </div>
  )
}

function Feature({ title, desc }) {
  return (
    <div className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800">
      <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
        {title}
      </p>
      <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-0.5">
        {desc}
      </p>
    </div>
  )
}

export default About
