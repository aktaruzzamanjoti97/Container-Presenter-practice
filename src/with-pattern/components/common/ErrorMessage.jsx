import PropTypes from 'prop-types';

const ErrorMessage = ({ title, message, onTry }) => {
	return (
		<div className='error-container'>
			<h3>{title}</h3>
			<p>{message}</p>
			<button onClick={onTry}>Try Again</button>
		</div>
	);
};

ErrorMessage.propTypes = {
	title: PropTypes.string,
	message: PropTypes.string,
	onTry: PropTypes.func,
};

export default ErrorMessage;
