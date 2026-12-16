function RadioGroup({ name, legend, options, value, onChange, error, orientation = "horizontal" }) {
  return (
    <fieldset>
      {legend && <legend className="mb-1.5 block text-sm font-medium text-slate-700">{legend}</legend>}
      <div className={orientation === "horizontal" ? "flex flex-wrap gap-3" : "space-y-2"}>
        {options.map((option) => {
          const optionValue = typeof option === "string" ? option : option.value;
          const optionLabel = typeof option === "string" ? option : option.label;
          return (
            <label key={optionValue} className="flex items-center gap-1.5 text-sm text-slate-600">
              <input
                type="radio"
                name={name}
                value={optionValue}
                checked={value === optionValue}
                onChange={() => onChange(optionValue)}
                className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              {optionLabel}
            </label>
          );
        })}
      </div>
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </fieldset>
  );
}

export default RadioGroup;
