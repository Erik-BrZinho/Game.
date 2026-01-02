class Country:
    def __init__(self, id, data):
        self.id = id
        self.name = data['name']
        self.attributes = data['attributes']
        self.resources_balance = data['resources_balance']
        self.military = data['military']
        self.diplomacy = data['diplomacy']
        self.money = data['attributes']['gdp_trillions'] * 0.2  # Initial treasury approximation
        self.techs = []
        self.policies = {"tax": "medium", "spending": "medium"}

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "attributes": self.attributes,
            "resources_balance": self.resources_balance,
            "military": self.military,
            "diplomacy": self.diplomacy,
            "money": self.money,
            "techs": self.techs,
            "policies": self.policies
        }

class Resource:
    def __init__(self, name, price):
        self.name = name
        self.price = price

class Unit:
    def __init__(self, type, attack, defense, cost):
        self.type = type
        self.attack = attack
        self.defense = defense
        self.cost = cost

class Treaty:
    def __init__(self, type, country_a, country_b):
        self.type = type
        self.country_a = country_a
        self.country_b = country_b
