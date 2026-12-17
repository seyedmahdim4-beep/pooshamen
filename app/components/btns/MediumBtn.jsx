function MediumBtn({children , className=""}) {
  return (
    <button className={`w-auto h-42 py-2 px-4 leading-7 text-2xl font-primary font-bold ${className}`}>
      {children}
    </button>
  )
}
export default MediumBtn