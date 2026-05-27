import PropTypes from 'prop-types';

const Post = ({ post }) => {
	return (
		<div key={post.id} className='post-card'>
			<h3>{post.title}</h3>
			<p>{post.content.substring(0, 150)}...</p>
			<span className='post-date'>
				{new Date(post.createdAt).toLocaleDateString()}
			</span>
		</div>
	);
};

Post.propTypes = {
	post: PropTypes.shape({
		id: PropTypes.number.isRequired,
		title: PropTypes.string.isRequired,
		content: PropTypes.string.isRequired,
		createdAt: PropTypes.string.isRequired,
	}).isRequired,
};

export default Post;
