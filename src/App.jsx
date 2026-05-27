import './App.css';
import UserProfileContainer from './with-pattern/components/profile/UserProfileContainer';

function App() {
	return (
		<div className='flex flex-col items-center'>
			<UserProfileContainer userId={1} />
		</div>
	);
}

export default App;
