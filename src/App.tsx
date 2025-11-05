import { List } from './components/List';
import { ListConverter } from './components/listConverter';
import { Converter } from './components/converter';
import { useState, useEffect } from "react";
import './App.css';
import { ValuteM, ConverterState } from './type';


const INITIAL_STATE = {
	currency: { from: 'RUB', to: 'USD' },
	price: { from: 0, to: 0 },
};

function App() {
	const [valute, setValute] = useState<ValuteM[]>([])
	const [value, setValue] = useState<number>(0)
	const [selectedValute, setSelectedValute] = useState<ValuteM | null>(null);
	const [total, setTotal] = useState<string>('')
	const [converterState, setConverterState] = useState<ConverterState>(INITIAL_STATE);


	const onChange = <K extends keyof ConverterState>(
		type: K,
		value: Partial<ConverterState[K]>
	) => {
		setConverterState((prev) => ({
			...prev,
			[type]: { ...prev[type], ...value },
		}));
	};

	useEffect(() => {
		fetch('https://www.cbr-xml-daily.ru/daily_json.js')
			.then(res => res.json())
			.then((json) => {
				const valuteArray = Object.values(json.Valute) as ValuteM[];
				setValute(valuteArray)
			}).catch(err => {
				console.warn(err)
				alert('Ошибка')
			})
	}, [])

	const getRate = (code: string): number => {
		if (code === 'RUB') return 1;
		const currency = valute.find((v) => v.CharCode === code);
		return currency ? currency.Value : 1;
	};

	useEffect(() => {
		if (!valute.length) return;

		const fromRate = getRate(converterState.currency.from);
		const toRate = getRate(converterState.currency.to);

		const result = (converterState.price.from * fromRate) / toRate;

		onChange('price', { to: result.toFixed(2) });
	}, [converterState.price.from, converterState.currency.from, converterState.currency.to, valute])


	const onChangeValue = (value: number) => {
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
					onChangeValue={onChangeValue}
					value={value}
					total={total} />
			</div>
			<Converter
				state={converterState}
				onChange={onChange}
			/>
		</div>
	);
}

export default App;
