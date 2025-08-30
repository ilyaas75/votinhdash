import PropTypes from 'prop-types';

const StatCard = ({ title, value, color }) => {
  return (
    <div className={`p-6 rounded-lg shadow ${color.split(' ')[0]}`}>
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <p className={`mt-2 text-3xl font-semibold ${color.split(' ')[1] || ''}`}>
        {value}
      </p>
    </div>
  );
};

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  color: PropTypes.string.isRequired,
};

export default StatCard;