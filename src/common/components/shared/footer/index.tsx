export default function Footer() {
  return (
    <footer className="flex w-full flex-col items-center justify-center px-4 pb-10 text-center text-gray-500 dark:bg-darkBg">
      <section className="max-w-[28rem]">
        <small className="mb-2 block text-xs">
          &copy; 2025 Ha Thu TRAN. Tous droits réservés.{' '}
        </small>
        <p className="text-xs">
          <span className="font-semibold">
            Et si nous entrions en contact pour explorer de nouvelles
            opportunités ensemble ?
          </span>{' '}
          Une conversation agréable peut être le premier pas vers de grandes
          idées 💡✨
        </p>
      </section>
    </footer>
  );
}
