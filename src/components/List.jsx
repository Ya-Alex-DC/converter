import classNames from 'classnames'

export const List = ({valute, setSelectedValute, selectedValute}) => {
	return (
			<div className="list_block">
				<h1>Относительно рубля</h1>
				<ul className="list_item">
					{
						valute.map(e =>  (
							<li onClick={()=> setSelectedValute(e)}
							 key={e.CharCode}

				          className={classNames('list_elem', {
								selected: selectedValute?.CharCode === e.CharCode
							 })}>
								<p>{e.CharCode}</p>
						 		<p>{e.Name}</p>
						  		<p>{e.Value}</p>
							</li>		
						))						
					}
				</ul>
			</div>
	)
}