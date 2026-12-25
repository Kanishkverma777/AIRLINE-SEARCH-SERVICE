const CrudRepository = require("./crud.repository");
const { Flight, Airplane, Airport, City } = require("../models");
const { Sequelize } = require("sequelize");
const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/errors/app.error");
const db = require("../models");
const { addRowLockOnflights } = require("./queries");
class FlightRepository extends CrudRepository {
  constructor() {
    super(Flight);
  }

  async getAllFlights(filter, sort) {
    const response = await Flight.findAll({
      where: filter,
      order: sort,
      include: [
        {
          model: Airplane,
          required: true,
          as: "airplaneDetails",
        },
        {
          model: Airport,
          on: {
            col1: Sequelize.where(
              Sequelize.col("Flight.departureAirportId"),
              "=",
              Sequelize.col("departureAirport.code"),
            ),
          },
          required: true,
          as: "departureAirport",

          include: [
            {
              model: City,
              required: true,
              as: "cityDetails",
            },
          ],
        },
        {
          model: Airport,
          on: {
            col1: Sequelize.where(
              Sequelize.col("Flight.arrivalAirportId"),
              "=",
              Sequelize.col("arrivalAirport.code"),
            ),
          },
          required: true,
          as: "arrivalAirport",

          include: [
            {
              model: City,
              required: true,
              as: "cityDetails",
            },
          ],
        },
      ],
    });
    return response;
  }

  async updateRemaingSeats(flightId, seats, decrease = true) {
    const transaction = await db.sequelize.transaction();

    try {
      await db.sequelize.query(addRowLockOnflights(), {
        replacements: { flightId },
        transaction,
      });

      const flight = await Flight.findByPk(flightId, { transaction });
      if (!flight) {
        throw new AppError(
          "The flight you requested is not available",
          StatusCodes.NOT_FOUND,
        );
      }

      const seatCount = Number(seats);
      const shouldDecrease =
        decrease === true ||
        decrease === 1 ||
        decrease === "1" ||
        (typeof decrease === "string" && decrease.toLowerCase() === "true");

      if (shouldDecrease) {
        if (flight.totalSeats < seatCount) {
          throw new AppError(
            "Not enough seats available on this flight",
            StatusCodes.CONFLICT,
          );
        }
        await flight.decrement("totalSeats", { by: seatCount, transaction });
      } else {
        await flight.increment("totalSeats", { by: seatCount, transaction });
      }

      await flight.reload({ transaction });
      await transaction.commit();
      return flight;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

module.exports = FlightRepository;
