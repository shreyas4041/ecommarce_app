import {
  Box,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  TextField,
  Select,
  MenuItem,
  Paper,
  Stack,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductViewDialog from "../dialogs/ProductViewDialog";
import ProductEditDialog from "../dialogs/ProductEditDialog";
import ProductCreateDialog from "../dialogs/ProductCreateDialog";
import {
  getProducts,
  getCategories,
  deleteProduct,
} from "../utils/actions/products";

const Products = () => {
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products.products);
  const categories = useSelector((state) => state.products.categories);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [selected, setSelected] = useState(null);
  const [edit, setEdit] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);

  useEffect(() => {
    dispatch(getProducts());
    dispatch(getCategories());
  }, [dispatch]);

  const filteredProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (!category || p.category === category)
  );

  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      dispatch(deleteProduct(id));
    }
  };

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <Box px={3} pt={3} pb={2}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Stack direction="row" spacing={2}>
            <TextField
              size="small"
              label="Search product"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <Select
              size="small"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              displayEmpty
              sx={{ minWidth: 160 }}
            >
              <MenuItem value="">All Categories</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </Select>
          </Stack>

          <Button variant="contained" onClick={() => setCreateOpen(true)}>
            + Add Product
          </Button>
        </Box>
      </Box>

      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          px: 3,
          pb: 3,
        }}
      >
        <Paper elevation={3}>
          <Table stickyHeader>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell>
                  <b>Title</b>
                </TableCell>
                <TableCell>
                  <b>Price</b>
                </TableCell>
                <TableCell>
                  <b>Category</b>
                </TableCell>
                <TableCell>
                  <b>Desciption</b>
                </TableCell>
                <TableCell align="center">
                  <b>Actions</b>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredProducts.map((p) => (
                <TableRow key={p.id} hover>
                  <TableCell>{p.title}</TableCell>
                  <TableCell>${p.price}</TableCell>
                  <TableCell>{p.category}</TableCell>
                  <TableCell>{p.description}</TableCell>
                  <TableCell align="center">
                    <Stack direction="row" spacing={1} justifyContent="center">
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => setSelected(p)}
                      >
                        View
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => setEdit(p)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="small"
                        color="error"
                        variant="outlined"
                        onClick={() => handleDelete(p.id)}
                      >
                        Delete
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Box>

      <ProductViewDialog product={selected} onClose={() => setSelected(null)} />
      <ProductEditDialog product={edit} onClose={() => setEdit(null)} />
      <ProductCreateDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />
    </Box>
  );
};

export default Products;
