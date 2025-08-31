"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion"; // ✅ animation ke liye

type SectionProps = {
    section: { id: string; title?: string; content: string };
    onUpdate: (id: string, newText: string) => void;
    dragListeners?: any;
};

export default function Section({ section, onUpdate, dragListeners }: SectionProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [text, setText] = useState(section.content);

    // keep local text in sync if parent updates section.content
    useEffect(() => {
        setText(section.content);
    }, [section.content]);

    const handleSave = () => {
        const next = text.trim();
        if (next === "") return;
        onUpdate(section.id, next);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setText(section.content);
        setIsEditing(false);
    };

    return (
        <motion.div
            layout
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="p-6 bg-gradient-to-br from-white to-gray-50 shadow-lg rounded-2xl flex flex-col gap-4 border border-gray-200 hover:shadow-2xl transition-all"
        >
            {/* ✅ Header with Title + Drag Handle */}
            <div className="flex items-center justify-between group">
                {section.title ? (
                    <h2
                        className="font-bold text-xl text-gray-800 transition-colors duration-200 group-hover:text-indigo-600"
                    >
                        {section.title}
                    </h2>
                ) : null}

                <span
                    {...dragListeners}
                    className="cursor-grab text-gray-400 hover:text-indigo-600 active:cursor-grabbing transition-all duration-200 text-xl transform hover:scale-125"
                    title="Drag to reorder"
                >
                    ⠿
                </span>
            </div>


            {/* ✅ Content / Editing Mode */}
            {isEditing ? (
                <div className="flex flex-col gap-3">
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="border border-gray-300 focus:border-indigo-500 focus:ring focus:ring-indigo-200 outline-none p-3 rounded-xl w-full resize-none transition"
                        rows={4}
                    />
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={handleSave}
                            className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2 rounded-xl font-medium transition-all shadow-sm hover:shadow-md"
                        >
                            💾 Save
                        </button>
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-5 py-2 rounded-xl font-medium transition-all"
                        >
                            ❌ Cancel
                        </button>
                    </div>
                </div>
            ) : (
                <div>
                    <p className="mb-3 whitespace-pre-wrap text-gray-700 leading-relaxed">
                        {section.content}
                    </p>
                    <button
                        type="button"
                        onClick={() => setIsEditing(true)}
                        className="bg-gradient-to-r from-indigo-50 to-indigo-100 hover:from-indigo-100 hover:to-indigo-200 text-indigo-700 px-5 py-2 rounded-xl font-medium transition-all shadow-sm hover:shadow-md"
                    >
                        ✏️ Edit
                    </button>
                </div>
            )}
        </motion.div>
    );
}
