import { Button } from "@/components/button";
import Checkbox from "@/components/checkBox";
import { Divider } from "@/components/divider";
import { useState } from "react";

const pages = ["Page 1", "Page 2", "Page 3", "Page 4"];

export default function Home() {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const handleChangeItem = (prop: { name?: string; value: boolean }) => {
    if (prop.value) {
      setSelectedItems([...selectedItems, prop.name || ""]);
      return;
    }
    setSelectedItems([...selectedItems].filter((el) => el !== prop.name));
  };
  const isAllCheck = pages.length === selectedItems.length;
  const handleChangeAll = () => {
    if (isAllCheck) {
      setSelectedItems([]);
      return;
    }
    setSelectedItems(pages);
  };
  return (
    <div className="grid place-items-center min-h-screen min-w-screen">
      <div className="rounded-md shadow-custom1 border border-solid border-gray-active px-2 py-4 min-w-[370px]">
        <label
          className="flex justify-between items-center px-1 py-2 cursor-pointer"
          htmlFor="all-page"
        >
          <span className="text-sm text-primary-foreground">All pages</span>
          <Checkbox
            id="all-page"
            onChange={handleChangeAll}
            check={isAllCheck}
          />
        </label>
        <Divider className="my-2" />
        {pages.map((el) => (
          <label
            className="flex justify-between items-center px-1 py-2 cursor-pointer"
            key={el}
            htmlFor={el}
          >
            <span className="text-sm text-primary-foreground">{el}</span>
            <Checkbox
              onChange={handleChangeItem}
              check={selectedItems.includes(el)}
              name={el}
              id={el}
            />
          </label>
        ))}
        <Divider className="my-2" />
        <Button className="w-full mt-2">Done</Button>
      </div>
    </div>
  );
}
