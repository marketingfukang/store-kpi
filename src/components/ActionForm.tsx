"use client";

import { useActionState } from "react";

export type ActionResult = { ok?: string; error?: string } | null;

/** 包一層表單：送出時顯示處理中，完成後顯示成功或錯誤訊息 */
export function ActionForm({
  action,
  children,
  className,
  style,
  confirmText,
}: {
  action: (prev: ActionResult, form: FormData) => Promise<ActionResult>;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  confirmText?: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  return (
    <form
      action={formAction}
      className={className}
      style={{ ...style, opacity: pending ? 0.6 : 1 }}
      onSubmit={(e) => {
        if (confirmText && !confirm(confirmText)) e.preventDefault();
      }}
    >
      {children}
      {state?.error && <span className="small" style={{ color: "var(--critical-text)" }}>{state.error}</span>}
      {state?.ok && !pending && <span className="small" style={{ color: "var(--good-text)" }}>{state.ok}</span>}
    </form>
  );
}
