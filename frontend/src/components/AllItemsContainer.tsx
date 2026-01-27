import { useDraggable, useDroppable } from '@dnd-kit/core';
import type { ItemData } from '../types/item';
import { Checkbox } from './ui/checkbox';
import { Item, ItemActions, ItemContent, ItemTitle } from './ui/item';

interface DraggableItemProps {
	item: ItemData;
	selectedItems: Set<string>;
	onSelectionChange: (id: string, checked: boolean) => void;
}

function DraggableItem({
	item,
	selectedItems,
	onSelectionChange,
}: DraggableItemProps) {
	const { attributes, listeners, setNodeRef, transform, isDragging } =
		useDraggable({
			id: item.id,
		});

	const style = transform
		? {
				transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
				opacity: isDragging ? 0.5 : 1,
			}
		: undefined;

	return (
		<div ref={setNodeRef} style={style} {...listeners} {...attributes}>
			<Item variant='outline'>
				<ItemContent>
					<ItemTitle>{item.title}</ItemTitle>
				</ItemContent>
				<ItemActions>
					<Checkbox
						checked={selectedItems.has(item.id)}
						onCheckedChange={(checked) =>
							onSelectionChange(item.id, checked === true)
						}
					/>
				</ItemActions>
			</Item>
		</div>
	);
}

interface AllItemsContainerProps {
	items: ItemData[];
	selectedItems: Set<string>;
	onSelectionChange: (id: string, checked: boolean) => void;
	onMoveSelected: () => void;
}

function DroppableZone({ children }: { children: React.ReactNode }) {
	const { setNodeRef, isOver } = useDroppable({
		id: 'all-dropzone',
	});

	return (
		<div
			ref={setNodeRef}
			className='flex flex-col gap-2 overflow-y-auto scrollbar-thin flex-1'
			style={{
				backgroundColor: isOver ? 'rgba(59, 130, 246, 0.1)' : undefined,
				transition: 'background-color 0.2s',
			}}
		>
			{children}
		</div>
	);
}

export function AllItemsContainer({
	items,
	selectedItems,
	onSelectionChange,
	onMoveSelected,
}: AllItemsContainerProps) {
	const hasSelectedItems = selectedItems.size > 0;

	return (
		<div className='w-1/2 border rounded-2xl p-5 flex flex-col gap-5 h-9/10'>
			<h3 className='scroll-m-20 text-2xl font-semibold tracking-tight text-center'>
				All items
			</h3>
			<DroppableZone>
				{items.map((item) => (
					<DraggableItem
						key={item.id}
						item={item}
						selectedItems={selectedItems}
						onSelectionChange={onSelectionChange}
					/>
				))}
			</DroppableZone>
			<button
				onClick={onMoveSelected}
				disabled={!hasSelectedItems}
				className='px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors shrink-0'
			>
				Move Selected ({selectedItems.size})
			</button>
		</div>
	);
}
