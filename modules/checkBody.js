//Verifie si les champs sont bien complétés
function checkBody(body, keys) {
  let isValid = true;
  for (const field of keys) {
    if (!body[field] || body[field] === "") {
      isValid = false;
    }
  }
  return isValid;
}

//Vérifie si au moins un des champs a été modifié et est bien complété
function checkBodyPut(body, allowedFields) {
  return allowedFields.some((field) => {
    return body[field] && body[field].toString().trim() !== "";
  });
}

module.exports = { checkBody, checkBodyPut };
