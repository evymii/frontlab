import { useState } from 'react'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'

function Settings() {
  const [theme, setTheme] = useState('cream')
  const [name, setName] = useState('Munkhpurev N.')

  return (
    <div>
      <h2 className="font-bebas text-2xl sm:text-3xl text-dark mb-1">
        SETTINGS
      </h2>
      <p className="text-sm font-inter text-dark/60 mb-6">
        Nested route — `/dashboard/settings` (бонус).
      </p>

      <div className="flex flex-col gap-6 max-w-md">
        <Input
          label="DISPLAY NAME"
          value={name}
          onChange={(e) => setName(e.target.value)}
          helperText="Хэрэглэгчдэд харагдах нэр"
        />

        <div>
          <p className="font-bebas text-sm tracking-widest text-gray-500 mb-2">
            THEME
          </p>
          <div className="flex gap-2">
            {['cream', 'blue', 'dark'].map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`px-4 py-2 font-bebas text-xs tracking-widest border transition-colors ${
                  theme === t
                    ? 'border-blue bg-blue text-white'
                    : 'border-dark/30 text-dark hover:border-blue'
                }`}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <Button onClick={() => alert(`Хадгалагдлаа: ${name} / ${theme}`)}>
          ХАДГАЛАХ
        </Button>
      </div>
    </div>
  )
}

export default Settings
