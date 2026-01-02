import random

class EconomySystem:
    def __init__(self):
        self.market_prices = {
            "oil": 80.0,
            "food": 100.0,
            "tech": 500.0,
            "fertilizer": 200.0,
            "steel": 150.0
        }

    def process_turn(self, country):
        # Calculate production and consumption
        # Simplified logic: GDP correlates to resource consumption
        consumption_factor = country.attributes['gdp_trillions'] * 0.1

        # Adjust money based on balance
        for resource, balance in country.resources_balance.items():
            if resource in self.market_prices:
                price = self.market_prices[resource]
                # Balance > 0 means export (gain money), < 0 means import (lose money)
                # We assume automatic trading on spot market for simplicity of backend loop
                trade_value = balance * 1000 * price * 0.001 # Scaling factor
                country.money += trade_value

        # Maintenance costs
        military_upkeep = country.military['manpower_active'] * 0.0001
        country.money -= military_upkeep

    def update_market(self):
        # Random fluctuation for now to simulate market dynamics
        for resource in self.market_prices:
            fluctuation = random.uniform(0.95, 1.05)
            self.market_prices[resource] *= fluctuation
            self.market_prices[resource] = round(self.market_prices[resource], 2)
