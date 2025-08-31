"use client";

import { useState, ReactNode } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Section from "./Section";
import { initialSections } from "@/utils/sectionData";

// ✅ Proper typing for children as render-prop
function SortableItem({
  id,
  children,
}: {
  id: string;
  children: (listeners: any) => ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} className="w-full">
      {children(listeners)} {/* pass drag listeners to Section */}
    </div>
  );
}

export default function Dashboard() {
  const [sections, setSections] = useState(initialSections);

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setSections((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleUpdate = (id: string, newText: string) => {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, content: newText } : s))
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      {/* ✅ Dashboard Grid */}
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={sections.map((s) => s.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <SortableItem key={section.id} id={section.id}>
                {(listeners) => (
                  <Section
                    section={section}
                    onUpdate={handleUpdate}
                    dragListeners={listeners}
                  />
                )}
              </SortableItem>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
