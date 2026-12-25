const CrudRepository = require('./crud.repository');
const { Seat } = require('../models');

class SeatRepository extends CrudRepository {
    constructor() {
        super(Seat);
    }

    async getSeatsByAirplaneId(airplaneId) {
        const seats = await Seat.findAll({
            where: { airplaneId },
            order: [['row', 'ASC'], ['col', 'ASC']],
        });
        return seats;
    }
}

module.exports = SeatRepository;
