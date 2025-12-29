import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  IconButton,
  DialogActions,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const ProductViewDialog = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <Dialog open onClose={onClose}>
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
        {product.title}
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Typography>Price: ${product.price}</Typography>
        <Typography>Description: {product.description}</Typography>
        <Typography>Category: {product.category}</Typography>
      </DialogContent>
      <DialogActions>
        <Button variant="outlined" onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductViewDialog;
