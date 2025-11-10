"use client";

import { useState, useRef, useEffect } from "react";
import { FiChevronDown, FiX } from "react-icons/fi";

export default function MultiSelectDropdown({
  label,
  options,
  selectedValues = [],
  onChange,
  placeholder = "Select options...",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (value) => {
    const newSelected = selectedValues.includes(value)
      ? selectedValues.filter((v) => v !== value)
      : [...selectedValues, value];

    onChange(newSelected);
  };

  const removeOption = (value, e) => {
    e.stopPropagation();
    const newSelected = selectedValues.filter((v) => v !== value);
    onChange(newSelected);
  };

  const clearAll = (e) => {
    e.stopPropagation();
    onChange([]);
  };

  const selectedLabels = selectedValues.map((value) => {
    const option = options.find((opt) => opt.value === value);
    return option ? option.label : value;
  });

  return (
    <div className="w-full" ref={dropdownRef}>
      <label className="block text-white/70 text-sm font-medium uppercase mb-2">
        {label}
      </label>

      <div className="relative">
        {/* Trigger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-3 bg-[#1a1a2f] border border-[#543864] text-white rounded-xl focus:outline-none focus:border-[#FF6363] flex items-center justify-between"
        >
          <div className="flex flex-wrap gap-1 flex-1 text-left">
            {selectedValues.length === 0 ? (
              <span className="text-white/50">{placeholder}</span>
            ) : (
              selectedLabels.slice(0, 2).map((label, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-[#543864] text-white text-xs rounded-full flex items-center"
                >
                  {label}
                  {selectedLabels.length <= 2 && (
                    <FiX
                      className="ml-1 cursor-pointer hover:text-[#FF6363]"
                      onClick={(e) => removeOption(selectedValues[index], e)}
                      size={12}
                    />
                  )}
                </span>
              ))
            )}
            {selectedValues.length > 2 && (
              <span className="px-2 py-1 bg-[#543864] text-white text-xs rounded-full">
                +{selectedValues.length - 2} more
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2 ml-2">
            {selectedValues.length > 0 && (
              <FiX
                className="text-white/50 hover:text-[#FF6363] transition-colors"
                onClick={clearAll}
                size={16}
              />
            )}
            <FiChevronDown
              className={`text-white/50 transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
              size={16}
            />
          </div>
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-[#1a1a2f] border border-[#543864] rounded-xl shadow-2xl max-h-60 overflow-y-auto">
            {/* Selected items summary */}
            {selectedValues.length > 0 && (
              <div className="p-3 border-b border-[#543864]">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white/70 text-sm">
                    Selected: {selectedValues.length}
                  </span>
                  <button
                    onClick={clearAll}
                    className="text-[#FF6363] text-sm hover:underline"
                  >
                    Clear all
                  </button>
                </div>
                <div className="flex flex-wrap gap-1">
                  {selectedLabels.map((label, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-[#543864] text-white text-xs rounded-full flex items-center"
                    >
                      {label}
                      <FiX
                        className="ml-1 cursor-pointer hover:text-[#FF6363]"
                        onClick={(e) => removeOption(selectedValues[index], e)}
                        size={12}
                      />
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Options List */}
            <div className="py-2">
              {options.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center px-4 py-2 hover:bg-[#543864] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedValues.includes(option.value)}
                    onChange={() => toggleOption(option.value)}
                    className="mr-3 text-[#FF6363] bg-[#1a1a2f] border-[#543864] rounded focus:ring-[#FF6363]"
                  />
                  <span className="text-white text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
