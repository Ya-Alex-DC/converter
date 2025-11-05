import classes from 'classnames'
import { ConverterState } from "../type"

const defaultCurrencies = ['RUB', 'USD', 'EUR', 'BYN']

interface ConverterProps {
  state: ConverterState;
  onChange: (
    type: keyof ConverterState,
    value: Partial<ConverterState[typeof type]>
  ) => void;
}

export const Converter = ({ state, onChange }: ConverterProps) => {
	const { currency, price } = state;

	return (
		<div className="converter_block">
			<h1>КОНВЕРТЕР</h1>
			<div className="block_1">
				<div className="block_2">
					<ul className="converter_list">
						{
							defaultCurrencies.map((cur) => (
								<li
									key={cur}
									className={classes('list_elem1', {
										active: currency.from === cur
									})}

									onClick={() => onChange('currency', { from: cur })}>
									{cur}</li>
							))
						}
					</ul>
					<input className="converter_input"
						onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('price', { from: +e.target.value })}
						type="number"
						value={price.from}
						placeholder="0"></input>
				</div>

				<div className="block_2">
					<ul className="converter_list">
						{
							defaultCurrencies.map((cur) => (
								<li className={classes('list_elem1', {
									active: currency.to === cur
								})}
									onClick={() => onChange('currency', { to: cur })}
									key={cur}>
									{cur}
								</li>
							))
						}
					</ul>
					<input className="converter_input"
						onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('price', { to: +e.target.value })}
						type="number"
						value={price.to}
						placeholder="0"></input>
				</div>
			</div>

		</div>
	)
}