const { parseData } = require('../utils/parseInput');

exports.handleBfhl = (req, res) => {
  const { data } = req.body;
  if (!Array.isArray(data)) {
    return res.status(400).json({ is_success: false, message: '"data" must be an array' });
  }

  try {
    const parsed = parseData(data);

    // Required env vars (set these before deploying/local testing)
    const fullName = (process.env.FULL_NAME || 'john_doe').toLowerCase();
    const dob = process.env.DOB || '01011990';        // ddmmyyyy
    const email = process.env.EMAIL || 'john@xyz.com';
    const rollNumber = process.env.ROLL_NUMBER || 'ABCD123';

    const user_id = `${fullName.replace(/\s+/g, '_')}_${dob}`;

    const response = {
      is_success: true,
      user_id,
      email,
      roll_number: rollNumber,
      odd_numbers: parsed.oddNumbers,            // strings
      even_numbers: parsed.evenNumbers,          // strings
      alphabets: parsed.alphabets,               // uppercase strings
      special_characters: parsed.specialCharacters,
      sum: String(parsed.sum),                   // must be string
      concat_string: parsed.concatString
    };

    return res.status(200).json(response);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ is_success: false, message: 'Internal server error' });
  }
};
