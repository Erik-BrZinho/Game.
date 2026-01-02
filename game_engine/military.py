class MilitarySystem:
    def __init__(self):
        pass

    def resolve_conflicts(self, countries):
        # Check for wars and resolve battles
        pass

    def calculate_power(self, country):
        # Formula: (Manpower * Quality) + Tech
        return (country.military['manpower_active'] * country.military['equipment_quality']) / 1000

    def recruit_unit(self, country, unit_type):
        costs = {
            "infantry": {"money": 0.1, "manpower": 1000}, # Cost in Trillions/Millions context
            "logistics": {"money": 0.05, "manpower": 500}
        }

        if unit_type not in costs:
            return {"success": False, "message": "Tipo de unidade inválido."}

        cost = costs[unit_type]

        if country.money < cost["money"]:
             return {"success": False, "message": "Fundos insuficientes."}

        # Check manpower (assuming reserve is available)
        if country.military['manpower_reserve'] < cost["manpower"]:
             return {"success": False, "message": "Reserva de mão de obra insuficiente."}

        # Execute
        country.money -= cost["money"]
        country.military['manpower_reserve'] -= cost["manpower"]
        country.military['manpower_active'] += cost["manpower"]

        return {"success": True, "message": f"Unidade {unit_type} recrutada com sucesso."}
