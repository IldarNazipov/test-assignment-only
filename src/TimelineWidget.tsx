import { useState } from "react";
import { Circle } from "./Circle";
import { Slider } from "./Slider";
import { Controls } from "./Controls";
import { type Item } from "./data";

export const TimelineWidget = ({ data }: { data: Item[] }) => {
  const [currentItem, setCurrentItem] = useState(data[0]);

  return (
    <div className="container">
      <h1 className="title">Исторические даты</h1>
      <div className="vertical-line"></div>
      <div className="horizontal-line"></div>
      <Circle
        items={data}
        currentItem={currentItem}
        setCurrentItem={setCurrentItem}
      />
      <Controls
        items={data}
        currentItem={currentItem}
        setCurrentItem={setCurrentItem}
      />
      <Slider currentItem={currentItem}></Slider>
      <div className="custom-pagination"></div>
    </div>
  );
};
