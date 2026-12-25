
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GCDExponentsConfig, FactorExponent } from '../types';
import Button from './Button';
import { CheckIcon, CloseIcon } from './Icons';

interface GCDExponentsWidgetProps extends GCDExponentsConfig {
  onCompletion: (isComplete: boolean) => void;
}

const GCDExponentsWidget: React.FC<GCDExponentsWidgetProps> = ({
  num1,
  num2,
  factorsExp1,
  factorsExp2,
  commonPrimes,
  correctGCD,
  question,
  onCompletion,
}) => {
  const [minExponents, setMinExponents] = useState<Record<number, string>>(
    commonPrimes.reduce((acc, prime) => ({ ...acc, [prime]: '' }), {})
  );
  const [feedback, setFeedback] = useState<'none' | 'incorrect' | 'correct'>('none');
  const [message, setMessage] = useState<string>('');
  const [showHint, setShowHint] = useState(false);

  const calculateCurrentGCD = useMemo(() => {
    let calculatedGCD = 1;
    let allExponentsEntered = true;
    for (const prime of commonPrimes) {
      const exponent = parseInt(minExponents[prime]);
      if (isNaN(exponent) || exponent < 0) {
        allExponentsEntered = false;
        break;
      }
      calculatedGCD *= Math.pow(prime, exponent);
    }
    return allExponentsEntered ? calculatedGCD : null;
  }, [minExponents, commonPrimes]);

  useEffect(() => {
    if (calculateCurrentGCD !== null) {
      if (calculateCurrentGCD === correctGCD) {
        setFeedback('correct');
        setMessage(`Fantastic! The GCD is ${correctGCD}. You chose the correct minimum exponents.`);
        onCompletion(true);
      } else {
        setFeedback('incorrect');
        setMessage(`Your calculated GCD is ${calculateCurrentGCD}, but the correct GCD is ${correctGCD}. Review your minimum exponents.`);
        onCompletion(false);
      }
    } else {
      setFeedback('none');
      setMessage('Enter the minimum exponent for each common prime factor.');
      onCompletion(false);
    }
    setShowHint(false); // Hide hint on new interaction
  }, [calculateCurrentGCD, correctGCD, onCompletion]);

  const handleExponentChange = (prime: number, value: string) => {
    setMinExponents(prev => ({ ...prev, [prime]: value }));
  };

  const getExponentForPrime = (factors: FactorExponent[], prime: number) => {
    return factors.find(f => f.prime === prime)?.exponent || 0; // Default to 0 if not present
  };

  const renderPrimeFactorization = (num: number, factors: FactorExponent[]) => (
    <div className="flex items-center flex-wrap justify-center text-xl font-semibold">
      <span>{num} = </span>
      {factors.length === 0 && <span>(No prime factors listed)</span>}
      {factors.map((fe, idx) => (
        <span key={idx} className="mx-1">
          {fe.prime}
          {fe.exponent > 1 && <sup>{fe.exponent}</sup>}
          {idx < factors.length - 1 && ' × '}
        </span>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <h3 className="text-2xl font-extrabold text-neutral-text mb-4 text-center">
        GCD of {num1} and {num2} with Exponents
      </h3>
      <p className="text-lg text-neutral-text_muted mb-6 text-center">
        Identify the common prime factors and select the **smallest exponent** for each.
      </p>

      <div className="w-full mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h4 className="font-bold text-neutral-text mb-3">Prime Factorizations:</h4>
        {renderPrimeFactorization(num1, factorsExp1)}
        {renderPrimeFactorization(num2, factorsExp2)}
      </div>

      <div className="w-full mb-8">
        <h4 className="font-bold text-neutral-text mb-3 text-center">Compare Exponents:</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-neutral-border rounded-lg shadow-sm">
            <thead>
              <tr className="bg-gray-100 text-neutral-text_muted text-sm font-semibold uppercase tracking-wider">
                <th className="py-3 px-4 text-left border-b">Number</th>
                {commonPrimes.map(prime => (
                  <th key={prime} className="py-3 px-4 text-center border-b">Factor {prime}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-3 px-4 border-b font-medium text-neutral-text">{num1}</td>
                {commonPrimes.map(prime => (
                  <td key={prime} className="py-3 px-4 text-center border-b text-blue-600">
                    {getExponentForPrime(factorsExp1, prime) > 0 ? <sup>{getExponentForPrime(factorsExp1, prime)}</sup> : '—'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 border-b font-medium text-neutral-text">{num2}</td>
                {commonPrimes.map(prime => (
                  <td key={prime} className="py-3 px-4 text-center border-b text-red-600">
                    {getExponentForPrime(factorsExp2, prime) > 0 ? <sup>{getExponentForPrime(factorsExp2, prime)}</sup> : '—'}
                  </td>
                ))}
              </tr>
              <tr className="bg-green-50">
                <td className="py-3 px-4 font-bold text-neutral-text">Min Exponent</td>
                {commonPrimes.map(prime => (
                  <td key={prime} className="py-3 px-4 text-center">
                    <input
                      type="number"
                      min="0"
                      value={minExponents[prime]}
                      onChange={(e) => handleExponentChange(prime, e.target.value)}
                      className="w-12 text-center bg-transparent border-b-2 border-brand-primary font-bold text-lg focus:outline-none"
                      aria-label={`Minimum exponent for prime factor ${prime}`}
                    />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {feedback === 'correct' && (
        <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          {message}
        </div>
      )}
      {feedback === 'incorrect' && message && (
        <>
          <div className="mt-4 p-3 bg-red-50 text-red-800 rounded-lg text-sm font-semibold text-center w-full animate-bounce-in">
            {message}
          </div>
          <Button onClick={() => setShowHint(true)} variant="secondary" className="mt-4 !w-auto px-6 py-3 !text-sm">
            Show Hint
          </Button>
        </>
      )}
      {showHint && (
        <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded-lg text-sm font-semibold text-center w-full animate-bounce-in">
          <p className="font-bold mb-2">Hint: {question}</p>
          <p>We take the smallest exponent because the GCD must be a divisor of *both* original numbers. If a prime factor appears with a higher exponent in one number than the other, using the higher exponent would mean it might not divide the other number evenly.</p>
          <p className="mt-2 text-xs">For example, 2³=8 does not divide 108 evenly (108 ÷ 8 = 13.5), so we must use 2²=4.</p>
        </div>
      )}
      {feedback === 'none' && !showHint && (
        <p className="text-sm text-neutral-text_muted mt-4">Fill in the minimum exponents to calculate the GCD.</p>
      )}
    </div>
  );
};

export default GCDExponentsWidget;
