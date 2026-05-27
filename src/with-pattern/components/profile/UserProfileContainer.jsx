import axios from 'axios';
import PropTypes from 'prop-types';
import { useCallback, useEffect, useState } from 'react';
import UserProfilePresenter from './UserProfilePresenter';

const UserProfileContainer = ({ userId }) => {
	const [user, setUser] = useState(null);
	const [posts, setPosts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const fetchUserData = useCallback(async () => {
		try {
			setLoading(true);
			const response = await axios.get(
				`${import.meta.env.VITE_API_BASE_URL}/api/users/${userId}`,
			);
			setUser(response.data);
		} catch (err) {
			setError('Failed to fetch user data');
		} finally {
			setLoading(false);
		}
	}, [userId]);

	const fetchUserPosts = useCallback(async () => {
		try {
			const response = await axios.get(
				`${import.meta.env.VITE_API_BASE_URL}/api/users/${userId}/posts`,
			);
			setPosts(response.data);
		} catch (err) {
			console.error('Failed to fetch posts');
		}
	}, [userId]);

	useEffect(() => {
		fetchUserData();
		fetchUserPosts();
	}, [fetchUserData, fetchUserPosts]);

	const handleTry = () => {
		fetchUserData();
	};

	const handleUpdateUser = async (userId, updatedData) => {
		try {
			const response = await axios.put(
				`${import.meta.env.VITE_API_BASE_URL}/api/users/${userId}`,
				updatedData,
			);
			setUser(response.data);
			return { success: true };
		} catch (error) {
			return { success: false, error: error.response.data.message };
		}
	};
	return (
		<div>
			<UserProfilePresenter
				user={user}
				posts={posts}
				loading={loading}
				error={error}
				onTry={handleTry}
				onUpdateUser={handleUpdateUser}
			/>
		</div>
	);
};

UserProfileContainer.propTypes = {
	userId: PropTypes.number.isRequired,
};

export default UserProfileContainer;
