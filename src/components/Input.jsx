export default function Input({
  id,
  label,
  type,
  placeholder,
  options = [],
  name,
  suffix,
  value,
  defaultValue,
  onChange,
  required = false,
  disabled = false,
  className = "",
  autoComplete,
}) {
  const renderLabel = () => {
    if (!label) return null;
    return (
      <label htmlFor={id} className="text-text-muted font-medium">
        {label}
      </label>
    );
  };

  const renderInput = () => {
    const commonProps = {
      id,
      name: name || id,
      required,
      disabled,
      onChange,
      value,
      defaultValue,
      autoComplete,
      className:
        "outline-0 bg-transparent w-full text-text-main placeholder:text-text-muted/70 disabled:opacity-50",
    };

    switch (type) {
      case "select":
        return (
          <select
            {...commonProps}
            className={`${commonProps.className} cursor-pointer [&>option]:bg-card [&>option]:text-text-main`}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt, index) => {
              const optValue = typeof opt === "object" ? opt.value : opt;
              const optLabel = typeof opt === "object" ? opt.label : opt;
              return (
                <option key={index} value={optValue}>
                  {optLabel}
                </option>
              );
            })}
          </select>
        );

      case "radio":
        return (
          <div className="flex gap-6 items-center overflow-x-auto">
            {options.map((opt, index) => (
              <label
                key={index}
                htmlFor={`${id}-${opt.value}`}
                className="flex items-center gap-2 cursor-pointer text-text-main whitespace-nowrap shrink-0"
              >
                <input
                  type="radio"
                  id={`${id}-${opt.value}`}
                  name={name || id}
                  value={opt.value}
                  checked={value === opt.value}
                  onChange={onChange}
                  disabled={disabled}
                  required={required}
                  className="w-4 h-4 accent-blue-600 cursor-pointer shrink-0"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        );

      case "number":
        return (
          <div className="flex items-center justify-between gap-2 w-full">
            <input type="number" placeholder={placeholder} {...commonProps} />
            {suffix && (
              <span className="text-text-muted font-semibold ms-2 whitespace-nowrap">
                {suffix}
              </span>
            )}
          </div>
        );

      default:
        return <input type={type} placeholder={placeholder} {...commonProps} />;
    }
  };

  return (
    <div className={`grid gap-2 ${className}`}>
      {renderLabel()}
      <div
        className="border shadow-sm border-border-main bg-card rounded-3xl px-6 py-2.5 
          flex items-center gap-2 focus-within:border-blue-400 transition-colors"
      >
        {renderInput()}
      </div>
    </div>
  );
}