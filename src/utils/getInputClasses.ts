export const getInputClasses = (hasError: boolean): string => {
  const baseClasses =
    'w-full !rounded-md !border !px-3 !py-2 !outline-none !transition-colors !duration-200'

  if (hasError) {
    return `${baseClasses} !border-red-500 !ring-1 !ring-red-500 focus:!ring-red-500`
  }

  return `${baseClasses} !border-gray-300 focus:!ring-1 focus:!ring-blue-500`
}
