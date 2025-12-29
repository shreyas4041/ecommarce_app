import axios from "axios";
import {
  GET_PRODUCTS,
  GET_PRODUCT_BY_ID,
  CREATE_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT,
  GET_CATEGORIES,
} from "../constants/action-types";
import { LOGOUT_SUCCESS } from "../constants/action-types";
import { toast } from "react-toastify";

const BASE_URL = "https://fakestoreapi.com";

export const getProducts = () => async (dispatch) => {
  await axios
    .get(`${BASE_URL}/products`)
    .then((res) => {
      dispatch({
        type: GET_PRODUCTS,
        payload: res.data,
      });
    })
    .catch((err) => {
      if (err.response?.status === 401) {
        dispatch({ type: LOGOUT_SUCCESS });
      }
      toast.error("Failed to load products");
    });
};

export const getProductById = (id) => async (dispatch) => {
  await axios
    .get(`${BASE_URL}/products/${id}`)
    .then((res) => {
      dispatch({
        type: GET_PRODUCT_BY_ID,
        payload: res.data,
      });
    })
    .catch(() => {
      toast.error("Failed to load product");
    });
};

export const createProduct = (payload) => async (dispatch) => {
  await axios
    .post(`${BASE_URL}/products`, payload)
    .then((res) => {
      dispatch({
        type: CREATE_PRODUCT,
        payload: res.data,
      });
      toast.success("Product created successfully");
    })
    .catch(() => {
      toast.error("Failed to create product");
    });
};

export const updateProduct = (id, payload) => async (dispatch) => {
  await axios
    .put(`${BASE_URL}/products/${id}`, payload)
    .then((res) => {
      dispatch({
        type: UPDATE_PRODUCT,
        payload: res.data,
      });
      toast.success("Product updated successfully");
    })
    .catch(() => {
      toast.error("Failed to update product");
    });
};

export const deleteProduct = (id) => async (dispatch) => {
  await axios
    .delete(`${BASE_URL}/products/${id}`)
    .then(() => {
      dispatch({
        type: DELETE_PRODUCT,
        payload: id,
      });
      toast.success("Product deleted successfully");
    })
    .catch(() => {
      toast.error("Failed to delete product");
    });
};

export const getCategories = () => async (dispatch) => {
  await axios
    .get(`${BASE_URL}/products/categories`)
    .then((res) => {
      dispatch({
        type: GET_CATEGORIES,
        payload: res.data,
      });
    })
    .catch(() => {
      toast.error("Failed to load categories");
    });
};

export const getLimitedProducts = (limit) => async (dispatch) => {
  try {
    const res = await axios.get(`${BASE_URL}/products?limit=${limit}`);

    dispatch({
      type: GET_PRODUCTS,
      payload: res.data,
    });
  } catch (err) {
    console.error("Failed to fetch limited products");
  }
};

export const getProductsByCategory = (category) => async (dispatch) => {
  try {
    const res = await axios.get(`${BASE_URL}/products/category/${category}`);

    dispatch({
      type: GET_PRODUCTS,
      payload: res.data,
    });
  } catch (err) {
    console.error("Failed to fetch category products");
  }
};
