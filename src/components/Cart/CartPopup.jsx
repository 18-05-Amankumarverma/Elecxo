import React, { useState } from 'react';
import { IoBagHandleOutline } from 'react-icons/io5';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  IconButton,
  Typography,
  Divider,
  Box,
  Badge,
  Card,
  CardContent,
  Chip
} from '@mui/material';
import {
  ShoppingCart,
  Add,
  Remove,
  Delete,
  Close
} from '@mui/icons-material';

import { useNavigate } from 'react-router';

export default function CartPopup() {

  const redirect = useNavigate()

  const [open, setOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 89.99,
      quantity: 2,
      image: '🎧',
      category: 'Electronics'
    },
    {
      id: 2,
      name: 'Coffee Beans',
      price: 24.50,
      quantity: 1,
      image: '☕',
      category: 'Food'
    },
    {
      id: 3,
      name: 'Running Shoes',
      price: 129.99,
      quantity: 1,
      image: '👟',
      category: 'Sports'
    },
    {
      id: 4,
      name: 'Plant Pot',
      price: 15.75,
      quantity: 3,
      image: '🪴',
      category: 'Home'
    }
  ]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);



  return (
    <Box>
      {/* Floating Cart Button */}
      <IoBagHandleOutline
        className='text-3xl cursor-pointer '
        onClick={handleOpen}
      />

      {/* Cart Dialog - Medium Size */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="xs"
        PaperProps={{
          sx: {
            borderRadius: 2,
            height: '500px',
            maxWidth: '400px',
            width: '90vw'
          }
        }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pb: 1,
            px: 2,
            pt: 2
          }}
        >
          <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
            Shopping Cart
          </Typography>
          <IconButton onClick={handleClose} size="small">
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ px: 0 }}>
          {
          cartItems.length === 0 ? (
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                py: 4
              }}
            >
              <ShoppingCart sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
              <Typography variant="body1" color="text.secondary">
                Your cart is empty
              </Typography>
            </Box>
          ) : (
            <List sx={{ px: 0 }}>
              {cartItems.map((item, index) => (
                <React.Fragment key={item.id}>
                  <ListItem
                    sx={{
                      px: 2,
                      py: 1.5,
                      '&:hover': {
                        backgroundColor: 'action.hover'
                      }
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar
                        sx={{
                          bgcolor: 'primary.light',
                          fontSize: '1.2rem',
                          width: 42,
                          height: 42
                        }}
                      >
                        {item.image}
                      </Avatar>
                    </ListItemAvatar>

                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                          <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '0.9rem' }}>
                            {item.name}
                          </Typography>
                          <Chip
                            label={item.category}
                            size="small"
                            // color={}
                            variant="outlined"
                            sx={{ fontSize: '0.7rem', height: '20px' }}
                          />
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body1" color="primary" sx={{ fontWeight: 600, fontSize: '0.95rem' }}>
                            ${item.price.toFixed(2)}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                            <IconButton
                              size="small"
                              sx={{ mr: 0.5, p: 0.3 }}
                            >
                              <Remove fontSize="small" />
                            </IconButton>
                            <Typography
                              variant="body2"
                              sx={{
                                mx: 1,
                                minWidth: '16px',
                                textAlign: 'center',
                                fontWeight: 500
                              }}
                            >
                              {item.quantity}
                            </Typography>
                            <IconButton
                              size="small"
                              sx={{ ml: 0.5, p: 0.3 }}
                            >
                              <Add fontSize="small" />
                            </IconButton>
                            <IconButton
                              size="small"
                              sx={{ ml: 1, color: 'error.main', p: 0.3 }}
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          </Box>
                        </Box>
                      }
                    />
                  </ListItem>
                  {index < cartItems.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </DialogContent>

        {cartItems.length > 0 && (
          <DialogActions sx={{ flexDirection: 'column', alignItems: 'stretch', p: 2 }}>


            <Box sx={{ display: 'flex', gap: 1,width:"100%" }}>
              <button
                className="w-1/2  mt-2 uppercase border-[1px] border-blue-950 text-black text-xs p-3 rounded font-semibold "
                onClick={handleClose}
                sx={{ flex: 1, py: 1, fontSize: '0.85rem' }}
              >
                Continue Shopping
              </button>
              <button
                className="w-1/2 mt-2 uppercase bg-blue-900 text-white text-xs p-3 rounded font-semibold"
                sx={{ flex: 1, py: 1, fontSize: '0.85rem' }}
                onClick={() => {
                  alert('Proceeding to checkout...');
                  redirect('/checkout')
                  handleClose();
                }}
              >
                Checkout
              </button>
            </Box>
          </DialogActions>
        )}
      </Dialog>
    </Box>
  );
}