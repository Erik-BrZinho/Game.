import random

class DiplomacySystem:
    def __init__(self):
        pass

    def process_ai(self, countries):
        # Very simple AI loop
        for country in countries.values():
            if country.id == 'bra': # Skip player for now
                continue

            # AI Logic: Needs -> Security -> Ambition
            # Just simple random flavor text generation logic for now or relation updates
            pass

    def get_relations(self, countries):
        # Return a simple list of nations and their alignment/relation
        # In a real game, this would query a relation matrix
        relations = []
        for c in countries.values():
            relations.append({
                "id": c.id,
                "name": c.name,
                "alignment": c.diplomacy['alignment'],
                "relation": 50 # Default neutral
            })
        return relations

    def improve_relations(self, country_a, country_b_id):
        # Placeholder logic
        return {"success": True, "message": f"Relações com {country_b_id} melhoradas."}

    def form_alliance(self, country_a, country_b_id):
        return {"success": True, "message": f"Aliança proposta a {country_b_id}."}
