export const ListConverter = ({ selectedValute, onChengeValue, value, total }) => {
	return (
		<div className="ListConverter_block">
			<h2>{selectedValute ? selectedValute.Name : 'Выберите валюту'}</h2>
			<input
				value={value}
				onChange={(e) => onChengeValue(e.target.value)}
				type="number"
				placeholder="Введите сумму...."></input>
			<p className="total">ИТОГО: {total} </p>
		</div>
	)
}