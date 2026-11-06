const createProfileFormData = (fields, birthDay) => {
  const formData = new FormData();

  Object.entries({
    ...fields,
    BirthDay: birthDay,
  }).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, String(value));
    }
  });

  return formData;
};

export default createProfileFormData;