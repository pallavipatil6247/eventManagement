export const successResponse = (req, res, data, message) => {
  return res.send({
    error: false,
    success: true,
    message: message,
    data: {
      successResult: data,
    },
  });
};

export const failResponse = (req, res, data, message) => {
  return res.send({
    error: false,
    success: false,
    message: message,
    data: {
      errorResult: data,
    },
  });
};

export const errorResponse = (req, res, errorDesc, errorKey, resCode = 500) => {
  console.log('>>>>>>>>>>>>>   ERROR\n', errorDesc);
  return res.status(resCode).send({
    error: true,
    errorKey,
    errorDesc: errorDesc,
    errorMessage: errorDesc.message,
    errorStack: errorDesc.stack,
  });
};