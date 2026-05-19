import LessonRunner from "@/components/LessonRunner";
import { world1 } from "@/lib/curriculum/world1";

// Sample lesson playable without an account (PRD Req 7.1.1).
export default function SamplePage() {
  const lesson = world1.lessons[0];
  return <LessonRunner lesson={lesson} mode="sample" />;
}
