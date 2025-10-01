import { List } from './components/List';
import { ListConverter } from './components/listConverter';
import { Converter } from './components/converter';
import { useState, useEffect } from "react";
import './App.css';


function App() {
	const [valute, setValute] = useState([])
	const [value, setValue] = useState(0)
	const [selectedValute, setSelectedValute] = useState(null);
	const [total, setTotal] = useState('')

	const [fromPrice, setFromPrice] = useState(0)
	const [toPrice, setToPrice] = useState(0)
	const [fromCurrency, setFromCurrency] = useState('RUB')
	const [toCurrency, setToCurrency] = useState('USD')



	useEffect(() => {
		fetch('https://www.cbr-xml-daily.ru/daily_json.js')
			.then(res => res.json())
			.then((json) => {
				const valuteArray = Object.values(json.Valute)
				setValute(valuteArray)
				// console.log(valuteArray)
			}).catch(err => {
				console.warn(err)
				alert('Ошибка')
			})
	}, [])


	useEffect(() => {
	if (!valute.length) return;

	const getRate = (code) => {
		if (code === 'RUB') return 1;
		const currency = valute.find((v) => v.CharCode === code);
		return currency ? currency.Value : 1;
	};

	const fromRate = getRate(fromCurrency);
	const toRate = getRate(toCurrency);

	const result = (fromPrice * fromRate) / toRate;
	setToPrice(result.toFixed(2)); // округляем до 2 знаков
}, [fromPrice, fromCurrency, toCurrency, valute]);



	const onChengeValue = (value) => {
		// const res = value * selectedValute.Value
		const result = selectedValute ? value * selectedValute.Value : null;
		const formatted = result
			? new Intl.NumberFormat('ru-RU', {
				style: 'currency',
				currency: 'RUB',
				maximumFractionDigits: 2
			}).format(result)
			: '';
		setValue(value)
		setTotal(formatted)
		// console.log(selectedValute)
	}

	// console.log(selectedValute)

	const onChengeFromValue = (value) => {
		// смена инпута
		setFromPrice(value)
		// console.log(fromPrice)
	}

		const onChengeToValue = (value) => {
		// смена инпута
		setToPrice(value)
		// console.log(toPrice)
	}

	const onChengeFromCarency = (cur) => {
		// смена валюты
		setFromCurrency(cur)
		// console.log(fromCurrency)
	}

		const onChengeToCarency = (cur) => {
		// смена валюты
		setToCurrency(cur)
		// console.log(toCurrency)
	}

	return (
		<div className="App">
			<div className='block_main'>
				<List
					valute={valute}
					setSelectedValute={setSelectedValute}
					selectedValute={selectedValute} />

				<ListConverter
					selectedValute={selectedValute}
					onChengeValue={onChengeValue}
					value={value}
					total={total} />
			</div>
			<Converter 
			fromPrice={fromPrice} 
			toPrice={toPrice}
			value={value} 
			onChengeFromValue={onChengeFromValue}
			onChengeToValue={onChengeToValue}
			onChengeFromCarency={onChengeFromCarency}
			onChengeToCarency={onChengeToCarency}
			fromCurrency={fromCurrency}
			toCurrency={toCurrency}
			/>
		</div>
	);
}

export default App;
