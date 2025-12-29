import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Box,
  DialogActions,
  IconButton,
} from "@mui/material";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { createProduct } from "../utils/actions/products";
import { toast } from "react-toastify";
import CloseIcon from "@mui/icons-material/Close";

const ProductCreateDialog = ({ open, onClose }) => {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const handleCreate = async () => {
    const success = await dispatch(createProduct(form));

    if (success !== false) {
      toast.success("Product created successfully");
      onClose();
      setForm({
        title: "",
        price: "",
        category: "",
        image: "",
        description: "",
      });
    } else {
      toast.error("Failed to create product");
    }
  };

  return (
    <Dialog open={open} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "6px 12px",
          borderBottom: "none",
          fontWeight: "bold",
          fontSize: "1.1rem",
        }}
      >
        Add Product
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Box display="flex" flexDirection="column" gap={2} mt={1}>
          <TextField
            size="small"
            label="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <TextField
            size="small"
            label="Price"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <TextField
            size="small"
            label="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <TextField
            size="small"
            label="Description"
            multiline
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleCreate}>
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductCreateDialog;
