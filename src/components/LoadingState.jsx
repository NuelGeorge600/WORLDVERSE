
import React from "react";
import { Globe2 } from "lucide-react";

function LoadingState({
  message = "Discovering the world..."
}) {
  return (
    <div
      className="flex min-h-[350px] flex-col items-center justify-center px-5 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="relative mb-7 flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-[#D6A85F]/20 border-t-[#D6A85F]" />

        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#172633] text-[#D6A85F]">
          <Globe2 size={30} />
        </div>
      </div>

      <h2 className="font-serif text-2xl font-semibold text-[#F2EDE3]">
        Exploring the world
      </h2>

      <p className="mt-3 max-w-sm text-sm leading-6 text-[#A6B4BD]">
        {message}
      </p>
    </div>
  );
}

export default LoadingState;
