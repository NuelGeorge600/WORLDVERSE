import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

function ErrorState({
  message = "We couldn't retrieve the country information.",
  onRetry
}) {
  return (
    <div
      className="flex min-h-[350px] flex-col items-center justify-center px-5 text-center"
      role="alert"
    >
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#8A5361]/40 bg-[#8A5361]/10 text-[#DFA0AC]">
        <AlertCircle size={30} />
      </div>

      <h2 className="font-serif text-2xl font-semibold text-[#F2EDE3]">
        Something went wrong
      </h2>

      <p className="mt-3 max-w-md text-sm leading-6 text-[#A6B4BD]">
        {message}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#D6A85F] px-6 py-3 text-sm font-semibold text-[#101820] transition-colors hover:bg-[#E5BD7C]"
        >
          <RefreshCw size={17} />
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorState;
