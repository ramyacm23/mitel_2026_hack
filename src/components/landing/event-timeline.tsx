import { ArrowDown, CalendarDays, Radio, ScanLine } from "lucide-react";
import { eventDetails } from "@/lib/event";

const milestones = [
  { number: "01", date: eventDetails.startDateLabel, title: "Hackathon begins", detail: "The 24-hour event begins at VIT Chennai.", icon: CalendarDays },
  { number: "02", date: "24 hours", title: "Build for better healthcare", detail: "Connect devices and explore the five innovation domains.", icon: ScanLine },
  { number: "03", date: eventDetails.endDateLabel, title: "Hackathon concludes", detail: `The event concludes at ${eventDetails.venue}.`, icon: Radio },
];

export function EventTimeline() {
  return (
    <div className="timeline-list">
      {milestones.map((item, index) => {
        const Icon = item.icon;
        return (
          <div className="timeline-item" key={item.number}>
            <div className="timeline-marker"><Icon size={17} /><span>{item.number}</span></div>
            <div className="timeline-content"><p className="timeline-date">{item.date}</p><h3>{item.title}</h3><p>{item.detail}</p></div>
            {index < milestones.length - 1 ? <ArrowDown className="timeline-next" size={14} /> : null}
          </div>
        );
      })}
    </div>
  );
}
