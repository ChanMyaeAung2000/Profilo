"use client";
import React, { useRef, forwardRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import "./CardSwap.css";

export const Card = forwardRef(({ customClass, style, children, ...rest }, ref) => (
  <div ref={ref} style={style} {...rest} className={`card ${customClass ?? ""}`.trim()}>
    {children}
  </div>
));
Card.displayName = "Card";

function makeSlot(i, distX, distY, total) {
  return { x: i * distX, y: -i * distY, z: -i * distX * 1.5, zIndex: total - i };
}

function placeNow(el, slot, skew) {
  gsap.set(el, {
    x: slot.x, y: slot.y, z: slot.z,
    xPercent: -50, yPercent: -50,
    skewY: skew,
    transformOrigin: "center center",
    zIndex: slot.zIndex,
    force3D: true,
  });
}

export default function CardSwap({
  width = 400,
  height = 300,
  cardDistance = 60,
  verticalDistance = 70,
  delay = 5000,
  pauseOnHover = true,
  onCardClick,
  skewAmount = 6,
  easing = "elastic",
  cards = [],
}) {
  const config = easing === "elastic"
    ? { ease: "elastic.out(0.6,0.9)", durDrop: 2, durMove: 2, durReturn: 2, promoteOverlap: 0.9, returnDelay: 0.05 }
    : { ease: "power1.inOut", durDrop: 0.8, durMove: 0.8, durReturn: 0.8, promoteOverlap: 0.45, returnDelay: 0.2 };

  const refs = useRef([]);
  if (refs.current.length !== cards.length) {
    refs.current = cards.map(() => React.createRef());
  }

  const order = useRef(Array.from({ length: cards.length }, (_, i) => i));
  const tlRef = useRef(null);
  const intervalRef = useRef(null);
  const container = useRef(null);

  const swap = useCallback(() => {
    if (order.current.length < 2) return;
    const [front, ...rest] = order.current;
    const elFront = refs.current[front].current;
    if (!elFront) return;
    const tl = gsap.timeline();
    tlRef.current = tl;

    tl.to(elFront, { y: "+=500", duration: config.durDrop, ease: config.ease });
    tl.addLabel("promote", `-=${config.durDrop * config.promoteOverlap}`);

    rest.forEach((idx, i) => {
      const el = refs.current[idx].current;
      if (!el) return;
      const slot = makeSlot(i, cardDistance, verticalDistance, refs.current.length);
      tl.set(el, { zIndex: slot.zIndex }, "promote");
      tl.to(el, { x: slot.x, y: slot.y, z: slot.z, duration: config.durMove, ease: config.ease }, `promote+=${i * 0.15}`);
    });

    const backSlot = makeSlot(refs.current.length - 1, cardDistance, verticalDistance, refs.current.length);
    tl.addLabel("return", `promote+=${config.durMove * config.returnDelay}`);
    tl.call(() => gsap.set(elFront, { zIndex: backSlot.zIndex }), undefined, "return");
    tl.to(elFront, { x: backSlot.x, y: backSlot.y, z: backSlot.z, duration: config.durReturn, ease: config.ease }, "return");
    tl.call(() => { order.current = [...rest, front]; });
  }, [cardDistance, verticalDistance, config]);

  useEffect(() => {
    const total = refs.current.length;
    refs.current.forEach((r, i) => {
      if (r.current) placeNow(r.current, makeSlot(i, cardDistance, verticalDistance, total), skewAmount);
    });

    if (total < 2) return;

    swap();
    intervalRef.current = setInterval(swap, delay);

    if (pauseOnHover && container.current) {
      const node = container.current;
      const pause = () => { tlRef.current?.pause(); clearInterval(intervalRef.current); };
      const resume = () => { tlRef.current?.play(); intervalRef.current = setInterval(swap, delay); };
      node.addEventListener("mouseenter", pause);
      node.addEventListener("mouseleave", resume);
      return () => {
        node.removeEventListener("mouseenter", pause);
        node.removeEventListener("mouseleave", resume);
        clearInterval(intervalRef.current);
      };
    }
    return () => clearInterval(intervalRef.current);
  }, [cardDistance, verticalDistance, delay, pauseOnHover, skewAmount, swap]);

  return (
    <div ref={container} className="card-swap-container" style={{ width, height }}>
      {cards.map((card, i) => {
        const r = refs.current[i];
        return (
          <Card
            key={i}
            ref={r}
            customClass={card.className}
            style={{ width, height, ...(card.style || {}) }}
            onClick={() => onCardClick?.(i)}
          >
            {card.content}
          </Card>
        );
      })}
    </div>
  );
}
