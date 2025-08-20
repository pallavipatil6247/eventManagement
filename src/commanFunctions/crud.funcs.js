/* eslint-disable no-unused-vars */
import { sequelize } from '../Models/index';
import { QueryTypes } from 'sequelize';


export const getDataWithRawQuery = async (schema, filter = '') => {
  let query = `SELECT * FROM ${schema}`;
  if (filter !== '') {
    query = query + ' ' + filter;
  }

  const result = await sequelize.query(`${query}`, {
    type: QueryTypes.SELECT,
  });
  return result;
};

export const create = async (schema, body, transaction = null) => {
  const result = await schema.create(body, { transaction });
  return result;
};

export const findAndCreate = async (
  schema,
  body,
  filter = {},
  getRecordIfFound = false,
  transaction = null
) => {
  if (Object.keys(filter).length) {
    filter = { ...filter, isDeleted: 0 };
  }
  const findResult = await schema.findOne({
    where: filter,
    transaction,
  });
  if (!findResult) {
    const result = await schema.create(body, { transaction });
    return result;
  } else {
    if (getRecordIfFound) return findResult;
    return { error: "Duplicate Entry Found" };
  }
};

export const bulkCreate = async (schema, body, transaction = null) => {
  const result = await schema.bulkCreate(body, {
    transaction,
  });
  return result;
};

export const getOne = async (
  schema,
  filter,
  attributes,
  include,
  order,
  transaction = null,
  group
) => {
  let query = {
    where: filter,
  };
  if (attributes) {
    query = {
      ...query,
      attributes,
    };
  }
  if (include) {
    query = {
      ...query,
      include,
    };
  }
  if (order) {
    query = {
      ...query,
      order,
    };
  }
  if (transaction) {
    query = {
      ...query,
      transaction,
    };
  }
  if (group) {
    query = {
      ...query,
      group,
    };
  }
  const result = await schema.findOne(query);
  return result;
};


export const findOne = async (
  schema,
  filterForCheck,
  filterForDuplicateEntry,
  checkForDuplicateEntry = false,
  raw = false,
  options = {}
) => {
  const findResult = await schema.findOne({
    where: filterForCheck,
    raw,
    ...options, // add extra options only if provided
  });

  // Duplicate check if requested
  if (filterForDuplicateEntry && checkForDuplicateEntry) {
    const findDuplicateResult = await schema.findOne({
      where: filterForDuplicateEntry,
      ...options,
    });
    if (findDuplicateResult) {
      return { error: "Duplicate Entry Found" };
    }
  }

  if (findResult) {
    return findResult;
  } else {
    return { error: "Record not found" };
  }
};

export const findAndUpdate = async (
  schema,
  body,
  filter,
  filterForCheck,
  transaction = null,
  filterForDuplicateEntry,
  checkForDuplicateEntry = false
) => {
  const findResult = await schema.findOne({
    where: filterForCheck,
    transaction,
  });
  if (filterForDuplicateEntry && checkForDuplicateEntry) {
    const findDuplicateResult = await schema.findOne({
      where: filterForDuplicateEntry,
      transaction,
    });
    if (findDuplicateResult) return { error: "Duplicate entry found" };
  }
  if (findResult) {
    const result = await schema.update(body, {
      where: filter,
      individualHooks: true,
      transaction,
    });
    return result;
  } else {
    return { error: "Record Not found" };
  }
};

export const findAndDelete = async (
  schema,
  body,
  filter,
  transaction = null
) => {
  const findResult = await schema.findOne({
    where: filter,
  });
  if (findResult?.isDeleted) return { error: "record has been already deleted" };
  if (findResult) {
    const result = await schema.update(body, {
      where: filter,
      individualHooks: true,
      transaction,
    });
    return result;
  } else {
    return { error:  "Record Not found" };
  }
};

export const updateAd = async (schema, body, filter) => {
  const result = await schema.update(body, {
    where: filter,
  });
  return result;
};

export const getAll = async (
  schema,
  filter,
  attributes,
  include,
  order,
  limit,
  transaction = null
) => {
  let query = {
    where: filter,
  };
  if (attributes) {
    query = {
      ...query,
      attributes,
    };
  }
  if (include) {
    query = {
      ...query,
      include,
    };
  }
  if (order) {
    query = {
      ...query,
      order,
    };
  }
  if (limit) {
    query = {
      ...query,
      limit,
    };
  }
  const result = await schema.findAll(query, transaction);
  return result;
};

export const getAllData = async (schema, filter = {}) => {
  const result = await schema.findAll(filter);
  return result;
};

export const deleteRow = async (schema, filter = {}, transaction = null) => {
  const result = await schema.destroy({
    where: filter,
    transaction,
  });
  return result;
};

export const getAllWithPagination = async (
  schema,
  filter,
  attributes,
  include,
  order,
  pageIndex = 0,
  pageSize = 20
) => {
  let query = {
    where: filter,
  };
  if (attributes) {
    query = {
      ...query,
      attributes,
    };
  }
  if (include) {
    query = {
      ...query,
      include,
    };
  }
  if (order) {
    query = {
      ...query,
      order,
    };
  }
  if (pageIndex || pageSize) {
    query = {
      ...query,
      offset: pageIndex * pageSize,
      limit: parseInt(pageSize),
    };
  }
  const result = await schema.findAndCountAll(query);
  return result;
};

export const createAdminNotes = async (adminNotes, id) => {
  const result = await sequelize.query(
    `INSERT INTO adminNotesMaster 
    (
      ${id.key},
      adminNotes
    )
     VALUES 
    (
      :${id?.key},
      :adminNotes
    )
    ;`,
    {
      replacements: {
        [id.key]: id.value,
        adminNotes: adminNotes,
      },
      type: QueryTypes.INSERT,
    }
  );

  return result;
};

export const deleteAll = async (schema, filter, transaction = null) => {
  const result = await schema.update(
    { isDeleted: 1 },
    {
      where: filter,
      individualHooks: true,
      transaction,
    }
  );
  return result;
};

export const hardDeleteAll = async (schema, filter, transaction = null) => {
  const result = await schema.update(
    { isDeleted: 1 },
    {
      where: filter,
      individualHooks: true,
      transaction,
    }
  );
  return result;
};

