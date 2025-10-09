import classes from 'classnames'

const defaultCurremcies = ['RUB', 'USD', 'EUR', 'BYN']

export const Converter = ({ fromPrice, onChengeFromValue, onChengeFromCarency, fromCurrency, onChengeToCarency, toCurrency, toPrice, onChengeToValue }) => {

	return (
		<div className="converter_block">
			<h1>КОНВЕРТЕР</h1>
			<div className="block_1">
				<div className="block_2">
					<ul className="converter_list">
						{
							defaultCurremcies.map((cur) => (
								<li className={classes('list_elem1', {
									active: fromCurrency === cur
								})}

									onClick={() => onChengeFromCarency(cur)}
									key={cur}>{cur}</li>
							))
						}
					</ul>
					<input className="converter_input"
						onChange={(e) => onChengeFromValue(e.target.value)}
						type="number"
						value={fromPrice}
						placeholder={0}></input>
				</div>

				<div className="block_2">
					<ul className="converter_list">
						{
							defaultCurremcies.map((cur) => (
								<li className={classes('list_elem1', {
									active: toCurrency === cur
								})}
									onClick={() => onChengeToCarency(cur)}
									key={cur}>
									{cur}
								</li>
							))
						}
					</ul>
					<input className="converter_input"
						onChange={(e) => onChengeToValue(e.target.value)}
						type="number"
						value={toPrice}
						placeholder={0}></input>
				</div>
			</div>

		</div>
	)
}