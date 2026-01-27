import { useState } from 'react';
import type { ItemData } from '../types/item';

export function useDragAndDrop(initialItems: ItemData[] = []) {
	const [allItems, setAllItems] = useState(initialItems);
	const [sortedItems, setSortedItems] = useState<ItemData[]>([]);
	const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());

	const handleSelectionChange = (id: string, checked: boolean) => {
		setSelectedItems((prev) => {
			const newSet = new Set(prev);
			if (checked) {
				newSet.add(id);
			} else {
				newSet.delete(id);
			}
			return newSet;
		});
	};

	const handleMoveSelected = () => {
		const itemsToMove = allItems.filter((item) =>
			selectedItems.has(item.id)
		);
		
		if (itemsToMove.length === 0) return;

		setAllItems((prev) =>
			prev.filter((item) => !selectedItems.has(item.id))
		);
		setSortedItems((prev) => [...prev, ...itemsToMove]);
		setSelectedItems(new Set());
	};

	const handleItemDrop = (itemId: string) => {
		const item = allItems.find((item) => item.id === itemId);
		if (item) {
			setAllItems((prev) => prev.filter((item) => item.id !== itemId));
			setSortedItems((prev) => [...prev, item]);
		}
	};

	const handleItemReturn = (itemId: string) => {
		const item = sortedItems.find((item) => item.id === itemId);
		if (item) {
			setSortedItems((prev) => prev.filter((item) => item.id !== itemId));
			setAllItems((prev) => [...prev, item]);
		}
	};

	const handleItemsReorder = (newItems: ItemData[]) => {
		setSortedItems(newItems);
	};

	return {
		allItems,
		sortedItems,
		selectedItems,
		handleSelectionChange,
		handleMoveSelected,
		handleItemDrop,
		handleItemReturn,
		handleItemsReorder,
	};
}
