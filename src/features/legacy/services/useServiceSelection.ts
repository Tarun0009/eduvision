import { useState } from "react";
import type { FocusArea } from "./service-config";

type InitialSelection = { initialArea?: string; initialCourse?: string; initialService?: string };

export function useServiceSelection(areas: FocusArea[], { initialArea, initialCourse = "", initialService }: InitialSelection) {
  const key = JSON.stringify([initialArea, initialCourse, initialService]);
  const initial = { key, area: initialArea ?? "", course: initialCourse, interest: initialService || initialCourse || initialArea || "" };
  const [choice, setChoice] = useState(initial);
  const current = choice.key === key ? choice : initial;
  const selected = areas.find(area => area.title === current.area) ?? areas[0];
  const course = selected?.courses?.includes(current.course) ? current.course : "";

  function chooseArea(title: string) {
    if (areas.some(area => area.title === title)) setChoice({ key, area: title, course: "", interest: title });
  }
  function chooseCourse(value: string) {
    if (selected?.courses?.includes(value)) setChoice({ key, area: selected.title, course: value, interest: value });
  }
  function chooseInterest(interest: string) {
    setChoice({ ...current, key, interest });
  }

  return { selected, course, interest: current.interest, chooseArea, chooseCourse, chooseInterest };
}
