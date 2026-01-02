import json
from .models import Country
from .economy import EconomySystem
from .diplomacy import DiplomacySystem
from .military import MilitarySystem

class GameEngine:
    def __init__(self):
        self.countries = {}
        self.turn = 1
        self.date = "JAN 2045"
        self.economy = EconomySystem()
        self.diplomacy = DiplomacySystem()
        self.military = MilitarySystem()
        self.player_id = "bra" # Hardcoded for now based on prompt
        self.load_data()

    def load_data(self):
        try:
            with open('data/countries.json', 'r') as f:
                data = json.load(f)
                for code, country_data in data.items():
                    self.countries[code] = Country(code, country_data)
        except FileNotFoundError:
            print("Error: data/countries.json not found.")

    def next_turn(self):
        self.turn += 1
        # Pipeline execution
        self.process_economy()
        self.process_diplomacy()
        self.process_military()
        self.update_date()
        return self.get_state()

    def execute_action(self, action_type, payload):
        player = self.countries.get(self.player_id)
        if not player:
            return {"error": "Player not found"}

        if action_type == "recruit_unit":
            return self.military.recruit_unit(player, payload.get("unit_type"))
        elif action_type == "research":
            # Basic implementation for tech
            tech_name = payload.get("tech_name")
            cost = payload.get("cost", 0)
            if player.money >= cost:
                player.money -= cost
                return {"success": True, "message": f"Pesquisa {tech_name} iniciada."}
            return {"success": False, "message": "Fundos insuficientes."}
        elif action_type == "set_policy":
            # Basic implementation for politics
            policy = payload.get("policy")
            # Toggle logic simplified
            return {"success": True, "message": f"Política {policy} alterada."}
        elif action_type == "diplomacy_improve":
            target = payload.get("target_id")
            return self.diplomacy.improve_relations(player, target)
        elif action_type == "diplomacy_alliance":
            target = payload.get("target_id")
            return self.diplomacy.form_alliance(player, target)
        elif action_type == "espionage_mission":
            # Simple placeholder logic
            mission = payload.get("mission")
            target = payload.get("target")
            cost = 0.2 if mission == "infiltrate" else 0.5
            if player.money < cost:
                 return {"success": False, "message": "Fundos insuficientes para operação."}
            player.money -= cost
            return {"success": True, "message": f"Missão {mission} contra {target} iniciada. Aguardando relatório."}

        return {"error": "Unknown action"}

    def process_economy(self):
        for country in self.countries.values():
            self.economy.process_turn(country)
        self.economy.update_market()

    def process_diplomacy(self):
        self.diplomacy.process_ai(self.countries)

    def process_military(self):
        self.military.resolve_conflicts(self.countries)

    def update_date(self):
        months = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"]
        year = 2045 + (self.turn // 12)
        month = months[(self.turn % 12) - 1]
        self.date = f"{month} {year}"

    def get_state(self):
        player = self.countries.get(self.player_id)
        if not player:
            return {"error": "Player country not found"}

        return {
            "turn": self.turn,
            "date": self.date,
            "player": player.to_dict(),
            "market": self.economy.market_prices,
            "rankings": self.get_rankings(),
            "diplomacy_list": self.diplomacy.get_relations(self.countries),
            "events": ["Turn processed."] # Placeholder for event log
        }

    def get_rankings(self):
        # Sort countries by GDP for now
        sorted_countries = sorted(self.countries.values(), key=lambda c: c.attributes['gdp_trillions'], reverse=True)
        return [{"rank": i+1, "name": c.name, "power": c.attributes['gdp_trillions']} for i, c in enumerate(sorted_countries[:5])]
