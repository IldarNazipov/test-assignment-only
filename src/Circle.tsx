import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { type Item } from "./data";

type Props = {
  items: Item[];
  currentItem: Item;
  setCurrentItem: (item: Item) => void;
};

export const Circle = ({ items, currentItem, setCurrentItem }: Props) => {
  gsap.registerPlugin(useGSAP);

  const radius = 265;
  const rangeRef = useRef<HTMLDivElement | null>(null);
  const circleRef = useRef<HTMLDivElement | null>(null);
  const beginRef = useRef<HTMLSpanElement | null>(null);
  const endRef = useRef<HTMLSpanElement | null>(null);
  const [rotation, setRotation] = useState(0);

  useGSAP(
    () => {
      if (!beginRef.current || !endRef.current) return;
      const begin = beginRef.current;
      const end = endRef.current;

      gsap.to(begin, {
        textContent: currentItem.range[0],
        duration: 0.5,
        ease: "power1.out",
        snap: { textContent: 1 },
        onUpdate: () => {
          begin.innerHTML = `${Math.round(Number(begin.textContent))}&nbsp;`;
        },
      });

      gsap.to(end, {
        textContent: currentItem.range[1],
        duration: 0.5,
        ease: "power1.out",
        snap: { textContent: 1 },
        onUpdate: () => {
          end.innerHTML = `&nbsp;${Math.round(Number(end.textContent))}`;
        },
      });
    },
    {
      scope: rangeRef,
      dependencies: [currentItem],
    }
  );

  useGSAP(
    () => {
      if (!circleRef.current) return;

      const count = items.length;
      const targetIndex = items.findIndex((i) => i.id === currentItem.id);
      const targetAngle = -(360 * targetIndex) / count;

      let delta = targetAngle - rotation;

      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;

      const newRotation = rotation + delta;

      const dots = Array.from(
        circleRef.current.querySelectorAll<HTMLElement>(".dot")
      );
      const titles = Array.from(
        circleRef.current.querySelectorAll<HTMLElement>(".item-title")
      );

      titles.forEach((t) => gsap.set(t, { autoAlpha: 0, y: 6 }));

      gsap.killTweensOf([circleRef.current, ...dots, ...titles]);

      const tl = gsap.timeline();

      tl.to(
        circleRef.current,
        {
          rotate: newRotation,
          duration: 1,
          ease: "power2.inOut",
        },
        0
      );

      tl.to(
        dots,
        {
          rotate: -newRotation,
          duration: 1,
          ease: "power2.inOut",
        },
        0
      );

      tl.to(
        titles,
        {
          autoAlpha: 1,
          duration: 0.2,
          ease: "power1.out",
        },
        0.9
      );

      setRotation(newRotation);
    },
    { dependencies: [currentItem] }
  );

  return (
    <div className="circle">
      <div className="circle-inner" ref={circleRef}>
        {items.map((item, index) => {
          const count = items.length;
          const angle = (2 * Math.PI * (index - 1)) / count;
          const x = radius + radius * Math.cos(angle);
          const y = radius + radius * Math.sin(angle);
          return (
            <button
              onClick={() => setCurrentItem(item)}
              key={item.id}
              className={`dot ${currentItem.id === item.id ? "active" : ""}`}
              disabled={currentItem.id === item.id}
              style={{
                top: `${y}px`,
                left: `${x}px`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {item.id}
              {currentItem.id === item.id && (
                <span className="item-title">{item.title}</span>
              )}
            </button>
          );
        })}
      </div>
      <div className="range" ref={rangeRef}>
        <span className="beginYear" ref={beginRef}>
          {`${currentItem.range[0]}`}&nbsp;
        </span>
        <span className="endYear" ref={endRef}>
          &nbsp;{`${currentItem.range[1]}`}
        </span>
      </div>
    </div>
  );
};
