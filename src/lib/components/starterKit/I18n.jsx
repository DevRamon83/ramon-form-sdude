export default function I18n() {
  return (
    <>
      <p className="ramon__p">
        If your application is multi-language, you likely already have a logic
        (a hook, a context, or a state) managing your translations. To make your
        forms reactive to language changes, you simply need to pass your
        language state to the key attribute of the form component. This ensures
        that whenever the language changes, React will unmount and remount the
        component, instantly applying the new translations.
      </p>
    </>
  );
}
