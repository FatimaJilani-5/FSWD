import { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function AdminModal() {
  const { isAdminOpen, setIsAdminOpen, addProduct } = useStore();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Skincare');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');

  if (!isAdminOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !price) return;
    const ok = await addProduct({ name, price, category, imageUrl, description });
    if (ok) {
      setName('');
      setPrice('');
      setImageUrl('');
      setDescription('');
      setIsAdminOpen(false);
    }
  };

  return (
    <div className="modal-center" onClick={() => setIsAdminOpen(false)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <h3>Add Product to Catalog</h3>
          <button className="btn-glass" onClick={() => setIsAdminOpen(false)}>✕</button>
        </div>
        <form onSubmit={handleSubmit} className="form-row">
          <input
            type="text"
            placeholder="Product Name (e.g. Velvet Rose Lip Oil)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="number"
              step="0.01"
              placeholder="Price ($)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Skincare">Skincare</option>
              <option value="Lip Care">Lip Care</option>
              <option value="Makeup">Makeup</option>
              <option value="Fragrance">Fragrance</option>
            </select>
          </div>
          <input
            type="url"
            placeholder="Image URL (optional — auto-fills by category)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <textarea
            rows="2"
            placeholder="Short product description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit" className="btn-primary">Publish Product</button>
        </form>
      </div>
    </div>
  );
}