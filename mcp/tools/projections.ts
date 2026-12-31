import type { Card } from '../../src';

interface ProjectionOptions {
	detail?: 'full' | 'summary' | undefined;
	fields?: string[] | undefined;
}

class Projections {
	static pickFields(record: Record<string, unknown>, fields: readonly string[]): Record<string, unknown> {
		const picked: Record<string, unknown> = {};
		for (const field of fields) {
			if (Object.hasOwn(record, field)) {
				picked[field] = record[field];
			}
		}

		return picked;
	}

	static projectCard(card: Card | undefined, options?: ProjectionOptions): unknown {
		if (card === undefined) {
			return undefined;
		}
		if (options?.detail === 'full') {
			return card;
		}
		if (options?.fields !== undefined) {
			return this.pickFields(card as unknown as Record<string, unknown>, options.fields);
		}

		return {
			cmc: card.cmc,
			collector_number: card.collector_number,
			color_identity: card.color_identity,
			colors: card.colors,
			id: card.id,
			image_status: card.image_status,
			loyalty: card.loyalty,
			mana_cost: card.mana_cost,
			name: card.name,
			oracle_id: card.oracle_id,
			oracle_text: card.oracle_text,
			power: card.power,
			rarity: card.rarity,
			released_at: card.released_at,
			set: card.set,
			set_name: card.set_name,
			toughness: card.toughness,
			type_line: card.type_line,
		};
	}

	static projectCards(cards: Card[], options?: ProjectionOptions): unknown[] {
		return cards.map(card => this.projectCard(card, options));
	}
}

export default Projections;
export type { ProjectionOptions };
