import { config, databases, ID } from "./appwrite";
import { Query } from "appwrite";

// Fetch all data entries
export const getData = async () => {
  try {
    const response = await databases.listDocuments(config.db, config.col.data);
    return response;
  } catch (error) {
    throw error;
  }
};

// Fetch data by userId
export const getDataByUserId = async (userId) => {
  try {
    const response = await databases.listDocuments(config.db, config.col.data, [
      Query.equal('userId', userId)
    ]);
    return response;
  } catch (error) {
    throw error;
  }
};

// Add a new data entry
export const addData = async (title, userId) => {
  try {
    const newData = await databases.createDocument(
      config.db,
      config.col.data,
      ID.unique(),
      { title, completed: false, userId }
    );
    return newData;
  } catch (error) {
    throw error;
  }
};

// Delete a data entry by ID
export const removeData = async (id) => {
  try {
    await databases.deleteDocument(config.db, config.col.data, id);
  } catch (error) {
    throw error;
  }
};

// Toggle completion status of a data entry
export const toggleData = async (id, completed) => {
  try {
    const updatedData = await databases.updateDocument(
      config.db,
      config.col.data,
      id,
      { completed: !completed }
    );
    return updatedData;
  } catch (error) {
    throw error;
  }
};

// Get a single data entry by ID
export const getDataById = async (id) => {
  const response = await databases.getDocument(config.db, config.col.data, id);
  return response;
};

// Update a data entry with custom data
export const updateData = async (id, data) => {
  const updatedData = await databases.updateDocument(
    config.db,
    config.col.data,
    id,
    data
  );
  return updatedData;
};