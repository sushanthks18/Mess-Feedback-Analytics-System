import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    Edit2,
    Trash2,
    Copy,
    Star,
    Utensils,
    X,
    TrendingUp,
    AlertCircle
} from 'lucide-react';
import OwnerDashboardLayout from '../../../components/layout/OwnerDashboardLayout';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Textarea } from '../../../components/ui/textarea';
import { Checkbox } from '../../../components/ui/checkbox';
import { Label } from '../../../components/ui/label';
import { Badge } from '../../../components/ui/badge';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import api from '../../../lib/axios';

const CATEGORIES = ['All', 'Main', 'Side', 'Beverage', 'Dessert'];

const MenuManagementPage = () => {
    // State
    const [menuItems, setMenuItems] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<any>(null); // For detail/edit

    // Edit/Create State
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);

    // Form State for New/Edit Item
    const [newItem, setNewItem] = useState({
        name: '',
        category: 'Main',
        description: '',
        isVeg: true,
        imageUrl: '',
        availableFor: ['Lunch', 'Dinner']
    });

    // Fetch Menu Items
    useEffect(() => {
        fetchMenuItems();
    }, []);

    const fetchMenuItems = async () => {
        try {
            setLoading(true);
            const response = await api.get('/menu');
            setMenuItems(response.data);
        } catch (error) {
            console.error("Failed to fetch menu items", error);
            toast.error("Failed to fetch menu items");
        } finally {
            setLoading(false);
        }
    };

    const handleSaveItem = async () => {
        try {
            if (!newItem.name || !newItem.category) {
                toast.error("Please fill in Name and Category");
                return;
            }

            const payload = {
                ...newItem,
                category: newItem.category.toLowerCase(),
                availableFor: newItem.availableFor.map(m => m.toLowerCase())
            };

            if (isEditing && editId) {
                await api.put(`/menu/${editId}`, payload);
                toast.success("Menu item updated successfully!");
            } else {
                await api.post('/menu', payload);
                toast.success("Menu item added successfully!");
            }

            setIsAddModalOpen(false);
            resetForm();
            fetchMenuItems();
            if (selectedItem && isEditing) setSelectedItem(null); // Close detail if editing currently open item
        } catch (error: any) {
            console.error("Failed to save item", error);
            toast.error(error.response?.data?.message || "Failed to save item");
        }
    };

    const handleDeleteItem = async (id: string) => {
        if (!window.confirm("Are you sure you want to delete this item?")) return;
        try {
            await api.delete(`/menu/${id}`);
            toast.success("Item deleted successfully");
            setSelectedItem(null);
            fetchMenuItems();
        } catch (error: any) {
            toast.error("Failed to delete item");
        }
    };

    const resetForm = () => {
        setNewItem({ name: '', category: 'Main', description: '', isVeg: true, imageUrl: '', availableFor: ['Lunch', 'Dinner'] });
        setIsEditing(false);
        setEditId(null);
    };

    const openAddModal = () => {
        resetForm();
        setIsAddModalOpen(true);
    };

    const openEditModal = (item: any) => {
        setNewItem({
            name: item.name,
            category: item.category.charAt(0).toUpperCase() + item.category.slice(1), // Capitalize for select match
            description: item.description || '',
            isVeg: item.isVeg !== undefined ? item.isVeg : true,
            imageUrl: item.imageUrl || '',
            availableFor: item.availableFor ? item.availableFor.map((m: string) => m.charAt(0).toUpperCase() + m.slice(1)) : []
        });
        setEditId(item._id);
        setIsEditing(true);
        setIsAddModalOpen(true);
    };

    const openDuplicateModal = (item: any) => {
        setNewItem({
            name: `${item.name} Copy`,
            category: item.category.charAt(0).toUpperCase() + item.category.slice(1),
            description: item.description || '',
            isVeg: item.isVeg !== undefined ? item.isVeg : true,
            imageUrl: item.imageUrl || '',
            availableFor: item.availableFor ? item.availableFor.map((m: string) => m.charAt(0).toUpperCase() + m.slice(1)) : []
        });
        setIsEditing(false); // It's a new creation
        setEditId(null);
        setIsAddModalOpen(true);
    };

    // Derived
    const filteredItems = useMemo(() => {
        return menuItems.filter(item => {
            const matchesCategory = selectedCategory === 'All' || item.category.toLowerCase() === selectedCategory.toLowerCase();
            const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [searchTerm, selectedCategory, menuItems]);

    return (
        <OwnerDashboardLayout>
            <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-100px)] lg:overflow-hidden pb-10">

                {/* --- LEFT SIDEBAR: CATEGORIES --- */}
                <div className="w-full lg:w-64 flex-none space-y-6 lg:overflow-y-auto pr-2">
                    <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
                        <h3 className="font-bold mb-4">Categories</h3>
                        <div className="space-y-1">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`w-full flex justify-between items-center px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === cat
                                        ? 'bg-primary text-primary-foreground font-medium'
                                        : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                                        }`}
                                >
                                    <span>{cat}</span>
                                    {cat === 'All' && <span className="text-xs opacity-70">{menuItems.length}</span>}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-card border border-border rounded-xl p-4 shadow-sm space-y-4">
                        <h3 className="font-bold flex items-center gap-2">
                            <TrendingUp size={16} className="text-green-500" /> Top Rated
                        </h3>
                        <div className="space-y-3">
                            {menuItems.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0)).slice(0, 3).map((item, i) => (
                                <div key={i} className="flex justify-between items-center text-sm">
                                    <span>{item.name}</span>
                                    <span className="font-bold text-green-600 flex items-center gap-1">
                                        {item.averageRating?.toFixed(1) || 'N/A'} <Star size={10} className="fill-green-600" />
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-card border border-border rounded-xl p-4 shadow-sm space-y-4">
                        <h3 className="font-bold flex items-center gap-2">
                            <AlertCircle size={16} className="text-red-500" /> Needs Work
                        </h3>
                        <div className="space-y-3">
                            {menuItems.filter(i => (i.averageRating || 5) < 3.5).sort((a, b) => (a.averageRating || 0) - (b.averageRating || 0)).slice(0, 3).map((item, i) => (
                                <div key={i} className="flex justify-between items-center text-sm">
                                    <span>{item.name}</span>
                                    <span className="font-bold text-red-500 flex items-center gap-1">
                                        {item.averageRating?.toFixed(1) || 'N/A'} <Star size={10} className="fill-red-500" />
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* --- CENTER: ITEMS TABLE --- */}
                <div className="flex-1 flex flex-col min-h-0 bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                    {/* Header */}
                    <div className="p-4 border-b border-border flex justify-between items-center gap-4">
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search menu items..."
                                className="pl-9 bg-muted/40"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="icon">
                                <Filter size={18} />
                            </Button>
                            <Button className="gap-2" onClick={openAddModal}>
                                <Plus size={18} /> Add Item
                            </Button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="flex-1 overflow-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-muted/50 text-muted-foreground font-medium sticky top-0 backdrop-blur-sm z-10">
                                <tr>
                                    <th className="p-4 w-12"><Checkbox /></th>
                                    <th className="p-4">Item Name</th>
                                    <th className="p-4">Category</th>
                                    <th className="p-4">Rating</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {loading && (
                                    <tr>
                                        <td colSpan={6} className="p-8 text-center text-muted-foreground">
                                            Loading menu items...
                                        </td>
                                    </tr>
                                )}
                                {!loading && filteredItems.map((item) => (
                                    <tr
                                        key={item._id}
                                        className="hover:bg-muted/30 transition-colors group cursor-pointer"
                                        onClick={() => setSelectedItem(item)}
                                    >
                                        <td className="p-4" onClick={e => e.stopPropagation()}><Checkbox /></td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                                                    {item.imageUrl ? <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" /> : <Utensils className="text-muted-foreground w-5 h-5" />}
                                                </div>
                                                <div>
                                                    <p className="font-semibold capitalize">{item.name}</p>
                                                    <div className="flex gap-1 mt-1">
                                                        {item.availableFor?.map((m: string) => (
                                                            <span key={m} className="text-[10px] px-1.5 py-0.5 bg-muted rounded border uppercase text-muted-foreground font-medium">
                                                                {m.charAt(0)}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4 text-muted-foreground capitalize">{item.category}</td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-1 font-medium">
                                                {item.averageRating ? item.averageRating.toFixed(1) : 'N/A'} <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <Badge variant={item.isAvailable ? 'default' : 'secondary'} className={item.isAvailable ? 'bg-green-600 hover:bg-green-700' : ''}>
                                                {item.isAvailable ? 'Active' : 'Inactive'}
                                            </Badge>
                                        </td>
                                        <td className="p-4 text-right">
                                            <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                <MoreVertical size={16} />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                                {filteredItems.length === 0 && !loading && (
                                    <tr>
                                        <td colSpan={6} className="p-8 text-center text-muted-foreground">
                                            No items found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                </div>

                {/* --- ADD ITEM MODAL --- */}
                <AnimatePresence>
                    {isAddModalOpen && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-card w-full max-w-lg rounded-xl shadow-xl border border-border overflow-hidden"
                            >
                                <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10">
                                    <h3 className="font-bold">{isEditing ? 'Edit Menu Item' : 'Add New Menu Item'}</h3>
                                    <Button variant="ghost" size="icon" onClick={() => setIsAddModalOpen(false)}>
                                        <X size={18} />
                                    </Button>
                                </div>
                                <div className="p-6 space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Item Name</Label>
                                            <Input
                                                placeholder="e.g. Masala Dosa"
                                                value={newItem.name}
                                                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Category</Label>
                                            <select
                                                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                                value={newItem.category}
                                                onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                                            >
                                                {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex gap-6">
                                        <div className="flex items-center space-x-2">
                                            <Checkbox
                                                id="veg"
                                                checked={newItem.isVeg}
                                                onCheckedChange={(c) => setNewItem({ ...newItem, isVeg: !!c })}
                                            />
                                            <Label htmlFor="veg">Vegetarian</Label>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <Label className="text-xs text-muted-foreground">Available For</Label>
                                            <div className="flex gap-2">
                                                {['Breakfast', 'Lunch', 'Dinner'].map(m => {
                                                    const isSelected = newItem.availableFor.includes(m);
                                                    return (
                                                        <button
                                                            key={m}
                                                            type="button"
                                                            onClick={() => {
                                                                const updated = isSelected
                                                                    ? newItem.availableFor.filter(x => x !== m)
                                                                    : [...newItem.availableFor, m];
                                                                setNewItem({ ...newItem, availableFor: updated });
                                                            }}
                                                            className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${isSelected
                                                                ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                                                                : 'bg-background hover:bg-muted text-muted-foreground hover:text-foreground'
                                                                }`}
                                                        >
                                                            {m}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Description</Label>
                                        <Textarea
                                            placeholder="Ingredients, taste profile, etc."
                                            className="resize-none h-20"
                                            value={newItem.description}
                                            onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Image URL (Optional)</Label>
                                        <Input
                                            placeholder="https://..."
                                            value={newItem.imageUrl}
                                            onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="p-4 border-t border-border flex justify-end gap-3 bg-muted/10">
                                    <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
                                    <Button onClick={handleSaveItem}>Save Item</Button>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>

                {/* --- ITEM DETAIL PANEL --- */}
                <AnimatePresence>
                    {selectedItem && (
                        <div className="fixed inset-0 lg:static z-40 bg-background/80 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none flex justify-end">
                            <motion.div
                                initial={{ x: '100%', opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                exit={{ x: '100%', opacity: 0 }}
                                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                                className="w-full lg:w-[400px] h-full bg-card border-l border-border shadow-2xl flex flex-col"
                            >
                                <div className="relative h-48 bg-muted">
                                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                                        {selectedItem.imageUrl ? (
                                            <img src={selectedItem.imageUrl} className="w-full h-full object-cover" />
                                        ) : (
                                            <Utensils size={48} className="opacity-20" />
                                        )}
                                    </div>
                                    <Button
                                        variant="secondary"
                                        size="icon"
                                        className="absolute top-4 right-4 rounded-full bg-black/20 hover:bg-black/40 text-white border-0"
                                        onClick={() => setSelectedItem(null)}
                                    >
                                        <X size={20} />
                                    </Button>
                                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                                        <h2 className="text-2xl font-bold">{selectedItem.name}</h2>
                                        <p className="opacity-90 flex items-center gap-2 text-sm capitalize">
                                            {selectedItem.category}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="bg-muted/20 p-4 rounded-xl border border-border text-center">
                                            <div className="text-2xl font-bold flex items-center justify-center gap-1">
                                                {selectedItem.averageRating ? selectedItem.averageRating.toFixed(1) : 'N/A'} <Star size={16} className="fill-yellow-500 text-yellow-500" />
                                            </div>
                                            <p className="text-xs text-muted-foreground">Avg Rating</p>
                                        </div>
                                        <div className="bg-muted/20 p-4 rounded-xl border border-border text-center">
                                            <div className="text-2xl font-bold">124</div>
                                            <p className="text-xs text-muted-foreground">Times Served</p>
                                        </div>
                                        <div className="bg-muted/20 p-4 rounded-xl border border-border text-center">
                                            <div className="text-2xl font-bold text-green-500 flex items-center justify-center gap-1">
                                                <TrendingUp size={16} /> +5%
                                            </div>
                                            <p className="text-xs text-muted-foreground">Trend (Last 30d)</p>
                                        </div>
                                    </div>

                                    {/* Rating History */}
                                    <div className="space-y-2">
                                        <h4 className="font-bold text-sm">Rating History (Last 7 Days)</h4>
                                        <div className="h-48 w-full border border-border rounded-xl p-2 bg-card">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <LineChart data={[
                                                    { day: 'Mon', rating: 4.0 },
                                                    { day: 'Tue', rating: 4.2 },
                                                    { day: 'Wed', rating: 3.8 },
                                                    { day: 'Thu', rating: 4.5 },
                                                    { day: 'Fri', rating: 4.3 },
                                                ]}>
                                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                                                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                                                    <YAxis domain={[0, 5]} hide />
                                                    <Tooltip cursor={{ stroke: 'hsl(var(--muted-foreground))' }} />
                                                    <Line type="monotone" dataKey="rating" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4 }} />
                                                </LineChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 border-t border-border bg-muted/10 flex justify-between">
                                    <Button variant="outline" className="text-destructive hover:bg-destructive/10 border-destructive/20" onClick={() => handleDeleteItem(selectedItem._id)}>
                                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                                    </Button>
                                    <div className="flex gap-2">
                                        <Button variant="outline" onClick={() => openDuplicateModal(selectedItem)}>
                                            <Copy className="mr-2 h-4 w-4" /> Duplicate
                                        </Button>
                                        <Button onClick={() => openEditModal(selectedItem)}>
                                            <Edit2 className="mr-2 h-4 w-4" /> Edit Item
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>

            </div>
        </OwnerDashboardLayout>
    );
};

export default MenuManagementPage;
