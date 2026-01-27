import {
	DndContext,
	DragOverlay,
	MouseSensor,
	PointerSensor,
	closestCenter,
	useSensor,
	useSensors,
	type DragEndEvent,
	type DragStartEvent,
} from '@dnd-kit/core';
import { useState } from 'react';
import { AllItemsContainer } from './components/AllItemsContainer';
import { SortedItemsContainer } from './components/SortedItemsContainer';
import { Checkbox } from './components/ui/checkbox';
import { Item, ItemActions, ItemContent, ItemTitle } from './components/ui/item';
import { useDragAndDrop } from './hooks/useDragAndDrop';
import type { ItemData } from './types/item';

const initialItems: ItemData[] = Array.from({ length: 20 }, (_, i) => ({
	id: `item-${i + 1}`,
	title: `Item ${i + 1}`,
}));

export function App() {
	const {
		allItems,
		sortedItems,
		selectedItems,
		handleSelectionChange,
		handleMoveSelected,
		handleItemDrop,
		handleItemReturn,
		handleItemsReorder,
	} = useDragAndDrop(initialItems);

	const [activeId, setActiveId] = useState<string | null>(null);

	const sensors = useSensors(
		useSensor(MouseSensor, {
			activationConstraint: {
				distance: 8,
			},
		}),
		useSensor(PointerSensor, {
			activationConstraint: {
				distance: 8,
			},
		})
	);

	const handleDragStart = (event: DragStartEvent) => {
		setActiveId(event.active.id as string);
	};

	const handleDragEnd = (event: DragEndEvent) => {
		const { active, over } = event;
		setActiveId(null);

		if (!over) return;

		const activeId = active.id as string;
		const overId = over.id as string;

		// Если элемент перетаскивается из левого окна в правое
		if (overId === 'sorted-dropzone') {
			// Проверяем, есть ли этот элемент уже в правом окне
			const itemExists = sortedItems.find((item) => item.id === activeId);
			if (!itemExists) {
				handleItemDrop(activeId);
				return;
			}
		}

		// Если элемент перетаскивается из правого окна в левое
		if (overId === 'all-dropzone') {
			// Проверяем, есть ли этот элемент в правом окне
			const itemExists = sortedItems.find((item) => item.id === activeId);
			if (itemExists) {
				handleItemReturn(activeId);
				return;
			}
		}

		// Если элемент уже в правом окне, обрабатываем сортировку
		if (active.id === over.id) return;

		const oldIndex = sortedItems.findIndex((item) => item.id === active.id);
		const newIndex = sortedItems.findIndex((item) => item.id === over.id);

		if (oldIndex !== -1 && newIndex !== -1) {
			const newItems = [...sortedItems];
			const [movedItem] = newItems.splice(oldIndex, 1);
			newItems.splice(newIndex, 0, movedItem);
			handleItemsReorder(newItems);
		}
	};

	const activeItem =
		[...allItems, ...sortedItems].find((item) => item.id === activeId) ||
		null;

	return (
		<DndContext
			sensors={sensors}
			collisionDetection={closestCenter}
			onDragStart={handleDragStart}
			onDragEnd={handleDragEnd}
		>
			<div className='flex flex-col h-full gap-5 p-5'>
				<h1 className='scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance'>
					Million Sorting
				</h1>
				<div className='flex flex-row w-full h-full gap-5 overflow-hidden'>
					<AllItemsContainer
						items={allItems}
						selectedItems={selectedItems}
						onSelectionChange={handleSelectionChange}
						onMoveSelected={handleMoveSelected}
					/>
					<SortedItemsContainer
						items={sortedItems}
						onItemsReorder={handleItemsReorder}
					/>
				</div>
			</div>
			<DragOverlay>
				{activeItem ? (
					<Item variant='outline' style={{ opacity: 0.8 }}>
						<ItemContent>
							<ItemTitle>{activeItem.title}</ItemTitle>
						</ItemContent>
						<ItemActions>
							<Checkbox />
						</ItemActions>
					</Item>
				) : null}
			</DragOverlay>
		</DndContext>
	);
}
