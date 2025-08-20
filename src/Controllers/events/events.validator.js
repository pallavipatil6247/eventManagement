import { Joi } from 'express-validation';

export const list = {
  params: Joi.object({
    pageNumber : Joi.number().required(),
    pageSize : Joi.number().required(),
  })
}

export const id = {
  params: Joi.object({
    id : Joi.number().required(),
  })
}