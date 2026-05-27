import PropTypes from 'prop-types';
import Post from './Post';

const PostsList = ({ posts }) => {
	return (
		<div className='user-posts'>
			<h2>Recent Posts ({posts.length})</h2>
			{posts.length === 0 ? (
				<p>No posts yet.</p>
			) : (
				posts.map((post) => <Post key={post.id} post={post} />)
			)}
		</div>
	);
};

PostsList.propTypes = {
	posts: PropTypes.array.isRequired,
};

export default PostsList;
