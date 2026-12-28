// Content is always in place: entrance animations here made scrolling feel laggy.
const Section = ({ children, id, className = '', variant = 'default' }) => {
  const variants = {
    default: {
      container:
        'min-h-screen flex flex-col justify-center items-center px-4 py-16',
      wrapper:
        'w-full max-w-6xl bg-white/70 dark:bg-white/[0.04] rounded-2xl shadow-lg p-8 border border-black/10 dark:border-white/10',
    },
    hero: {
      container:
        'min-h-screen flex flex-col justify-center items-center px-4 py-16',
      wrapper: 'w-full max-w-4xl text-center space-y-8',
    },
    fullWidth: {
      container:
        'flex flex-col justify-center items-center px-4 py-16',
      wrapper: 'w-full max-w-7xl',
    },
    compact: {
      container:
        'min-h-[80vh] flex flex-col justify-center items-center px-4 py-12',
      wrapper:
        'w-full max-w-5xl bg-white/70 dark:bg-white/[0.04] rounded-2xl shadow-lg p-8 border border-black/10 dark:border-white/10',
    },
  }

  const currentVariant = variants[variant]

  return (
    <section id={id} className={`${currentVariant.container} ${className}`}>
      <div className={currentVariant.wrapper}>{children}</div>
    </section>
  )
}

export default Section
