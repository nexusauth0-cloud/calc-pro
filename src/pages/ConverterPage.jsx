import UnitConverter from '../converters/UnitConverter';

export default function ConverterPage() {
  return (
    <div className="max-w-lg mx-auto px-1 pb-20 md:pt-4 md:pb-4">
      <h2 className="text-lg font-bold text-calc-text mb-3 hidden md:block">Unit Converter</h2>
      <UnitConverter />
    </div>
  );
}
