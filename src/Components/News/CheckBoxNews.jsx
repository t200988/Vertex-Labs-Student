import { Button, Checkbox, CheckboxGroup } from "@heroui/react";
import { ChevronUp } from "lucide-react";
import { useState } from "react";

const CheckBoxNews = ({
  categories = [],
  selectedCategories,
  setSelectedCategories,
}) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div dir="rtl" className="w-full min-w-0 lg:relative lg:left-5 lg:top-3">
      <div className="w-full min-w-0 rounded-xl bg-white p-4 shadow-sm sm:p-5 lg:max-w-70 lg:p-6">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#1E1E1E] sm:text-subtitle">
            دسته بندی ها
          </h2>

          <Button
            isIconOnly
            variant="light"
            aria-label="باز و بسته کردن دسته‌بندی‌ها"
            onPress={() => setIsOpen(!isOpen)}
            className="min-w-0 text-[#202020]"
          >
            <ChevronUp
              size={24}
              className={`transition-transform duration-300 ${
                isOpen ? "" : "rotate-180"
              }`}
            />
          </Button>
        </div>

        {isOpen && (
          <CheckboxGroup
            name="newsCategories"
            value={selectedCategories}
            onChange={setSelectedCategories}
          >
            {categories.map((category) => (
              <Checkbox key={category} value={category}>
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all duration-200 hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                    <Checkbox.Indicator className="text-white" />
                  </Checkbox.Control>
                  {category}
                </Checkbox.Content>
              </Checkbox>
            ))}
          </CheckboxGroup>
        )}
      </div>
    </div>
  );
};

export default CheckBoxNews;
