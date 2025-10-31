import { useEffect, useState } from "react";
import { Item } from "./data";

type Props = {
  items: Item[];
  currentItem: Item;
  setCurrentItem: (item: Item) => void;
};

export const Controls = ({ items, currentItem, setCurrentItem }: Props) => {
  const itemsCount = items.length;
  const currentIndex = items.indexOf(currentItem);
  const [isBeginning, setIsBeginning] = useState(currentIndex === 0);
  const [isEnd, setIsEnd] = useState(currentIndex === itemsCount - 1);

  useEffect(() => {
    setIsBeginning(currentIndex === 0);
    setIsEnd(currentIndex === itemsCount - 1);
  }, [currentIndex, itemsCount]);

  const handlePrev = () => {
    if (currentIndex - 1 === -1) return;
    if (currentIndex - 1 === 0) {
      setIsBeginning(true);
    }
    setIsEnd(false);
    setCurrentItem(items[currentIndex - 1]);
  };

  const handleNext = () => {
    if (currentIndex + 1 === itemsCount) return;
    if (currentIndex + 1 === itemsCount - 1) {
      setIsEnd(true);
    }
    setIsBeginning(false);
    setCurrentItem(items[currentIndex + 1]);
  };

  return (
    <div className="controls">
      <span className="controls-count">{`0${currentItem.id}/0${itemsCount}`}</span>
      <div className="controls-buttons">
        <button
          aria-label="Previous"
          onClick={handlePrev}
          disabled={isBeginning}
          className={isBeginning ? "disabled" : ""}
        >
          <svg
            width="9"
            height="14"
            viewBox="0 0 9 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.66418 0.707108L1.41419 6.95711L7.66418 13.2071"
              stroke="#42567A"
              strokeWidth="2"
            />
          </svg>
        </button>
        <button
          aria-label="Next"
          onClick={handleNext}
          disabled={isEnd}
          className={isEnd ? "disabled" : ""}
        >
          <svg
            width="9"
            height="14"
            viewBox="0 0 9 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.707092 0.707108L6.95709 6.95711L0.707093 13.2071"
              stroke="#42567A"
              strokeWidth="2"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
