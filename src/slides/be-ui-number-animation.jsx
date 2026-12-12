import { motion, useReducedMotion } from "motion/react";
import { style } from "motion/react-client";
import { useEffect, useMemo, useRef, useState } from "react";

const DIGIT_HEIGHT = 1.1;
const DIGITS = Array.from({ length: 10 }, (_, i) => i);

export function NumberTicker({
  value,
  pad,
  duration = 1.5,
  stagger = 0.08,
  startOnView = true,
  prefix = "",
  suffix = "",
  className = "",
  locale = false,
  format,
  style,
}) {
  const containerRef = useRef(null);
  const [armed, setArmed] = useState(!startOnView);
  const reduceMotion = useReducedMotion();

  // Detect when the ticker enters the viewport
  useEffect(() => {
    if (!startOnView) {
      setArmed(true);
      return;
    }

    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [startOnView]);

  const text = useMemo(() => {
    const rounded = Math.round(value);

    const formatted = format
      ? format(rounded)
      : locale
        ? rounded.toLocaleString()
        : rounded.toString();

    return pad ? formatted.padStart(pad, "0") : formatted;
  }, [value, pad, format, locale]);

  const characters = text.split("");

  return (
    <span
      ref={containerRef}
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        whiteSpace: "nowrap",
        fontVariantNumeric: "tabular-nums",
        ...style,
      }}
    >
      <span
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        {prefix}{text}{suffix}
      </span>

      <span
        aria-hidden="true"
        style={{
          display: "inline-flex",
          alignItems: "center",
        }}
      >
        {prefix && <span>{prefix}</span>}

        {characters.map((char, index) => {
          if (!/\d/.test(char)) {
            return (
              <span key={`${index}-${char}`}>
                {char}
              </span>
            );
          }

          return (
            <Digit
              key={`${index}-${char}`}
              digit={Number(char)}
              armed={armed}
              delay={index * stagger}
              duration={duration}
              reduceMotion={reduceMotion}
            />
          );
        })}

        {suffix && <span>{suffix}</span>}
      </span>
    </span>
  );
}

function Digit({
  digit,
  armed,
  delay,
  duration,
  reduceMotion,
}) {
  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        overflow: "hidden",
        height: `${DIGIT_HEIGHT}em`,
        width: "1ch",
        flexShrink: 0,
        verticalAlign: "middle",
      }}
    >
      <motion.span
        initial={{ y: "0em" }}
        animate={{
          y: armed
            ? `-${digit * DIGIT_HEIGHT}em`
            : "0em",
        }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                duration,
                delay: armed ? delay : 0,
                ease: [0.16, 1, 0.3, 1],
              }
        }
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          willChange: "transform",
        }}
      >
        {DIGITS.map((number) => (
          <span
            key={number}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: `${DIGIT_HEIGHT}em`,
              minHeight: `${DIGIT_HEIGHT}em`,
              lineHeight: 1,
              width: "100%",
            }}
          >
            {number}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export default NumberTicker;