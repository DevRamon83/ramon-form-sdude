import { j as l, v as ye, g as ke, p as Oe, f as Re } from "./validTypes-BIzwwAsG.js";
import { useMemo as C, useState as J, useRef as $e } from "react";
const ge = ({ dataField: e }) => {
  const n = e.state || {}, t = e.handlers || {}, { options: s, required: o, type: r, title: i, name: a } = e.config, { value: c } = n, { onChange: u, onBlur: d, onFocus: p, onKeyDown: f } = t, h = u || (() => {
  }), y = d || (() => {
  }), g = p || (() => {
  }), x = f || (() => {
  }), T = r === "checkbox" && s.ids.length === 1 ? o : null, F = r === "radio" ? o : T;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    i && /* @__PURE__ */ l.jsx("div", { className: "", children: i }),
    s.ids.map((N, se) => /* @__PURE__ */ l.jsxs("div", { children: [
      /* @__PURE__ */ l.jsx(
        "input",
        {
          type: r,
          id: N,
          required: F,
          name: a,
          checked: r === "checkbox" ? c[N] : c === N,
          onBlur: y,
          onFocus: g,
          onKeyDown: x,
          onChange: h,
          value: N
        }
      ),
      /* @__PURE__ */ l.jsx("label", { htmlFor: N, children: s.labels[se] })
    ] }, N))
  ] });
}, Fe = `
  💡 MULTIPLE INPUTS: 
  
    Add all your configuration objects to the "logicArray" before calling the hook. 
    Example: const logicArray = [username, password, email];
     `, Ee = `
  💡 DYNAMIC RENDERING: 
  
     Use Object.values(fields).map() in your JSX 
     to render the entire form automatically without manual placement.
     
     {Object.values(fields).map((field, index) => (
        <TextInput key={index} dataField={field} />
     ))}
     `, Ne = `
  📊 DATA ACCESS: HOW TO RETRIEVE YOUR STATES
  
  To access the synchronized state of any 'controlled' input, 
  use the following path pattern:
  [category].[id].states.value
  
  Categories available: fields, groups, selects, textareas.

  Example:
  const { fields, groups, selects, textareas } = useRamonForms(logicArray);
  
  // Accessing the real-time value of the 'username' field:
  console.log(fields.username.states.value); 
`, I = () => {
  console.group(
    "%c 💡 SDUDE PROFESSIONAL TIPS ",
    "background: #FF9800; color: white; padding: 2px; border-radius: 2px;"
  ), console.groupCollapsed(
    "%c1) Handling Multiple Inputs",
    "color: #2196F3; font-weight: bold;"
  ), console.log(`%c${Fe}`, "color: #555; font-family: monospace;"), console.groupEnd(), console.groupCollapsed(
    "%c2) Dynamic Form Generation (Mapping)",
    "color: #2196F3; font-weight: bold;"
  ), console.log(`%c${Ee}`, "color: #555; font-family: monospace;"), console.groupEnd(), console.groupCollapsed(
    "%c3) Data Access & State Retrieval",
    "color: #2196F3; font-weight: bold;"
  ), console.log(`%c${Ne}`, "color: #555; font-family: monospace;"), console.groupEnd(), console.groupEnd();
}, v = `
       required: true,      // Optional: Set to 'true' to make this field mandatory (remove if not needed)
       onChange: yourFunc,  // Optional: Event handler function, set to 'true' for a controlled input, or remove/set to 'false' for uncontrolled
       onBlur: yourFunc,    // Optional: Event handler function (remove if not needed)
       onKeyDown: yourFunc, // Optional: Event handler function (remove if not needed)
       onFocus: yourFunc,   // Optional: Event handler function (remove if not needed)
`, qe = `{
      options: {
      ids: ["music", "movie", "fitness"],       // required: Ids must be unique
      labels: ["music", "movie", "fitness"],    // required: Labels and ids must be aligned
        },
      type: "checkbox",                         // Required: Defines a checkbox input
      title: "What are your hobbies?",          // Optional: The title of your checkbox
      name: "hobbies",                          // Required: This name becomes the key in the 'groups' object ${v}
      }`, Ae = `{
       id: "myDateField",           // Required: This ID becomes the key in the 'fields' object
       type: "date",                // Required: Defines a date input
       label: "Date",               // Optional: UI label (remove if not needed)
       min: "2024-01-01",           // Optional: Format YYYY-MM-DD
       max: "2025-12-31",           // Optional: Format YYYY-MM-DD
       step: 1,                     // Optional: Interval in days (e.g., "7" for weekly) ${v}
       }`, Ue = `{
       id: "myDateTimeField",       // Required: This ID becomes the key in the 'fields' object
       type: "datetime-local",      // Required: Defines a datetime-local input
       label: "Date and Time",      // Optional: UI label (remove if not needed)
       min: "2024-01-01T00:00",     // Format: YYYY-MM-DDTHH:mm (The 'T' is mandatory)
       max: "2025-12-31T23:59",     // Format: YYYY-MM-DDTHH:mm
       step: 60,                    // Unit: SECONDS. 60 = 1 minute (default), 3600 = 1 hour, 1 = allow seconds ${v}
       }`, Be = `{
       id: "myEmailField",                // Required: This ID becomes the key in the 'fields' object
       type: "email",                     // Required: Defines an email input
       label: "Email",                    // Optional: UI label (remove if not needed)
       placeholder: "example@mail.com",   // Optional: Input placeholder ${v}
       }`, Me = `{
       id: "myNumField",                // Required: This ID becomes the key in the 'fields' object
       type: "number",                  // Required: Defines a number input
       label: "Choose a number",        // Optional: UI label (remove if not needed)
       placeholder: "Enter a number",   // Optional: Input placeholder
       min: 0,                          // Optional: Minimum value
       max: 100,                        // Optional: Maximum value
       step: 1,                         // Optional: Interval (e.g., "0.01" for decimals) ${v}
       }`, je = `{
       id: "myPasswordField",            // Required: This ID becomes the key in the 'fields' object
       type: "password",                 // Required: Defines a password input
       label: "Your Password",           // Optional: UI label
       placeholder: "Enter password",    // Optional: Input placeholder ${v}
       }`, Ve = `{
      options: {
      ids: ["music", "movie", "fitness"],       // required: Ids must be unique
      labels: ["music", "movie", "fitness"],    // required: Labels and ids must be aligned
        },
      type: "radio",                            // Required: Defines a radio input
      title: "What are your hobbies?",          // Optional: The title of your radio
      name: "hobbies",                          // Required: This name becomes the key in the 'groups' object ${v}
      }`, Le = `{
    id: "myAccount",                            // Required: This ID becomes the key in the 'selects' object
    type: "select",                             // Required: Defines a select input      
    options: ["teacher", "student"],            // Required: Must be unique among themselves
    labels: ["teacher", "student"],             // Required: Labels and options must be aligned
    label: "Choose account type",               // Optional: UI label (remove if not needed) ${v}
    }`, Pe = `{
       id: "myTelField",                 // Required: This ID becomes the key in the 'fields' object
       type: "tel",                      // Required: Defines a tel input
       label: "Your phone number",       // Optional: UI label (remove if not needed)
       placeholder: "+1 123 456 7890",   // Optional: Input placeholder ${v}
       }`, Ke = `{
       id: "myTextField",               // Required: This ID becomes the key in the 'fields' object
       type: "text",                    // Required: Defines a text input
       label: "Username",               // Optional: UI label (remove if not needed)
       placeholder: "Enter username",   // Optional: Input placeholder ${v}
       }`, Ge = `{
       id: "myTextareaField",       // Required: This ID becomes the key in the 'textareas' object
       type: "textarea",            // Required: Defines a textarea input
       label: "Write a message",    // Optional: UI label (remove if not needed)
       placeholder: "message",      // Optional: Input placeholder
       rows: 4,                     // Optional: Number of visible text lines
       cols: 50,                    // Optional: Number of average characters per line
       counterLabel: "Max Chars"    // Optional: UI label for counter
       maxChars: 500,               // Optional: Set a char limit and counter (Mutually exclusive with maxWords)
       maxWords: 100,               // Optional: Set a word limit and counter (Mutually exclusive with maxChars) ${v}
       }`, He = `{
      id: "myTimeField",           // Required: This ID becomes the key in the 'fields' object
      type: "time",                // Required: Defines a time input
      label: "Time",               // Optional: UI label
      min: "09:00",                // Format: HH:mm (24-hour clock)
      max: "18:00",                // Format: HH:mm
      step: 60,                    // Unit: SECONDS. 60 = 1 min (default), 3600 = 1 hour, 1 = allow seconds ${v}
      }`, Ye = `{
       id: "myUrlField",                    // Required: This ID becomes the key in the 'fields' object
       type: "url",                         // Required: Defines a URL input
       label: "Your Website",               // Optional: UI label
       placeholder: "https://example.com",  // Optional: Input placeholder (example format) ${v}
      }`, We = (e) => {
  switch (e) {
    case "myTextField":
      return { title: "TEXT INPUT CONFIGURATION", input: "TextInput" };
    case "myRadioGroup":
      return { title: "RADIO INPUT CONFIGURATION", input: "RadioInput" };
    case "myCheckboxGroup":
      return { title: "CHECKBOX INPUT CONFIGURATION", input: "CheckboxInput" };
    case "myDatetimeField":
      return {
        title: "DATETIME-LOCAL INPUT CONFIGURATION",
        input: "DateTimeInput"
      };
    case "myEmailField":
      return { title: "EMAIL INPUT CONFIGURATION", input: "EmailInput" };
    case "myNumberField":
      return { title: "NUMBER INPUT CONFIGURATION", input: "NumberInput" };
    case "myPasswordField":
      return { title: "PASSWORD INPUT CONFIGURATION", input: "PasswordInput" };
    case "mySelect":
      return { title: "SELECT INPUT CONFIGURATION", input: "SelectInput" };
    case "myTelField":
      return { title: "TEL INPUT CONFIGURATION", input: "TelInput" };
    case "myTextarea":
      return { title: "TEXTAREA INPUT CONFIGURATION", input: "TextareaInput" };
    case "myDateField":
      return { title: "Date INPUT CONFIGURATION", input: "DateInput" };
    case "myUrlField":
      return { title: "URL INPUT CONFIGURATION", input: "UrlInput" };
    case "myTimeField":
      return { title: "TIME INPUT CONFIGURATION", input: "TimeInput" };
  }
}, D = (e, n, t) => {
  const s = We(n);
  console.groupCollapsed(
    `%c 🚀 SDUDE QUICKSTART: ${s.title} `,
    "background: #2196F3; color: white; font-weight: bold; padding: 2px; border-radius: 2px;"
  );
  const o = `
  1) Create a "config.js" file in your project.
  2) Copy & Paste this boilerplate (adjust properties as needed):
            
     ${e}

  3) Group your objects into an array:
     const logicArray = [${n}];

  4) Initialize the Engine in your Component:
     const { ${t} } = useRamonForms(logicArray);

  5) Import and render the Component:
     <${s.input} dataField={ ${t}.${n}} />
  `;
  console.log(
    `%c${o}`,
    "color: #333; font-family: 'Courier New', monospace; line-height: 1.5; font-size: 12px;"
  ), console.groupEnd();
}, ze = () => `
${D(qe, "myCheckboxGroup", "groups")}
${I()}
`, Xe = () => `
${D(Ae, "myDateField", "fields")}
${I()}
`, _e = () => `
${D(Ue, "myDatetimeField", "fields")}
${I()}
`, Je = () => `
${D(Be, "myEmailField", "fields")}
${I()}
`, Qe = () => `
${D(Me, "myNumberField", "fields")}
${I()}
`, Ze = () => `
${D(je, "myPasswordField", "fields")}
${I()}
`, en = () => `
${D(Ve, "myRadioGroup", "groups")}
${I()}
`, nn = () => `
${D(Le, "mySelect", "selects")}
${I()}
`, tn = () => `
${D(Pe, "myTelField", "fields")}
${I()}
`, sn = () => `
${D(Ge, "myTextarea", "textareas")}
${I()}
`, on = () => `
${D(Ke, "myTextField", "fields")}
${I()}
`, rn = () => `
${D(He, "myTimeField", "fields")}
${I()}
`, an = () => `
${D(Ye, "myUrlField", "fields")}
${I()}
`, xe = {
  checkbox: ze,
  date: Xe,
  "dateTime-local": _e,
  email: Je,
  number: Qe,
  password: Ze,
  radio: en,
  select: nn,
  tel: tn,
  text: on,
  textarea: sn,
  time: rn,
  url: an
};
function w({ isAsync: e, dataField: n }) {
  if (e) return;
  const t = {
    border: "2px solid red",
    borderRadius: "5px",
    padding: "15px 25px 10px 25px",
    marginBottom: "20px"
  }, s = {
    backgroundColor: "black",
    display: "inline",
    color: "white",
    border: "1px solid black",
    padding: "5px 10px",
    margin: "0 5px 0 10px",
    fontWeight: "bold",
    borderRadius: "5px",
    cursor: "pointer"
  }, o = (r) => {
    r.preventDefault();
    const i = xe.text;
    i();
  };
  return /* @__PURE__ */ l.jsxs("div", { style: { ...t }, children: [
    /* @__PURE__ */ l.jsx("p", { children: '"Invalid Component Call: Reference not found. Note: This type of error usually occurs in one of three cases:' }),
    /* @__PURE__ */ l.jsxs("ol", { style: { textAlign: "left" }, children: [
      /* @__PURE__ */ l.jsxs("li", { children: [
        /* @__PURE__ */ l.jsx("strong", { children: "ID Mismatch" }),
        ": You are trying to call the input using a different ID than the one defined in your configuration object."
      ] }),
      /* @__PURE__ */ l.jsxs("li", { children: [
        /* @__PURE__ */ l.jsx("strong", { children: "Incorrect Destructuring" }),
        ": You are using the correct ID, but targeting the wrong logical group. For example, trying to render a select input using fields.myInput instead of selects.myInput."
      ] }),
      /* @__PURE__ */ l.jsxs("li", { children: [
        /* @__PURE__ */ l.jsx("strong", { children: "Invalid Type" }),
        `: You have assigned a non-existent type in the configuration object (e.g., a typo like type: 'selct' instead of 'select')."`
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("p", { children: [
      /* @__PURE__ */ l.jsxs("strong", { style: { color: "red" }, children: [
        /* @__PURE__ */ l.jsx("u", { children: "Need help with the configuration" }),
        "?"
      ] }),
      /* @__PURE__ */ l.jsx("span", { style: { ...s }, onClick: o, children: "Click here" }),
      "and check the console"
    ] })
  ] });
}
function ln({ dataField: e }) {
  const { id: n, type: t, name: s } = e.config, o = n || s, { callers: r, errorType: i } = e.errorData, a = r.length === 1, c = a ? "an error" : "errors", u = a ? "key" : "keys", d = ye.includes(t), p = "You sent an empty array configuration:", f = o === "noLogicArray", h = {
    border: "2px solid red",
    borderRadius: "5px",
    padding: "15px 25px 10px 25px",
    marginBottom: "20px"
  }, y = {
    backgroundColor: "black",
    display: "inline",
    color: "white",
    border: "1px solid black",
    padding: "5px 10px",
    margin: "0 5px 0 10px",
    fontWeight: "bold",
    borderRadius: "5px",
    cursor: "pointer"
  }, g = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    "The configuration object for ",
    /* @__PURE__ */ l.jsx("strong", { children: o.toUpperCase() }),
    " ",
    "input is invalid and contains ",
    c,
    " in the following ",
    u,
    ":"
  ] }), x = (b) => {
    b.preventDefault();
    const T = xe[t];
    T();
  };
  return /* @__PURE__ */ l.jsxs("div", { style: { ...h }, children: [
    f ? p : g,
    /* @__PURE__ */ l.jsx("ol", { style: { textAlign: "left" }, children: r.map((b, T) => /* @__PURE__ */ l.jsxs("li", { children: [
      /* @__PURE__ */ l.jsx("strong", { children: b.toUpperCase() }),
      ": ",
      i[T]
    ] }, `${b}-${T}`)) }),
    d && /* @__PURE__ */ l.jsxs("p", { children: [
      /* @__PURE__ */ l.jsxs("strong", { style: { color: "red" }, children: [
        /* @__PURE__ */ l.jsx("u", { children: "Need help with the configuration" }),
        "?"
      ] }),
      /* @__PURE__ */ l.jsx("span", { style: { ...y }, onClick: x, children: "Click here" }),
      "and check the console"
    ] })
  ] });
}
function k({ component: e, dataField: n }) {
  return n.error ? /* @__PURE__ */ l.jsx(ln, { dataField: n }) : e;
}
function Ut({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(ge, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
const E = ({ dataField: e, async: n }) => {
  const t = e.state || {}, s = e.handlers || {}, { id: o, label: r } = e.config, { value: i } = t, { onChange: a, onBlur: c, onFocus: u, onKeyDown: d } = s, p = a || (() => {
  }), f = c || (() => {
  }), h = u || (() => {
  }), y = d || (() => {
  }), g = {
    required: e.config.required,
    type: e.config.type,
    placeholder: e.config.placeholder,
    id: e.config.id,
    name: e.config.id,
    min: e.config.min,
    max: e.config.max,
    step: e.config.step,
    autoComplete: e.config.autoComplete,
    onBlur: f,
    onFocus: h,
    onKeyDown: y
  };
  return a && (g.onChange = p, g.value = i || ""), e.error && n ? null : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("label", { htmlFor: o, children: r }),
    /* @__PURE__ */ l.jsx("input", { ...g })
  ] });
};
function Bt({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(E, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
function Mt({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(E, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
function jt({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(E, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
function Vt({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(E, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
function Lt({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(E, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
function Pt({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(ge, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
const cn = ({ dataField: e }) => {
  const n = e.state || {}, t = e.handlers || {}, { options: s, id: o, labels: r, label: i, required: a } = e.config, { value: c } = n, { onChange: u, onBlur: d, onFocus: p, onKeyDown: f } = t, h = u || (() => {
  }), b = {
    required: a,
    name: o,
    id: o,
    onBlur: d || (() => {
    }),
    onFocus: p || (() => {
    }),
    onKeyDown: f || (() => {
    })
  };
  return u && (b.onChange = h, b.value = c || ""), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    i && /* @__PURE__ */ l.jsx("label", { htmlFor: o, children: i }),
    /* @__PURE__ */ l.jsx("select", { ...b, children: s.map((T, F) => /* @__PURE__ */ l.jsx("option", { value: T, children: r[F] }, T)) })
  ] });
};
function Kt({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(cn, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
function Gt({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(E, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
function un({ label: e, value: n, max: t, charsType: s }) {
  let o = null;
  return s ? o = n.trim() === "" ? 0 : n.length : o = n.trim() === "" ? 0 : n.trim().split(/\s+/).length, /* @__PURE__ */ l.jsxs("div", { className: "ramon__counterContainer", children: [
    /* @__PURE__ */ l.jsx("span", { children: e }),
    " ",
    /* @__PURE__ */ l.jsx("br", {}),
    /* @__PURE__ */ l.jsxs("span", { children: [
      o,
      " / ",
      t
    ] })
  ] });
}
function dn({ dataField: e }) {
  const n = e.state || {}, t = e.handlers || {}, { id: s, counterLabel: o, maxChars: r, maxWords: i, label: a } = e.config, { value: c } = n, { onChange: u, onBlur: d, onFocus: p, onKeyDown: f } = t, h = u || (() => {
  }), y = d || (() => {
  }), g = p || (() => {
  }), x = f || (() => {
  }), b = r || i, T = r || !1, F = {
    required: e.config.required,
    placeholder: e.config.placeholder,
    rows: e.config.rows,
    cols: e.config.cols,
    id: e.config.id,
    name: e.config.id,
    autoComplete: e.config.autoComplete,
    onBlur: y,
    onFocus: g,
    onKeyDown: x,
    spellCheck: !1,
    maxLength: r
  };
  return u && (F.onChange = h, F.value = c || ""), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    a && /* @__PURE__ */ l.jsx("label", { htmlFor: s, children: a }),
    /* @__PURE__ */ l.jsx("textarea", { ...F }),
    b && /* @__PURE__ */ l.jsx(
      un,
      {
        max: r || i,
        value: c,
        label: o,
        charsType: T
      }
    )
  ] });
}
function Ht({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(dn, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
function Yt({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(E, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
function Wt({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(E, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
function zt({ dataField: e, isAsync: n }) {
  return C(() => {
    const t = /* @__PURE__ */ l.jsx(E, { dataField: e });
    return e ? /* @__PURE__ */ l.jsx(k, { component: t, dataField: e }) : /* @__PURE__ */ l.jsx(w, { isAsync: n });
  }, [e?.state?.value]);
}
const Y = (e) => {
  e.errorData.push("clean");
}, _ = (e, n) => {
  e[n] === "clean" && (e[n] = {
    callers: [],
    errorType: []
  });
}, pn = (e, n, t) => {
  const s = n.replace("Funcs", "");
  Y(e), _(e.errorData, t), e.errors[t] = !0, e.errorData[t].callers.push(s), e.errorData[t].errorType.push("must be a function");
}, $ = (e, n, t, s, o) => {
  const r = t || `must be ${o}`;
  Y(e), _(e.errorData, s), e.errors[s] = !0, e.errorData[s].callers.push(n), e.errorData[s].errorType.push(r);
}, P = (e, n, t) => {
  const { customLogic: s, logicKey: o, index: r } = n, i = s[o];
  i.errors[r] = !0, Y(i), _(i.errorData, r), i.errorData[r].callers.push(t), i.errorData[r].errorType.push(e);
}, z = (e, n, t, s) => {
  const o = n.SSOT.length - 1;
  Y(n), _(n.errorData, o), n.errors[o] = !0, n.errorData[o].callers.push(s), n.errorData[o].errorType.push(e);
}, fn = (e, n, t, s) => {
  Y(e), _(e.errorData, s), e.errors[s] = !0, e.errorData[s].callers.push(n), e.errorData[s].errorType.push(t);
}, hn = (e) => e.id ? e.id : e.name, mn = (e) => `Values in the ids array must be unique. Change the value at position ${e.array}`, yn = (e, n, t) => {
  for (let s = 0; s < e.length; s++) {
    const { category: o, nidificate: r, position: i } = e[s], a = o + "Logic", c = t[a], u = n[i], d = hn(u), p = r ? mn(e[s]) : "id is duplicated", f = r ? "option" : d;
    c.SSOT.forEach((h, y) => {
      h === d && fn(c, f, p, y);
    });
  }
}, ae = {
  fieldsSSOT: [],
  groupsSSOT: [],
  selectsSSOT: [],
  textareasSSOT: []
}, gn = (e, n, t) => {
  e[n][t] = {
    options: {
      ids: [],
      labels: []
    }
  };
}, xn = (e, n) => {
  e[n] = {
    options: [],
    labels: []
  };
}, bn = (e, n, t) => ({ config: {
  name: t,
  type: e.types[n],
  autoComplete: "invalid",
  title: "invalid",
  options: {
    ids: "invalid",
    labels: "invalid"
  }
}, state: {}, handlers: {} }), Tn = (e, n) => `The ${e} property in ${n} must be an object`, Sn = (e, n, t) => `The ${e} object in ${n} must contain only the ${t}`, Cn = (e, n) => `The ${e} key in ${n} is missing`, le = (e, n) => `The ${e} field in ${n} options must be an array`, be = (e, n, t) => `The ${e} and ${n} arrays in ${t} must have the same length`, In = (e, n) => `The ${e} in ${n} must be a string`, ce = "format is invalid", vn = (e) => e !== null || e !== void 0 ? `If you don't provide a valid ID, I can't identify the input. 
    However, the invalid ID is at position ${e} in the configuration array you provided` : !1, Dn = (e, n, t) => {
  n[t].push(e);
}, wn = (e, n, t, s) => {
  n[t][e] = s;
}, kn = (e, n, t, s, o) => {
  const r = n.SSOT.length - 1;
  Dn(r, n, s), wn(e, n, t, o);
}, On = (e, n, t) => {
  const s = n.type;
  let r = typeof e == "function" || t === "onChange" && typeof e == "boolean";
  return s === "textarea" ? n.maxWords || n.maxChars ? !0 : r : (s === "checkbox" || s === "radio") && t === "onChange" ? !0 : r;
}, Te = (e, n) => !e || !n ? !1 : e.length === n.length, L = (e, n, t) => {
  if (typeof e != "number" || Number.isNaN(e)) {
    const s = n.SSOT.length - 1;
    return $(n, t, "must be a number", s, "a number"), "invalid";
  }
  return e;
}, Rn = (e, n, t, s) => {
  if (e && s.trim() === "") {
    const r = t.length - 1;
    return t.splice(0, t.length), t.push("invalid"), `You cannot use an empty string at index ${r}`;
  }
  return n;
}, Se = (e, n, t) => {
  const s = typeof e == "string", o = s ? e : null;
  n.push(o);
  let r = s ? null : In(e, `${t} array`);
  return r = Rn(s, r, n, e), r;
}, $n = (e, n) => {
  if (e.length > 0) {
    const t = e.join(" - "), s = e.length === 1 ? "is" : "are", o = `${t} ${s} duplicated`, { logicObj: r, id: i, caller: a } = n;
    z(o, r, i, a);
  }
}, Ce = (e, n) => !e && n ? "mandatory" : !e && !n ? !1 : typeof e != "string" ? "must be a string" : e.trim() === "" ? "cannot be an empty string" : !1, Fn = (e, n, t, s, o, r, i) => {
  e ? kn(n, t, s, o, r) : pn(t, s, i);
}, Ie = (e, n, t) => {
  if (n.required && typeof n.required != "boolean") {
    $(e, "required", "must be a boolean", t);
    return;
  }
  const s = !!n.required;
  e.required.push(s);
}, ve = (e, n, t) => {
  e[n] = {
    SSOT: [],
    types: [],
    // must be aligned with SSOT
    placeholders: [],
    // must be aligned with SSOT
    onChangeFuncs: {},
    onChangeIndexes: [],
    // track the position in SSOT
    onBlurFuncs: {},
    onBlurIndexes: [],
    // track the position in SSOT
    onFocusFuncs: {},
    onFocusIndexes: [],
    // track the position in SSOT
    onKeyDownFuncs: {},
    onKeyDownIndexes: [],
    errors: [],
    // must be aligned with SSOT
    errorData: [],
    // must be aligned with SSOT
    required: []
    // must be aligned with SSOT
  }, t !== "groupsConfig" ? (e[n].labels = [], e[n][t] = {
    targetKeys: [],
    originalObjects: []
  }) : (e[n].titles = [], e[n][t] = {});
}, Q = (e, n, t) => {
  const { element: s, id: o, logicObj: r } = e, i = r.SSOT.length - 1, a = On(t, s, n), c = n + "Funcs", u = n + "Indexes";
  Fn(a, o, r, c, u, t, i);
}, En = (e) => e.onChange || e.type === "textarea" || e.type === "radio" || e.type === "checkbox", De = (e, n, t, s) => {
  const o = { element: e, id: t, logicObj: n };
  En(e) && Q(o, "onChange", e.onChange), e.onBlur && Q(o, "onBlur", e.onBlur), e.onFocus && Q(o, "onFocus", e.onFocus), e.onKeyDown && Q(o, "onKeyDown", e.onKeyDown);
}, H = (e, n, t, s, o) => {
  let r = !1;
  const { logicObj: i, id: a, index: c, mandatory: u } = s, d = Ce(e, u);
  if (d) {
    r = !0;
    const f = a ? null : vn(o);
    $(i, t, f || d, c);
  }
  const p = r ? "invalid" : e;
  return n.push(p), r;
}, we = (e, n, t, s) => {
  const { logicObj: o, index: r } = s;
  ye.includes(e) ? H(e, n, t, s) : (n.push(null), $(o, t, "is invalid", r));
}, Nn = (e, n, t) => {
  const { label: s, placeholder: o, id: r, type: i } = n, a = e.SSOT.length, c = { logicObj: e, id: r, index: a };
  c.mandatory = !0;
  const d = H(r, e.SSOT, "id", c, t) ? "invalid" : r;
  c.id = d, we(i, e.types, "type", c), c.mandatory = !1, H(s, e.labels, "label", c), i !== "select" && H(o, e.placeholders, "placeholder", c);
}, W = (e, n, t, s) => {
  const o = t + "Logic", r = t + "Config";
  n[o] || ve(n, o, r);
  const i = n[o];
  i.errors.push(!1), Y(i), Nn(i, e, s);
  const a = i.SSOT.length - 1;
  Ie(i, e, a);
  const u = i.SSOT[a] === "invalid" ? "invalid" : e.id;
  De(e, i, u);
}, X = (e, n, t) => new RegExp(`^[${n}]+$`).test(e), G = (e, n) => e ? Object.keys(e).length > 0 : !1, qn = (e, n) => {
  const t = parseInt(e);
  return t % 400 === 0 || t % 4 === 0 && t % 100 !== 0;
}, An = (e, n, t) => {
  const s = parseInt(e);
  return s === 4 || s === 6 || s === 9 || s === 11;
}, Un = (e, n) => e === 2, Bn = (e, n, t, s) => {
  if (!Un(n))
    return { isValid: !0, continue: !0 };
  const o = e ? 29 : 28;
  return s > o ? { isValid: !1, why: `February cannot be > ${o}` } : { isValid: !0, continue: !1 };
}, Mn = (e) => e.length !== 10 ? { isValid: !1, why: "invalid length" } : e[4] !== "-" || e[7] !== "-" ? { isValid: !1, why: "invalid format" } : { isValid: !0 }, jn = (e) => {
  const t = X(e[0], "0-9"), s = X(e[1], "0-9"), o = X(e[2], "0-9");
  return t ? s ? o ? { isValid: !0 } : { isValid: !1, why: "Day contains invalid chars" } : { isValid: !1, why: "Month contains invalid chars" } : { isValid: !1, why: "Year contains invalid chars" };
}, Vn = (e, n, t) => e < 0 ? { isValid: !1, why: "Year cannot be negative" } : e > 9999 ? { isValid: !1, why: "Year cannot be > 9999" } : n < 0 ? { isValid: !1, why: "Month cannot be negative" } : n > 12 ? { isValid: !1, why: "Month cannot be > 12" } : { isValid: !0 }, re = (e, n, t) => {
  const s = Mn(e);
  if (!s.isValid) return { isValid: !1, why: s.why };
  const o = e.split("-"), r = jn(o);
  if (!r.isValid) return { isValid: !1, why: r.why };
  const i = parseInt(o[0]), a = parseInt(o[1]), c = parseInt(o[2]), u = Vn(i, a);
  if (!u.isValid) return { isValid: !1, why: u.why };
  const d = qn(i), p = Bn(d, a, n, c);
  if (!p.isValid)
    return { isValid: !1, why: p.why };
  if (p.isValid && !p.continue)
    return { isValid: !0 };
  const h = An(a) ? 30 : 31;
  return c > h ? { isValid: !1, why: `Day cannot be > ${h}` } : { isValid: !0 };
}, ie = (e, n) => {
  if (e.length !== 5 || e[2] !== ":")
    return !1;
  const t = e.split(":"), s = "0-9", o = X(t[0], s), r = X(t[1], s);
  if (!o || !r)
    return !1;
  const i = parseInt(t[0]), a = parseInt(t[1]);
  return !(i < 0 || i > 23 || a < 0 || a > 59);
}, ue = (e, n, t) => {
  let s = null;
  if (e.includes("T") ? s = "T" : e.includes(" "), !s) return { isValid: !1, why: "invalid format" };
  const o = e.length;
  let r = null;
  if (o === 16)
    r = !1;
  else if (o === 19)
    r = !0;
  else
    return { isValid: !1, why: "invalid format" };
  if (e[10] !== s) return { isValid: !1, why: "invalid format" };
  const i = e.split(s), a = i[0], c = re(a, "iso");
  if (!c.isValid) return { isValid: !1, why: c.why };
  const u = i[1];
  let d = u.substring(0, 5);
  r && (r = u.substring(6, 8));
  let p = null;
  if (r) {
    const h = parseInt(r);
    p = h < 0 || h > 59;
  }
  return p ? { isValid: !1, why: "Invalid format for seconds" } : ie(d) ? { isValid: !0 } : { isValid: !1, why: "Invalid format for time" };
}, de = (e, n, t) => {
  const { customLogic: s, logicKey: o, name: r } = t, i = s[o][r].options[n], a = Se(e, i, n), c = a + " of " + n + " array";
  a && P(c, t, n);
}, Ln = (e, n, t) => {
  for (let s = 0; s < e.length; s++)
    de(e[s], "ids", t), de(n[s], "labels", t);
}, Pn = (e, n, t) => {
  if (!G(e)) {
    const o = Tn("options", n);
    P(o, t, "options");
  }
}, pe = (e, n, t, s) => {
  const o = !t.includes(s), r = o && Cn(s, e);
  o && P(r, n, s);
}, Kn = (e, n, t) => {
  const s = '"labels" and "ids" keys', o = e.length !== 2, r = o && Sn("options", n, s);
  o && P(r, t, "options");
}, Gn = (e, n, t, s) => {
  (!e || !Array.isArray(e)) && P(le("ids", t), s, "ids"), (!n || !Array.isArray(n)) && P(le("labels", t), s, "labels");
}, Hn = (e) => {
  const { options: n, customLogic: t, name: s, logicKey: o } = e;
  gn(t, o, s), Pn(n, s, e);
  const r = n ? Object.keys(n) : ["ids", "labels"];
  Kn(r, s, e), pe(s, e, r, "labels"), pe(s, e, r, "ids");
  const i = n?.ids ? n.ids : ["invalid"], a = n?.labels ? n.labels : ["invalid"];
  Gn(i, a, s, e), Te(i, a) ? Ln(i, a, e) : P(be("ids", "labels", s), e, "options");
}, Yn = (e, n, t, s) => {
  e.mandatory = !0;
  const r = H(
    n,
    t.SSOT,
    "id",
    e,
    s
  ) ? "invalid" : n;
  e.name = r;
}, Wn = (e, n, t) => {
  const s = "groupsLogic";
  n[s] || ve(n, s, "groupsConfig");
  const r = e.name, i = n[s];
  i.errors.push(!1), i.errorData.push("clean");
  const a = i.SSOT.length, c = {
    options: e.options,
    customLogic: n,
    name: r,
    logicKey: s,
    index: a
  };
  Hn(c), Ie(i, e, a);
  const u = { logicObj: i, name: r, index: a };
  Yn(u, r, i, t), we(e.type, i.types, "type", u), u.mandatory = !1, H(e.title, i.titles, "title", u), i.SSOT, De(e, i, e.name);
}, zn = (e, n) => {
  const t = n.SSOT.length - 1, s = e.min ? re(e.min, "iso") : null, o = e.max ? re(e.max, "iso") : null;
  s && !s.isValid && $(n, "min", s.why, t), o && !o.isValid && $(n, "max", o.why, t);
}, Xn = (e, n) => {
  const t = n.SSOT.length - 1, s = e.min ? ue(e.min) : null, o = e.max ? ue(e.max) : null;
  s && !s.isValid && $(n, "min", s.why, t), o && !o.isValid && $(n, "max", o.why, t);
}, _n = (e, n) => {
  const t = n.SSOT.length - 1, s = e.min ? ie(e.min) : null, o = e.max ? ie(e.max) : null;
  e.min && !s && $(n, "min", ce, t), e.max && !o && $(n, "max", ce, t);
}, Jn = (e, n) => {
  const { id: t, type: s } = e;
  let o = null, r = null;
  switch (s) {
    case "date":
      zn(e, n), o = e.min ? e.min : null, r = e.max ? e.max : null;
      break;
    case "time":
      _n(e, n), o = e.min ? e.min : null, r = e.max ? e.max : null;
      break;
    case "datetime-local":
      Xn(e, n), o = e.min ? e.min : null, r = e.max ? e.max : null;
      break;
    case "number":
      o = e.min && L(e.min, n, "min"), r = e.max && L(e.max, n, "max");
      break;
  }
  const i = e.step && L(e.step, n, "step");
  n.fieldsConfig[t] = {
    max: r,
    min: o,
    step: i
  };
}, fe = (e, n, t, s) => {
  const o = e.selectsConfig[n][t], r = Se(s, o, t);
  r && z(r, e, n, t);
}, Qn = (e, n, t, s) => {
  if (!e || !n) return;
  const o = [];
  let r = /* @__PURE__ */ new Set();
  for (let a = 0; a < e.length; a++) {
    fe(t, s, "options", e[a]), fe(t, s, "labels", n[a]);
    const c = r.has(e[a]);
    r.add(e[a]), c && o.push(e[a]);
  }
  $n(o, { logicObj: t, id: s, caller: "options" });
}, Zn = (e, n) => {
  const t = e.id;
  xn(n.selectsConfig, t);
  const { options: s, labels: o } = e;
  if ((!s || !Array.isArray(s)) && z("Options must be an array", n, t, "options"), (!o || !Array.isArray(o)) && z("Labels must be an array", n, t, "labels"), !Te(s, o)) {
    const d = be("options", "labels", t);
    z(d, n, t, "options");
  }
  Qn(s, o, n, t);
}, et = (e, n, t) => {
  const s = e.maxChars && L(e.maxChars, n, "step"), o = e.maxWords && L(e.maxWords, n, "step");
  let r = null;
  return e.counterLabel && (r = typeof e.counterLabel == "string" ? e.counterLabel : "invalid"), r === "invalid" && $(n, "counterLabel", null, t, "string"), { maxChars: s, maxWords: o, counterLabel: r };
}, nt = (e, n) => {
  const t = n.SSOT, s = n.SSOT.length - 1, o = t[s] === "invalid" ? "invalid" : e.id, r = e.rows && L(e.rows, n, "max"), i = e.cols && L(e.cols, n, "min"), { maxChars: a, maxWords: c, counterLabel: u } = et(
    e,
    n,
    s
  );
  n.textareasConfig[o] = {
    rows: r,
    cols: i,
    counterLabel: u,
    maxChars: a,
    maxWords: c
  };
}, tt = (e) => e === "select" ? "selects" : e === "textarea" ? "textareas" : ke.includes(e) ? "groups" : Oe.includes(e) ? "fieldsNum" : Re.includes(e) ? "fieldsText" : "invalid", st = (e) => {
  if (e.id === "invalid" || e.name === "invalid") return "forbidden";
  const n = e.id ? e.id : e.name;
  return Ce(n, !0) ? "invalid" : n;
}, ot = (e, n, t) => {
  const { ensureId: s, coords: o } = e, r = n.options ? n.options.ids : [];
  for (let i = 0; i < r.length; i++) {
    const a = s.has(r[i]);
    s.add(r[i]), a && o.push({
      category: "groups",
      position: t,
      array: i,
      id: r[i],
      nidificate: !0
    });
  }
}, he = (e) => e.replace("Num", "").replace("Text", ""), rt = (e, n, t, s, o) => {
  switch (e) {
    case "fieldsText":
      W(n, t, "fields", s);
      break;
    case "fieldsNum":
      W(n, t, "fields", s), Jn(n, t.fieldsLogic);
      break;
    case "groups":
      Wn(n, t, s), ot(o, n, s);
      break;
    case "selects":
      W(n, t, "selects", s), Zn(n, t.selectsLogic);
      break;
    case "textareas":
      W(n, t, "textareas", s), nt(n, t.textareasLogic);
      break;
  }
}, it = (e, n, t, s) => {
  const { ensureId: o, SSOTS: r, coords: i } = s, a = e.type ? e.type.toLowerCase() : "invalid", c = tt(a);
  if (c === "invalid") {
    W(e, n, "fields", t);
    return;
  }
  const u = he(c) + "SSOT", d = st(e);
  r[u].push(d);
  const p = o.has(d);
  if (o.add(d), d !== "invalid" && p) {
    const f = he(c);
    i.push({ category: f, position: t, id: d, nidificate: !1 });
  }
  rt(c, e, n, t, s);
}, at = (e, n) => {
  const t = {};
  if ((!e || e.length === 0) && !n)
    return { logic: "invalid", SSOTS: null };
  const o = /* @__PURE__ */ new Set(), r = [], i = { ensureId: o, SSOTS: ae, coords: r };
  for (let a = 0; a < e.length; a++)
    it(e[a], t, a, i);
  return yn(r, e, t), { logic: t, SSOTS: ae };
}, R = (e, n, t) => {
  t && (e[n] = t);
}, lt = (e, n, t, s) => {
  const o = t === "password" ? "new-password" : t, r = {
    id: t,
    type: e.types[n],
    required: e.required[n],
    autoComplete: o
  };
  return R(r, "label", e.labels[n]), R(r, "placeholder", e.placeholders[n]), R(r, "min", e[s][t]?.min), R(r, "max", e[s][t]?.max), R(r, "step", e[s][t]?.step), r;
}, ct = (e, n, t, s, o) => {
  n[t].error = e;
  const r = s.errorData[o].callers, i = s.errorData[o].errorType;
  n[t].errorData = { callers: r, errorType: i };
}, ut = (e, n, t, s) => {
  if (t === "invalid") return;
  const o = n.selectsConfig[t];
  e.options = o.options, e.labels = o.labels, s && (e.options.unshift(""), e.labels.unshift("..."));
}, dt = (e, n, t) => {
  const s = n.textareasConfig[t];
  R(e, "rows", s.rows), R(e, "cols", s.cols), R(e, "maxChars", s.maxChars), R(e, "maxWords", s.maxWords), R(e, "counterLabel", s.counterLabel);
}, pt = (e, n, t, s) => {
  const o = n + "sConfig", r = lt(e, s, t, o), i = e.required[s];
  return n === "textarea" && dt(r, e, t), n === "select" && ut(r, e, t, i), {
    config: r,
    state: {},
    handlers: {},
    returns: { onChange: null, onBlur: null, onFocus: null, onKeyDown: null }
  };
}, ft = (e, n, t) => {
  if (e.errors[t])
    return bn(e, t, n);
  const s = n, o = {
    name: n,
    required: e.required[t],
    type: e.types[t],
    autoComplete: s,
    options: {
      ids: e[n].options.ids,
      labels: e[n].options.labels
    }
  };
  return R(o, "title", e.titles[t]), { config: o, state: {}, handlers: {} };
}, Z = (e, n) => {
  const t = {}, s = e.SSOT;
  for (let o = 0; o < s.length; o++) {
    const r = s[o], i = e.types[o];
    i === "radio" || i === "checkbox" ? t[r] = ft(e, r, o) : t[r] = pt(e, n, r, o), e.errors[o] && ct(e.errors[o], t, r, e, o);
  }
  return t;
}, ht = (e) => {
  if (e === "invalid")
    return {
      fields: {},
      groups: {},
      selects: {},
      textareas: {}
    };
  const n = {}, t = e.fieldsLogic ? Z(e.fieldsLogic, "field") : {}, s = e.groupsLogic ? Z(e.groupsLogic, "group") : {}, o = e.selectsLogic ? Z(e.selectsLogic, "select") : {}, r = e.textareasLogic ? Z(e.textareasLogic, "textarea") : {};
  return {
    resets: n,
    fields: t,
    groups: s,
    selects: o,
    textareas: r
  };
}, ee = (e, n, t, s) => {
  n.returns || (n.returns = {}), e && (n.value = t), n.returns[s] = null;
}, mt = (e, n) => {
  const t = {}, { SSOT: s } = e;
  for (let o = 0; o < s.length; o++) {
    const r = s[o];
    t[r] = {}, ee(!0, t[r], n, "onChange"), ee(!1, t[r], n, "onBlur"), ee(!1, t[r], n, "onFocus"), ee(!1, t[r], n, "onKeyDown");
  }
  return t;
}, yt = (e, n) => {
  const t = {};
  return e.forEach((s) => {
    t[s] = n;
  }), t;
}, gt = (e, n) => {
  const t = {};
  if (!e) return t;
  const { types: s, SSOT: o } = e;
  return o.forEach((r, i) => {
    if (s[i] === "radio")
      t[r] = {
        value: n,
        returns: {
          onChange: null,
          onFocus: null,
          onKeyDown: null,
          onBlur: null
        }
      };
    else {
      const a = e[r].options.ids;
      t[r] = { value: { ...yt(a, !1) } }, t[r].returns = {
        onChange: null,
        onFocus: null,
        onKeyDown: null,
        onBlur: null
      };
    }
  }), t;
}, B = (e, n, t) => {
  const s = {};
  return e ? n === "groups" ? gt(e, t) : mt(e, t) : s;
}, xt = (e) => {
  const { fieldsLogic: n, groupsLogic: t, selectsLogic: s, textareasLogic: o } = e || {}, r = "", [i, a] = J(
    () => B(n, "fields", r)
  ), [c, u] = J(
    () => B(t, "groups", r)
  ), [d, p] = J(
    () => B(s, "selects", r)
  ), [f, h] = J(
    () => B(o, "textareas", r)
  );
  return {
    fieldsState: i,
    setFieldsState: a,
    groupsState: c,
    setGroupsState: u,
    selectsState: d,
    setSelectsState: p,
    textareasState: f,
    setTextareasState: h
  };
}, bt = ["onBlur", "onFocus", "onKeyDown"], Tt = (e, n, t, s, o, r, i) => {
  for (let a = 0; a < n.length; a++) {
    const c = t[n[a]], u = e[c];
    s[c].handlers[o] = r(u, o, i);
  }
}, St = (e, n) => {
  const t = e + "Indexes", s = e + "Funcs", o = n[t];
  return { map: n[s], indexes: o };
}, ne = (e, n, t, s, o) => {
  const { map: r, indexes: i } = St(n, t);
  i.length !== 0 && Tt(
    r,
    i,
    t.SSOT,
    s,
    n,
    e,
    o
  );
}, Ct = (e, n, t, s) => {
  const { fields: o, textareas: r, groups: i, selects: a } = n, { fieldsLogic: c, textareasLogic: u, groupsLogic: d, selectsLogic: p } = e, f = s.setFieldsState, h = s.setGroupsState, y = s.setSelectsState, g = s.setTextareasState;
  bt.forEach((x) => {
    G(c) && ne(t, x, c, o, f), G(u) && ne(t, x, u, r, g), G(d) && ne(t, x, d, i, h), G(p) && ne(t, x, p, a, y);
  });
}, me = (e, n, t) => {
  const s = typeof n[e] == "boolean";
  if (!n || Object.keys(n).length === 0 || s) return;
  const o = n[e];
  return o && o(t, e);
}, It = (e, n, t, s) => {
  for (let o = 0; o < t.length; o++) {
    const r = e[t[o]];
    n[r] && e[o] !== "invalid" && (n[r].handlers = { onChange: s });
  }
}, vt = (e, n, t, s) => {
  for (let o in n) {
    const r = o + "Logic", i = e[r];
    if (!G(i)) continue;
    const c = i.onChangeIndexes;
    if (!(c.length > 0)) continue;
    const d = o + "SSOT", p = s[d], f = n[o], h = t[o];
    It(p, f, c, h);
  }
}, Dt = (e, n, t, s, o) => {
  const r = n.fieldsLogic?.onChangeFuncs || {}, i = n.groupsLogic?.onChangeFuncs || {}, a = n.selectsLogic?.onChangeFuncs || {}, c = n.textareasLogic?.onChangeFuncs || {}, { setFieldsState: u, setGroupsState: d, setSelectsState: p, setTextareasState: f } = t, h = (q, M) => (A) => {
    const { id: S, value: j, type: V } = A.target, m = me(S, M, j);
    o.current.inputChanged = { id: S, type: V }, q((O) => ({
      ...O,
      [S]: {
        ...O[S],
        value: j,
        returns: {
          ...O[S]?.returns,
          onChange: m
        }
      }
    }));
  }, y = (q) => {
    const M = Object.keys(t.groupsState[q].value), A = {};
    return M.forEach((S) => {
      A[S] = document.getElementById(S).checked;
    }), A;
  }, g = (q, M) => (A) => {
    const { id: S, value: j, type: V, name: m, checked: O } = A.target;
    o.current.inputChanged = { id: m, type: V };
    const oe = V === "radio" ? j : y(m), K = me(m, M, oe);
    q(V === "radio" ? (U) => ({
      ...U,
      [m]: {
        ...U[m],
        value: j,
        returns: {
          ...U[m]?.returns,
          onChange: K
        }
      }
    }) : (U) => ({
      ...U,
      [m]: {
        ...U[m],
        value: {
          ...U[m].value,
          [S]: O
        },
        returns: {
          ...U[m]?.returns,
          onChange: K
        }
      }
    }));
  }, x = (q, M, A) => (S) => {
    const { id: j, value: V, type: m } = S.target, O = m === "radio" || m === "checkbox" ? S.target.name : j;
    o.current.inputChanged = { id: O, type: m };
    const oe = q(V, O);
    A((K) => ({
      ...K,
      [O]: {
        ...K[O],
        returns: {
          ...K[O]?.returns,
          [M]: oe
        }
      }
    }));
  }, b = {
    fields: h(u, r),
    selects: h(p, a),
    textareas: h(f, c),
    groups: g(d, i)
  };
  vt(n, e, b, s);
  const { configFields: T, configGroups: F, configSelects: N, configTextareas: se } = e;
  return Ct(n, e, x, t), { configFields: T, configGroups: F, configSelects: N, configTextareas: se };
}, wt = (e, n, t) => {
  const { setFieldsState: s, setGroupsState: o, setSelectsState: r, setTextareasState: i } = n, { fieldsLogic: a, groupsLogic: c, selectsLogic: u, textareasLogic: d } = e || {}, p = "";
  s(() => B(a, "fields", p)), o(() => B(c, "groups", p)), r(() => B(u, "selects", p)), i(
    () => B(d, "textareas", p)
  ), t.current = {
    SSOTS: null,
    customLogic: null,
    configs: null,
    bound: !1
  };
}, te = (e, n) => (e((t) => ({
  ...t,
  [n]: {
    ...t[n],
    value: "",
    returns: {
      onChange: null,
      onBlur: null,
      onFocus: null
    }
  }
})), !0), kt = (e, n, t) => {
  const s = {}, o = Object.keys(t);
  for (let r = 0; r < o.length; r++)
    s[o[r]] = !1;
  return e((r) => ({
    ...r,
    [n]: {
      ...r[n],
      value: s,
      returns: {
        onChange: null,
        onBlur: null,
        onFocus: null
      }
    }
  })), !0;
}, Ot = (e, n) => {
  n || console.error("A valid ID parameter is required to reset a single input.");
  const { setFieldsState: t, setGroupsState: s, setSelectsState: o, setTextareasState: r } = e;
  let i = !1;
  const { fieldsState: a, groupsState: c, selectsState: u, textareasState: d } = e;
  i = a[n] ? te(t, n) : i, c[n] && (typeof e.groupsState[n].value == "string" ? te(s, n) : kt(s, n, e.groupsState[n].value), i = !0), i = u[n] ? te(o, n) : i, i = d[n] ? te(r, n) : i, i || console.error("The ID provided as a parameter is invalid");
}, Rt = (e, n, t) => {
  for (let s = 0; s < e.length; s++)
    e[s] === "invalid" || !n[e[s]] || (n[e[s]].state = { value: t[e[s]]?.value || "" }, n[e[s]].returns = {
      onChange: t[e[s]]?.returns?.onChange || null,
      onBlur: t[e[s]]?.returns?.onBlur || null,
      onFocus: t[e[s]]?.returns?.onFocus || null,
      onKeyDown: t[e[s]]?.returns?.onKeyDown || null
    });
}, $t = (e, n, t, s) => {
  for (let o in e) {
    const r = o + "Logic";
    if (!s[r]) continue;
    const a = o + "SSOT", c = n[a], u = o + "State";
    Rt(c, e[o], t[u]);
  }
}, Ft = (e) => e === "select" ? "selects" : e === "textarea" ? "textareas" : e === "radio" || e === "checkbox" ? "groups" : "fields", Et = (e, n, t, s) => {
  const { type: o, id: r } = s.current.inputChanged, i = Ft(o), a = i + "Logic";
  if (!t[a]) return;
  const u = i + "State", d = n[u];
  e[i][r] = {
    ...e[i][r],
    state: { value: d[r]?.value || "" },
    returns: {
      onChange: d[r]?.returns?.onChange || null,
      onBlur: d[r]?.returns?.onBlur || null,
      onFocus: d[r]?.returns?.onFocus || null,
      onKeyDown: d[r]?.returns?.onKeyDown || null
    }
  };
}, Nt = (e, n) => {
  const { customLogic: t, SSOTS: s, configs: o } = n.current;
  n.current.inputChanged ? Et(o, e, t, n) : $t(o, s, e, t), o.resets && Object.keys(o.resets).length === 0 && (o.resets.resetAll = () => wt(t, e, n), o.resets.resetOne = (r) => Ot(e, r));
}, Xt = (e) => {
  const { configArray: n, isAsync: t } = e, s = $e({
    SSOTS: null,
    customLogic: null,
    configs: null,
    bound: !1,
    inputChanged: null
  }), r = !s.current.bound && !n && t ? [] : n;
  if (!s.current.customLogic && (r.length > 0 || !t)) {
    const { logic: a, SSOTS: c } = at(r, t), u = ht(a);
    s.current.customLogic = a, s.current.SSOTS = c, s.current.configs = u;
  }
  const i = xt(s.current.customLogic);
  return s.current.configs && !s.current.bound && (Dt(
    s.current.configs,
    s.current.customLogic,
    i,
    s.current.SSOTS,
    s
  ), s.current.bound = !0), s.current.bound && Nt(i, s), s.current.configs || {};
}, _t = "0.1.1";
export {
  Ut as CheckboxInput,
  Bt as DateInput,
  Mt as DateTimeInput,
  jt as EmailInput,
  Vt as NumberInput,
  Lt as PasswordInput,
  Pt as RadioInput,
  Kt as SelectInput,
  Gt as TelInput,
  Yt as TextInput,
  Ht as TextareaInput,
  zt as TimeInput,
  Wt as UrlInput,
  Xt as useRamonForm,
  _t as version
};
