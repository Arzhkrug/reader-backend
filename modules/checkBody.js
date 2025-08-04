function checkBody(body, keys) {
  let isValid = true;

  for (const field of keys) {
    if (!body[field] || body[field] === '') {
      isValid = false;
    }
  }

  return isValid;
}

function checkBodyPut(body, allowedFields) {

  return allowedFields.some(field => {
    return body[field] && body[field].toString().trim() !== '';
  });
  
}

module.exports = { checkBody, checkBodyPut };
