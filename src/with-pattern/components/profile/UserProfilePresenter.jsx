import PropTypes from 'prop-types';
import { useState } from 'react';
import ErrorMessage from '../common/ErrorMessage';
import LoadingSpinner from '../common/LoadingSpinner';
import PostsList from '../post/PostsList';
import ProfileHeader from './ProfileHeader';

const UserProfilePresenter = ({
	user,
	posts,
	loading,
	error,
	onTry,
	onUpdateUser,
}) => {
	const [isEditing, setIsEditing] = useState(false);
	const [formData, setFormData] = useState({});

	if (loading) {
		return <LoadingSpinner message='Loading user profile ' />;
	}

	if (error) {
		return (
			<ErrorMessage
				title='Error loading profile'
				message={error}
				onTry={onTry}
			/>
		);
	}

	const handleSaveProfile = async () => {
		try {
			await onUpdateUser(user.id, formData);
			setIsEditing(false);
		} catch (err) {
			console.error('Failed to update profile:', err);
		}
	};

	const handleCancelEdit = () => {
		setIsEditing(false);
		setFormData({
			name: user.name,
			email: user.email,
			bio: user.bio,
		});
	};

	const handleInputChange = (field, value) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	return (
		<div>
			<ProfileHeader
				user={user}
				isEditing={isEditing}
				formData={formData}
				onIsEdit={() => setIsEditing(true)}
				onCancelEdit={handleCancelEdit}
				onInputChange={handleInputChange}
				onSaveProfile={handleSaveProfile}
			/>
			<PostsList posts={posts} isEditing={isEditing} />
		</div>
	);
};

UserProfilePresenter.propTypes = {
	user: PropTypes.object,
	posts: PropTypes.array,
	loading: PropTypes.bool,
	error: PropTypes.string,
	onTry: PropTypes.func,
	onUpdateUser: PropTypes.func.isRequired,
};

export default UserProfilePresenter;
