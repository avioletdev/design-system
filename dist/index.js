import {
  clay,
  colors,
  fontFamily,
  fontSize,
  fontWeight,
  getSemanticColors,
  ocean,
  sage,
  semanticStyles
} from "./chunk-JJEPIRP6.js";

// src/components/buttons/Button.tsx
import React from "react";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var variantStyles = {
  primary: "bg-indigo-600 text-white shadow-indigo-200 hover:bg-indigo-700",
  secondary: "bg-white text-stone-700 border border-stone-200 shadow-stone-100 hover:bg-stone-50",
  danger: "bg-red-500 text-white shadow-red-100 hover:bg-red-600",
  ghost: "bg-transparent text-stone-500 shadow-none border-none hover:text-stone-800 hover:bg-transparent",
  save: "bg-emerald-600 text-white shadow-emerald-200 hover:bg-emerald-700",
  cancel: "bg-stone-200 text-stone-700 hover:bg-stone-300",
  success: "bg-emerald-500 text-white shadow-emerald-100"
};
var sizeStyles = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3 text-base",
  icon: "p-2"
};
var Button = React.forwardRef(({
  className,
  variant = "primary",
  size = "md",
  children,
  isLoading,
  leftIcon,
  rightIcon,
  ...props
}, ref) => /* @__PURE__ */ jsx(
  motion.button,
  {
    ref,
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.95 },
    className: twMerge(
      "relative inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-md",
      variantStyles[variant],
      sizeStyles[size],
      className
    ),
    disabled: isLoading || props.disabled,
    ...props,
    children: isLoading ? /* @__PURE__ */ jsx("div", { className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      leftIcon && /* @__PURE__ */ jsx("span", { className: "shrink-0", children: leftIcon }),
      children,
      rightIcon && /* @__PURE__ */ jsx("span", { className: "shrink-0", children: rightIcon })
    ] })
  }
));
Button.displayName = "Button";

// src/components/buttons/FloatingButton.tsx
import "react";
import { motion as motion2 } from "framer-motion";
import { clsx } from "clsx";
import { jsx as jsx2 } from "react/jsx-runtime";
var FloatingButton = ({
  children,
  onClick,
  className,
  variant = "primary",
  size = "md",
  position = "bottom-right"
}) => {
  const positionClasses2 = {
    "bottom-right": "fixed bottom-6 right-6",
    "bottom-left": "fixed bottom-6 left-6",
    "bottom-center": "fixed bottom-6 left-1/2 -translate-x-1/2"
  };
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-14 h-14",
    lg: "w-16 h-16"
  };
  const variantClasses = {
    primary: "bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700",
    secondary: "bg-white text-stone-700 shadow-lg border border-stone-200 hover:bg-stone-50"
  };
  return /* @__PURE__ */ jsx2(
    motion2.button,
    {
      whileHover: { scale: 1.1 },
      whileTap: { scale: 0.95 },
      onClick,
      className: clsx(
        "rounded-full flex items-center justify-center transition-colors z-40",
        positionClasses2[position],
        sizeClasses[size],
        variantClasses[variant],
        className
      ),
      children
    }
  );
};

// src/components/inputs/Input.tsx
import React3, { useState, useEffect } from "react";
import { clsx as clsx2 } from "clsx";
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
var Input = React3.forwardRef(
  ({ label, error: externalError, leftIcon, className, required, validate, onChange, ...props }, ref) => {
    const [internalError, setInternalError] = useState();
    const error = externalError || internalError;
    const handleChange = (e) => {
      const value = e.target.value;
      if (required && !value) {
        setInternalError("This field is required");
      } else if (validate) {
        const validationError = validate(value);
        setInternalError(validationError);
      } else {
        setInternalError(void 0);
      }
      onChange?.(e);
    };
    useEffect(() => {
      if (externalError) setInternalError(void 0);
    }, [externalError]);
    return /* @__PURE__ */ jsxs2("div", { className: "relative", children: [
      label && /* @__PURE__ */ jsxs2("label", { className: "block text-sm font-medium text-stone-700 mb-1.5", children: [
        label,
        required && /* @__PURE__ */ jsx3("span", { className: "text-red-500 ml-1", children: "*" })
      ] }),
      /* @__PURE__ */ jsxs2("div", { className: "relative", children: [
        leftIcon && /* @__PURE__ */ jsx3("div", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-stone-400", children: leftIcon }),
        /* @__PURE__ */ jsx3(
          "input",
          {
            ref,
            className: clsx2(
              "w-full px-3 py-2 border rounded-lg outline-none transition-all",
              "focus:ring-2 focus:ring-offset-0",
              error ? "border-red-300 focus:border-red-500 focus:ring-red-200" : "border-stone-300 focus:border-indigo-500 focus:ring-indigo-200",
              leftIcon && "pl-10",
              className
            ),
            onChange: handleChange,
            ...props
          }
        ),
        error && /* @__PURE__ */ jsx3("div", { className: "absolute left-0 top-full mt-1 text-xs text-red-600 font-medium", children: error })
      ] })
    ] });
  }
);
Input.displayName = "Input";

// src/components/inputs/Select.tsx
import React4, { useState as useState2, useEffect as useEffect2 } from "react";
import { clsx as clsx3 } from "clsx";
import { ChevronDown } from "lucide-react";
import { jsx as jsx4, jsxs as jsxs3 } from "react/jsx-runtime";
var Select = React4.forwardRef(
  ({ label, error: externalError, options, children, className, required, validate, onChange, ...props }, ref) => {
    const [internalError, setInternalError] = useState2();
    const error = externalError || internalError;
    const handleChange = (e) => {
      const value = e.target.value;
      if (required && !value) {
        setInternalError("This field is required");
      } else if (validate) {
        setInternalError(validate(value));
      } else {
        setInternalError(void 0);
      }
      onChange?.(e);
    };
    useEffect2(() => {
      if (externalError) setInternalError(void 0);
    }, [externalError]);
    return /* @__PURE__ */ jsxs3("div", { className: "relative", children: [
      label && /* @__PURE__ */ jsxs3("label", { className: "block text-sm font-medium text-stone-700 mb-1.5", children: [
        label,
        required && /* @__PURE__ */ jsx4("span", { className: "text-red-500 ml-1", children: "*" })
      ] }),
      /* @__PURE__ */ jsxs3("div", { className: "relative", children: [
        /* @__PURE__ */ jsx4(
          "select",
          {
            ref,
            className: clsx3(
              "w-full px-3 py-2 pr-10 border rounded-lg outline-none transition-all appearance-none",
              "focus:ring-2 focus:ring-offset-0",
              error ? "border-red-300 focus:border-red-500 focus:ring-red-200" : "border-stone-300 focus:border-indigo-500 focus:ring-indigo-200",
              className
            ),
            onChange: handleChange,
            ...props,
            children: options ? options.map((opt) => /* @__PURE__ */ jsx4("option", { value: opt.value, children: opt.label }, opt.value)) : children
          }
        ),
        /* @__PURE__ */ jsx4(
          ChevronDown,
          {
            size: 16,
            className: "absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
          }
        ),
        error && /* @__PURE__ */ jsx4("div", { className: "absolute left-0 top-full mt-1 text-xs text-red-600 font-medium", children: error })
      ] })
    ] });
  }
);
Select.displayName = "Select";

// src/components/inputs/Toggle.tsx
import "react";
import { clsx as clsx4 } from "clsx";
import { jsx as jsx5, jsxs as jsxs4 } from "react/jsx-runtime";
var Toggle = ({
  label,
  checked,
  onChange,
  disabled,
  iconMode
}) => {
  if (iconMode) {
    return /* @__PURE__ */ jsx5(
      "button",
      {
        type: "button",
        onClick: () => !disabled && onChange(!checked),
        disabled,
        className: clsx4(
          "relative p-1 rounded-lg transition-all",
          "flex items-center justify-center",
          disabled && "opacity-50 cursor-not-allowed",
          checked ? "bg-indigo-100 text-indigo-600" : "bg-stone-100 text-stone-400 hover:bg-stone-200 hover:text-stone-600"
        ),
        children: checked ? iconMode.checkedIcon : iconMode.uncheckedIcon
      }
    );
  }
  return /* @__PURE__ */ jsxs4("label", { className: clsx4(
    "flex items-center gap-3 group",
    disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
  ), children: [
    /* @__PURE__ */ jsxs4("div", { className: "relative", children: [
      /* @__PURE__ */ jsx5(
        "input",
        {
          type: "checkbox",
          checked,
          onChange: (e) => onChange(e.target.checked),
          disabled,
          className: "sr-only peer"
        }
      ),
      /* @__PURE__ */ jsx5("div", { className: clsx4(
        "w-11 h-6 rounded-full transition-colors",
        "peer-checked:bg-indigo-600 bg-stone-200",
        disabled && "cursor-not-allowed"
      ), children: /* @__PURE__ */ jsx5("div", { className: clsx4(
        "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform",
        checked && "translate-x-5"
      ) }) })
    ] }),
    label && /* @__PURE__ */ jsx5("span", { className: clsx4(
      "text-sm font-medium text-stone-700",
      !disabled && "group-hover:text-stone-900"
    ), children: label })
  ] });
};

// src/components/inputs/Textarea.tsx
import React6 from "react";
import { clsx as clsx5 } from "clsx";
import { jsx as jsx6, jsxs as jsxs5 } from "react/jsx-runtime";
var Textarea = React6.forwardRef(
  ({ label, error, className, required, ...props }, ref) => {
    return /* @__PURE__ */ jsxs5("div", { className: "relative", children: [
      label && /* @__PURE__ */ jsxs5("label", { className: "block text-sm font-medium text-stone-700 mb-1.5", children: [
        label,
        required && /* @__PURE__ */ jsx6("span", { className: "text-red-500 ml-1", children: "*" })
      ] }),
      /* @__PURE__ */ jsx6(
        "textarea",
        {
          ref,
          className: clsx5(
            "w-full px-3 py-2 border rounded-lg outline-none transition-all resize-none",
            "focus:ring-2 focus:ring-offset-0",
            error ? "border-red-300 focus:border-red-500 focus:ring-red-200" : "border-stone-300 focus:border-indigo-500 focus:ring-indigo-200",
            className
          ),
          ...props
        }
      ),
      error && /* @__PURE__ */ jsx6("div", { className: "absolute left-0 top-full mt-1 text-xs text-red-600 font-medium", children: error })
    ] });
  }
);
Textarea.displayName = "Textarea";

// src/components/inputs/Slider.tsx
import "react";
import { clsx as clsx6 } from "clsx";
import { jsx as jsx7, jsxs as jsxs6 } from "react/jsx-runtime";
var Slider = ({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  showValue = true,
  unit = "",
  formatValue,
  disabled = false
}) => {
  const displayValue = formatValue ? formatValue(value) : `${value}${unit}`;
  return /* @__PURE__ */ jsxs6("div", { className: "w-full", children: [
    label && /* @__PURE__ */ jsxs6("div", { className: "flex justify-between items-center mb-2", children: [
      /* @__PURE__ */ jsx7("label", { className: clsx6(
        "text-xs font-bold",
        disabled ? "text-stone-400" : "text-stone-500"
      ), children: label }),
      showValue && /* @__PURE__ */ jsx7("span", { className: clsx6(
        "text-xs font-bold",
        disabled ? "text-stone-400" : "text-indigo-600"
      ), children: displayValue })
    ] }),
    /* @__PURE__ */ jsx7(
      "input",
      {
        type: "range",
        min,
        max,
        step,
        value,
        onChange: (e) => onChange(Number(e.target.value)),
        disabled,
        className: clsx6(
          "w-full h-2 bg-stone-200 rounded-lg appearance-none transition-opacity",
          disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
          // Webkit (Chrome, Safari, Edge)
          "[&::-webkit-slider-thumb]:appearance-none",
          "[&::-webkit-slider-thumb]:w-4",
          "[&::-webkit-slider-thumb]:h-4",
          "[&::-webkit-slider-thumb]:rounded-full",
          "[&::-webkit-slider-thumb]:bg-indigo-600",
          "[&::-webkit-slider-thumb]:transition-colors",
          !disabled && "[&::-webkit-slider-thumb]:cursor-pointer",
          !disabled && "[&::-webkit-slider-thumb]:hover:bg-indigo-700",
          // Firefox
          "[&::-moz-range-thumb]:w-4",
          "[&::-moz-range-thumb]:h-4",
          "[&::-moz-range-thumb]:rounded-full",
          "[&::-moz-range-thumb]:bg-indigo-600",
          "[&::-moz-range-thumb]:border-0",
          "[&::-moz-range-thumb]:transition-colors",
          !disabled && "[&::-moz-range-thumb]:cursor-pointer",
          !disabled && "[&::-moz-range-thumb]:hover:bg-indigo-700"
        )
      }
    )
  ] });
};

// src/components/inputs/Tag.tsx
import "react";
import { clsx as clsx7 } from "clsx";
import { jsx as jsx8, jsxs as jsxs7 } from "react/jsx-runtime";
var sizeStyles2 = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-xs",
  lg: "px-3 py-1.5 text-sm"
};
var Tag = ({
  children,
  color = "stone",
  icon,
  size = "md",
  className,
  onClick
}) => {
  const style = semanticStyles[color];
  return /* @__PURE__ */ jsxs7(
    "span",
    {
      onClick,
      className: clsx7(
        "inline-flex items-center gap-1.5 rounded-full font-medium transition-colors",
        style.bg,
        style.text,
        sizeStyles2[size],
        onClick && "cursor-pointer hover:opacity-80",
        className
      ),
      children: [
        icon && /* @__PURE__ */ jsx8("span", { className: "shrink-0", children: icon }),
        children
      ]
    }
  );
};

// src/components/feedback/AlertBox.tsx
import "react";
import { clsx as clsx8 } from "clsx";
import { AlertTriangle, Info, CheckCircle, XCircle } from "lucide-react";
import { jsx as jsx9, jsxs as jsxs8 } from "react/jsx-runtime";
var variantConfig = {
  info: {
    container: "bg-indigo-50 border-indigo-200 text-indigo-900",
    icon: "text-indigo-600",
    defaultIcon: Info
  },
  success: {
    container: "bg-emerald-50 border-emerald-200 text-emerald-900",
    icon: "text-emerald-600",
    defaultIcon: CheckCircle
  },
  warning: {
    container: "bg-amber-50 border-amber-200 text-amber-900",
    icon: "text-amber-600",
    defaultIcon: AlertTriangle
  },
  danger: {
    container: "bg-red-50 border-red-200 text-red-900",
    icon: "text-red-600",
    defaultIcon: XCircle
  }
};
var AlertBox = ({
  variant = "info",
  title,
  children,
  className,
  icon,
  actions
}) => {
  const config = variantConfig[variant];
  const IconComponent = config.defaultIcon;
  return /* @__PURE__ */ jsxs8(
    "div",
    {
      className: clsx8(
        "flex gap-3 p-4 rounded-lg border",
        config.container,
        className
      ),
      role: "alert",
      children: [
        /* @__PURE__ */ jsx9("div", { className: clsx8("shrink-0 mt-0.5", config.icon), children: icon || /* @__PURE__ */ jsx9(IconComponent, { size: 20 }) }),
        /* @__PURE__ */ jsxs8("div", { className: "flex-1 min-w-0", children: [
          title && /* @__PURE__ */ jsx9("h4", { className: "text-sm font-bold mb-1", children: title }),
          /* @__PURE__ */ jsx9("div", { className: "text-sm", children }),
          actions && /* @__PURE__ */ jsx9("div", { className: "flex gap-2 mt-3", children: actions })
        ] })
      ]
    }
  );
};
var InfoAlert = (props) => /* @__PURE__ */ jsx9(AlertBox, { variant: "info", ...props });
var SuccessAlert = (props) => /* @__PURE__ */ jsx9(AlertBox, { variant: "success", ...props });
var WarningAlert = (props) => /* @__PURE__ */ jsx9(AlertBox, { variant: "warning", ...props });
var DangerAlert = (props) => /* @__PURE__ */ jsx9(AlertBox, { variant: "danger", ...props });

// src/components/feedback/Tooltip.tsx
import { useState as useState3, useRef, useEffect as useEffect3 } from "react";
import { createPortal } from "react-dom";
import { clsx as clsx9 } from "clsx";
import { Fragment as Fragment2, jsx as jsx10, jsxs as jsxs9 } from "react/jsx-runtime";
var Tooltip = ({
  children,
  content,
  position = "top",
  delay = 200,
  className
}) => {
  const [isVisible, setIsVisible] = useState3(false);
  const [coords, setCoords] = useState3({ x: 0, y: 0 });
  const triggerRef = useRef(null);
  const timeoutRef = useRef(null);
  const showTooltip = () => {
    timeoutRef.current = setTimeout(() => {
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        const scrollX = window.scrollX;
        const scrollY = window.scrollY;
        let x = rect.left + scrollX + rect.width / 2;
        let y = rect.top + scrollY;
        switch (position) {
          case "bottom":
            y = rect.bottom + scrollY + 8;
            break;
          case "left":
            x = rect.left + scrollX - 8;
            y = rect.top + scrollY + rect.height / 2;
            break;
          case "right":
            x = rect.right + scrollX + 8;
            y = rect.top + scrollY + rect.height / 2;
            break;
          default:
            y = rect.top + scrollY - 8;
        }
        setCoords({ x, y });
      }
      setIsVisible(true);
    }, delay);
  };
  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };
  useEffect3(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
  const tooltipClasses = clsx9(
    "fixed z-[9999] px-3 py-2 rounded-lg shadow-xl border",
    "bg-stone-800 text-white text-sm",
    "animate-in fade-in zoom-in-95 duration-100",
    position === "top" && "-translate-x-1/2 -translate-y-full",
    position === "bottom" && "-translate-x-1/2",
    position === "left" && "-translate-x-full -translate-y-1/2",
    position === "right" && "-translate-y-1/2",
    className
  );
  return /* @__PURE__ */ jsxs9(Fragment2, { children: [
    /* @__PURE__ */ jsx10(
      "div",
      {
        ref: triggerRef,
        onMouseEnter: showTooltip,
        onMouseLeave: hideTooltip,
        onFocus: showTooltip,
        onBlur: hideTooltip,
        className: "inline-block",
        children
      }
    ),
    isVisible && createPortal(
      /* @__PURE__ */ jsx10(
        "div",
        {
          className: tooltipClasses,
          style: { left: coords.x, top: coords.y },
          role: "tooltip",
          children: content
        }
      ),
      document.body
    )
  ] });
};

// src/components/feedback/Toast.tsx
import "react";
import { motion as motion3, AnimatePresence } from "framer-motion";
import { clsx as clsx10 } from "clsx";
import { X, CheckCircle as CheckCircle2, AlertTriangle as AlertTriangle2, Info as Info2, XCircle as XCircle2 } from "lucide-react";
import { jsx as jsx11, jsxs as jsxs10 } from "react/jsx-runtime";
var variantConfig2 = {
  info: { icon: Info2, bg: "bg-indigo-50", text: "text-indigo-800", iconColor: "text-indigo-500" },
  success: { icon: CheckCircle2, bg: "bg-emerald-50", text: "text-emerald-800", iconColor: "text-emerald-500" },
  warning: { icon: AlertTriangle2, bg: "bg-amber-50", text: "text-amber-800", iconColor: "text-amber-500" },
  error: { icon: XCircle2, bg: "bg-red-50", text: "text-red-800", iconColor: "text-red-500" }
};
var Toast = ({ toast, onDismiss }) => {
  const config = variantConfig2[toast.variant || "info"];
  const IconComponent = config.icon;
  return /* @__PURE__ */ jsxs10(
    motion3.div,
    {
      initial: { opacity: 0, y: -20, scale: 0.95 },
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: { opacity: 0, y: -20, scale: 0.95 },
      className: clsx10(
        "flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border",
        config.bg,
        config.text
      ),
      children: [
        /* @__PURE__ */ jsx11(IconComponent, { size: 18, className: config.iconColor }),
        /* @__PURE__ */ jsx11("span", { className: "flex-1 text-sm font-medium", children: toast.message }),
        /* @__PURE__ */ jsx11(
          "button",
          {
            onClick: () => onDismiss(toast.id),
            className: "p-1 hover:bg-white/50 rounded transition-colors",
            children: /* @__PURE__ */ jsx11(X, { size: 14 })
          }
        )
      ]
    }
  );
};
var positionClasses = {
  "top-right": "fixed top-4 right-4",
  "top-center": "fixed top-4 left-1/2 -translate-x-1/2",
  "bottom-right": "fixed bottom-4 right-4",
  "bottom-center": "fixed bottom-4 left-1/2 -translate-x-1/2"
};
var ToastContainer = ({
  toasts,
  onDismiss,
  position = "top-right"
}) => {
  return /* @__PURE__ */ jsx11("div", { className: clsx10("z-[100] flex flex-col gap-2", positionClasses[position]), children: /* @__PURE__ */ jsx11(AnimatePresence, { children: toasts.map((toast) => /* @__PURE__ */ jsx11(Toast, { toast, onDismiss }, toast.id)) }) });
};

// src/components/layout/Modal.tsx
import { useEffect as useEffect4 } from "react";
import { clsx as clsx11 } from "clsx";
import { jsx as jsx12 } from "react/jsx-runtime";
var Modal = ({
  onClose,
  children,
  className,
  overlayClassName,
  fullScreenMobile = true
}) => {
  useEffect4(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  return /* @__PURE__ */ jsx12(
    "div",
    {
      className: clsx11(
        "fixed inset-0 bg-stone-900/40 flex items-center justify-center backdrop-blur-sm animate-in fade-in zoom-in duration-200",
        fullScreenMobile ? "p-0 md:p-4" : "p-4",
        overlayClassName || "z-50"
      ),
      onClick: handleOverlayClick,
      children: /* @__PURE__ */ jsx12(
        "div",
        {
          className: clsx11(
            "bg-white shadow-2xl w-full overflow-hidden flex flex-col",
            fullScreenMobile ? "h-full md:h-auto md:max-h-[90vh] rounded-none md:rounded-2xl" : "max-h-[90vh] rounded-2xl",
            className || "max-w-lg"
          ),
          children
        }
      )
    }
  );
};

// src/components/layout/ConfirmDialog.tsx
import "react";
import { AnimatePresence as AnimatePresence2, motion as motion4 } from "framer-motion";
import { AlertTriangle as AlertTriangle3, Info as Info3, CheckCircle as CheckCircle3 } from "lucide-react";
import { clsx as clsx12 } from "clsx";
import { jsx as jsx13, jsxs as jsxs11 } from "react/jsx-runtime";
var variantConfig3 = {
  info: { icon: Info3, color: "indigo", bg: "bg-indigo-50 border-indigo-100" },
  warning: { icon: AlertTriangle3, color: "amber", bg: "bg-amber-50 border-amber-100" },
  danger: { icon: AlertTriangle3, color: "red", bg: "bg-red-50 border-red-100" },
  success: { icon: CheckCircle3, color: "emerald", bg: "bg-emerald-50 border-emerald-100" }
};
var ConfirmDialog = ({
  open,
  variant = "info",
  title,
  message,
  confirmText = "OK",
  cancelText = "Cancel",
  onConfirm,
  onCancel
}) => {
  const config = variantConfig3[variant];
  const Icon = config.icon;
  return /* @__PURE__ */ jsx13(AnimatePresence2, { children: open && /* @__PURE__ */ jsx13("div", { className: "fixed inset-0 z-[200] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm", children: /* @__PURE__ */ jsxs11(
    motion4.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 },
      className: "bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden",
      children: [
        /* @__PURE__ */ jsxs11("div", { className: clsx12("p-6 flex flex-col items-center text-center", config.bg), children: [
          /* @__PURE__ */ jsx13("div", { className: "mb-4 bg-white p-3 rounded-xl shadow-sm", children: /* @__PURE__ */ jsx13(Icon, { size: 32, className: `text-${config.color}-500` }) }),
          /* @__PURE__ */ jsx13("h3", { className: "text-xl font-bold text-stone-900 mb-2", children: title }),
          /* @__PURE__ */ jsx13("p", { className: "text-stone-600", children: message })
        ] }),
        /* @__PURE__ */ jsxs11("div", { className: "p-4 bg-white border-t border-stone-100 flex gap-3 justify-center", children: [
          /* @__PURE__ */ jsx13(Button, { variant: "ghost", onClick: onCancel, className: "flex-1", children: cancelText }),
          /* @__PURE__ */ jsx13(
            Button,
            {
              variant: variant === "danger" ? "danger" : "primary",
              onClick: onConfirm,
              className: "flex-1",
              children: confirmText
            }
          )
        ] })
      ]
    }
  ) }) });
};

// src/components/layout/PromptDialog.tsx
import { useState as useState4, useEffect as useEffect5 } from "react";
import { AnimatePresence as AnimatePresence3, motion as motion5 } from "framer-motion";
import { Info as Info4 } from "lucide-react";
import { jsx as jsx14, jsxs as jsxs12 } from "react/jsx-runtime";
var PromptDialog = ({
  open,
  title,
  message,
  placeholder,
  defaultValue = "",
  confirmText = "OK",
  cancelText = "Cancel",
  onConfirm,
  onCancel
}) => {
  const [value, setValue] = useState4(defaultValue);
  useEffect5(() => {
    if (open) {
      setValue(defaultValue);
    }
  }, [open, defaultValue]);
  const handleConfirm = () => {
    onConfirm(value);
    setValue("");
  };
  const handleCancel = () => {
    onCancel();
    setValue("");
  };
  return /* @__PURE__ */ jsx14(AnimatePresence3, { children: open && /* @__PURE__ */ jsx14("div", { className: "fixed inset-0 z-[200] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm", children: /* @__PURE__ */ jsxs12(
    motion5.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 },
      className: "bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden",
      children: [
        /* @__PURE__ */ jsxs12("div", { className: "p-6 flex flex-col items-center text-center bg-indigo-50 border-b border-indigo-100", children: [
          /* @__PURE__ */ jsx14("div", { className: "mb-4 bg-white p-3 rounded-xl shadow-sm", children: /* @__PURE__ */ jsx14(Info4, { size: 32, className: "text-indigo-500" }) }),
          /* @__PURE__ */ jsx14("h3", { className: "text-xl font-bold text-stone-900 mb-2", children: title }),
          /* @__PURE__ */ jsx14("p", { className: "text-stone-600", children: message }),
          /* @__PURE__ */ jsx14(
            "input",
            {
              type: "text",
              value,
              onChange: (e) => setValue(e.target.value),
              placeholder,
              className: "mt-4 w-full px-4 py-2 border-2 border-indigo-200 rounded-lg outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100",
              autoFocus: true,
              onKeyDown: (e) => {
                if (e.key === "Enter") handleConfirm();
                if (e.key === "Escape") handleCancel();
              }
            }
          )
        ] }),
        /* @__PURE__ */ jsxs12("div", { className: "p-4 bg-white flex gap-3 justify-center", children: [
          /* @__PURE__ */ jsx14(Button, { variant: "ghost", onClick: handleCancel, className: "flex-1", children: cancelText }),
          /* @__PURE__ */ jsx14(Button, { variant: "primary", onClick: handleConfirm, className: "flex-1", children: confirmText })
        ] })
      ]
    }
  ) }) });
};

// src/components/cards/BaseCard.tsx
import "react";
import { clsx as clsx13 } from "clsx";
import { jsx as jsx15 } from "react/jsx-runtime";
var paddingStyles = {
  none: "",
  sm: "p-3",
  md: "p-4",
  lg: "p-6"
};
var BaseCard = ({
  children,
  className,
  active,
  onClick,
  padding = "md"
}) => /* @__PURE__ */ jsx15(
  "div",
  {
    className: clsx13(
      "bg-white rounded-2xl border shadow-lg transition-shadow",
      active ? "border-indigo-500 ring-4 ring-indigo-500/10" : "border-stone-100",
      onClick && "cursor-pointer hover:shadow-xl",
      paddingStyles[padding],
      className
    ),
    onClick,
    children
  }
);

// src/components/cards/StackCard.tsx
import "react";
import { motion as motion6 } from "framer-motion";
import { clsx as clsx14 } from "clsx";
import { jsx as jsx16 } from "react/jsx-runtime";
var StackCard = ({
  children,
  className,
  rotation = 0,
  offsetX = 0,
  zIndex = 0,
  height,
  isExpanded,
  active,
  onClick
}) => /* @__PURE__ */ jsx16(
  motion6.div,
  {
    layout: true,
    animate: {
      rotate: isExpanded ? rotation : rotation / 2,
      x: isExpanded ? offsetX : 0,
      scale: isExpanded ? 1 : 0.98
    },
    transition: { type: "spring", stiffness: 200, damping: 25 },
    className: clsx14(
      "bg-white rounded-3xl border shadow-2xl cursor-pointer transition-shadow",
      active ? "border-indigo-500 ring-4 ring-indigo-500/10" : "border-stone-100",
      isExpanded ? "hover:shadow-indigo-500/10" : "hover:brightness-95",
      className
    ),
    style: { zIndex, height },
    onClick,
    children
  }
);

// src/components/navigation/NavBar.tsx
import "react";
import { clsx as clsx15 } from "clsx";
import { jsx as jsx17, jsxs as jsxs13 } from "react/jsx-runtime";
var NavBar = ({
  items,
  activeId,
  onNavigate,
  className,
  orientation = "horizontal"
}) => /* @__PURE__ */ jsx17("nav", { className: clsx15(
  "flex gap-1",
  orientation === "vertical" && "flex-col",
  className
), children: items.map((item) => /* @__PURE__ */ jsxs13(
  "button",
  {
    onClick: () => onNavigate(item),
    className: clsx15(
      "flex items-center gap-2 px-4 py-2 rounded-lg transition-colors",
      activeId === item.id ? "bg-indigo-100 text-indigo-700" : "text-stone-600 hover:bg-stone-100"
    ),
    children: [
      item.icon,
      /* @__PURE__ */ jsx17("span", { className: "text-sm font-medium", children: item.label })
    ]
  },
  item.id
)) });

// src/components/navigation/UserMenu.tsx
import { useState as useState5, useRef as useRef2, useEffect as useEffect6 } from "react";
import { motion as motion7, AnimatePresence as AnimatePresence4 } from "framer-motion";
import { clsx as clsx16 } from "clsx";
import { jsx as jsx18, jsxs as jsxs14 } from "react/jsx-runtime";
var UserMenu = ({
  name,
  email,
  avatarUrl,
  actions,
  stats,
  className
}) => {
  const [isOpen, setIsOpen] = useState5(false);
  const menuRef = useRef2(null);
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  useEffect6(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return /* @__PURE__ */ jsxs14("div", { ref: menuRef, className: clsx16("relative", className), children: [
    /* @__PURE__ */ jsx18(
      "button",
      {
        onClick: () => setIsOpen(!isOpen),
        className: "flex items-center gap-2 p-1 rounded-full hover:bg-stone-100 transition-colors",
        children: avatarUrl ? /* @__PURE__ */ jsx18(
          "img",
          {
            src: avatarUrl,
            alt: name,
            className: "w-8 h-8 rounded-full object-cover"
          }
        ) : /* @__PURE__ */ jsx18("div", { className: "w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold", children: initials })
      }
    ),
    /* @__PURE__ */ jsx18(AnimatePresence4, { children: isOpen && /* @__PURE__ */ jsxs14(
      motion7.div,
      {
        initial: { opacity: 0, scale: 0.95, y: -10 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.95, y: -10 },
        className: "absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-stone-200 overflow-hidden z-50",
        children: [
          /* @__PURE__ */ jsxs14("div", { className: "p-4 bg-gradient-to-br from-indigo-50 to-white border-b border-stone-100", children: [
            /* @__PURE__ */ jsx18("p", { className: "font-bold text-stone-900", children: name }),
            email && /* @__PURE__ */ jsx18("p", { className: "text-xs text-stone-500", children: email })
          ] }),
          stats && /* @__PURE__ */ jsx18("div", { className: "p-3 border-b border-stone-100", children: stats }),
          /* @__PURE__ */ jsx18("div", { className: "p-2", children: actions.map((action) => /* @__PURE__ */ jsxs14(
            "button",
            {
              onClick: () => {
                action.onClick();
                setIsOpen(false);
              },
              className: clsx16(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm",
                action.variant === "danger" ? "text-red-600 hover:bg-red-50" : "text-stone-700 hover:bg-stone-100"
              ),
              children: [
                action.icon,
                /* @__PURE__ */ jsx18("span", { className: "font-medium", children: action.label })
              ]
            },
            action.id
          )) })
        ]
      }
    ) })
  ] });
};

// src/components/skeletons/Skeleton.tsx
import "react";
import { clsx as clsx17 } from "clsx";
import { jsx as jsx19 } from "react/jsx-runtime";
var Skeleton = ({ className, ...props }) => {
  return /* @__PURE__ */ jsx19(
    "div",
    {
      className: clsx17("animate-pulse rounded-md bg-stone-200/80", className),
      ...props
    }
  );
};

// src/tokens/animations.ts
var keyframes = {
  shimmer: {
    "0%": { transform: "translateX(-100%)" },
    "100%": { transform: "translateX(100%)" }
  },
  bounceSprng: {
    "0%": { transform: "scale(1)" },
    "30%": { transform: "scale(1.15)" },
    "50%": { transform: "scale(0.95)" },
    "70%": { transform: "scale(1.05)" },
    "100%": { transform: "scale(1)" }
  },
  fadeIn: {
    "0%": { opacity: "0" },
    "100%": { opacity: "1" }
  },
  slideUp: {
    "0%": { transform: "translateY(10px)", opacity: "0" },
    "100%": { transform: "translateY(0)", opacity: "1" }
  }
};
var animations = {
  shimmer: "shimmer 1.5s ease-in-out",
  bounceSpring: "bounceSpring 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  fadeIn: "fadeIn 0.2s ease-out",
  slideUp: "slideUp 0.2s ease-out"
};
var motionVariants = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  },
  slideUp: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 10 }
  },
  scale: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 }
  }
};
export {
  AlertBox,
  BaseCard,
  Button,
  ConfirmDialog,
  DangerAlert,
  FloatingButton,
  InfoAlert,
  Input,
  Modal,
  NavBar,
  PromptDialog,
  Select,
  Skeleton,
  Slider,
  StackCard,
  SuccessAlert,
  Tag,
  Textarea,
  Toast,
  ToastContainer,
  Toggle,
  Tooltip,
  UserMenu,
  WarningAlert,
  animations,
  clay,
  colors,
  fontFamily,
  fontSize,
  fontWeight,
  getSemanticColors,
  keyframes,
  motionVariants,
  ocean,
  sage,
  semanticStyles
};
//# sourceMappingURL=index.js.map