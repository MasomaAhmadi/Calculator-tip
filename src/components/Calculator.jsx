import RoundedBg from './common/RoundedBg'
import InputsContainer from './InputsContainer'
import OutputContainer from './OutputContainer'
import { useState } from 'react'

export default function Calculator() {

  const [Bill, setBill] = useState(0);
  const [tipPercent, setTipPercent] = useState(0);
  const [people, setPeople] = useState(0);

  const tipAmount = (Bill * tipPercent) / 100;
  const tipPerPerson = people > 0 ? tipAmount / people : 0;
  const totalPerPerson = people > 0 ? (Bill + tipAmount) / people : 0;
  const Reset = () => {
    setBill('');
    setTipPercent('');
    setPeople('');
  }

    return (
      <RoundedBg className="bg-white w-[80%] mx-auto">
        <InputsContainer Bill={Bill} setBill={setBill} tipPercent={tipPercent} setTipPercent={setTipPercent}
          people={people} setPeople={setPeople } />
        <OutputContainer tipPerPerson={tipPerPerson} totalPerPerson={totalPerPerson} reset={Reset } />
      </RoundedBg>
    );
}