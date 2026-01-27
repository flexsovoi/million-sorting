import { useDroppable } from '@dnd-kit/core';
import {
	SortableContext,
	useSortable,
	verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { ItemData } from '../types/item';
import { Checkbox } from './ui/checkbox';
import { Item, ItemActions, ItemContent, ItemTitle } from './ui/item';

interface SortableItemProps {
	item: ItemData;
}

function SortableItem({ item }: SortableItemProps) {
	const {
		attributes,
		listeners,
		setNodeRef,
		transform,
		transition,
		isDragging,
	} = useSortable({ id: item.id });

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
		opacity: isDragging ? 0.5 : 1,
	};

	return (
		<div ref={setNodeRef} style={style} {...attributes} {...listeners}>
			<Item variant='outline'>
				<ItemContent>
					<ItemTitle>{item.title}</ItemTitle>
				</ItemContent>
				<ItemActions>
					<Checkbox />
				</ItemActions>
			</Item>
		</div>
	);
}

interface DroppableZoneProps {
	children: React.ReactNode;
}

function DroppableZone({ children }: DroppableZoneProps) {
	const { setNodeRef, isOver } = useDroppable({
		id: 'sorted-dropzone',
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

interface SortedItemsContainerProps {
	items: ItemData[];
	onItemsReorder: (items: ItemData[]) => void;
}

export function SortedItemsContainer({
	items,
	onItemsReorder,
}: SortedItemsContainerProps) {
	return (
		<div className='w-1/2 border-l border rounded-2xl p-5 h-9/10 flex flex-col gap-5'>
			<h3 className='scroll-m-20 text-2xl font-semibold tracking-tight text-center'>
				Sorted items
			</h3>
			<DroppableZone>
				<SortableContext
					items={items.map((item) => item.id)}
					strategy={verticalListSortingStrategy}
				>
					{items.map((item) => (
						<SortableItem key={item.id} item={item} />
					))}
				</SortableContext>
			</DroppableZone>
		</div>
	);
}
