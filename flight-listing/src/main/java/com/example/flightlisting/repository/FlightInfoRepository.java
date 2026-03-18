package com.example.flightlisting.repository;

import com.example.flightlisting.model.FlightInfo;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

@Repository
public class FlightInfoRepository {

    private final JdbcTemplate jdbcTemplate;

    public FlightInfoRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<FlightInfo> rowMapper = new RowMapper<FlightInfo>() {
        @Override
        public FlightInfo mapRow(ResultSet rs, int rowNum) throws SQLException {
            FlightInfo flight = new FlightInfo();
            flight.setId(rs.getLong("id"));
            flight.setScenarioName(rs.getString("scenario_name"));
            flight.setEvent(rs.getString("event"));
            flight.setPhoneNumber(rs.getString("phone_number"));
            flight.setPaxIsn(rs.getString("pax_isn"));
            flight.setLegIsn(rs.getString("leg_isn"));
            flight.setPnrIsn(rs.getString("pnr_isn"));
            flight.setPnrNo(rs.getString("pnr_no"));
            flight.setSurname(rs.getString("surname"));
            flight.setTokenId(rs.getString("token_id"));
            flight.setFlightNo(rs.getString("flight_no"));
            flight.setDeparturePortCode(rs.getString("departure_port_code"));
            flight.setArrivalPortCode(rs.getString("arrival_port_code"));
            flight.setDepartureDateTime(rs.getString("departure_date_time"));
            flight.setArrivalDateTime(rs.getString("arrival_date_time"));
            flight.setEstDepartureDateTime(rs.getString("est_departure_date_time"));
            flight.setEstArrivalDateTime(rs.getString("est_arrival_date_time"));
            flight.setFlightStatus(rs.getString("flight_status"));
            flight.setTerminalInfo(rs.getString("terminal_info"));
            flight.setSeatNo(rs.getString("seat_no"));
            flight.setDelayTime(rs.getString("delay_time"));
            flight.setGateNo(rs.getString("gate_no"));
            flight.setGateChanged(rs.getBoolean("gate_changed"));
            flight.setCarouselNo(rs.getString("carousel_no"));
            flight.setBoardingTime(rs.getString("boarding_time"));
            flight.setBoardingStarted(rs.getBoolean("boarding_started"));
            flight.setProvider(rs.getString("provider"));
            flight.setDevice(rs.getString("device"));
            flight.setResponseCode(rs.getString("response_code"));
            flight.setResponseMessage(rs.getString("response_message"));
            flight.setLogTime(rs.getString("log_time"));
            return flight;
        }
    };

    public List<FlightInfo> findFlights(String pnrNo, String flightNo) {
        StringBuilder sql = new StringBuilder("SELECT * FROM flight_info WHERE 1=1");
        List<Object> params = new ArrayList<>();

        if (pnrNo != null && !pnrNo.trim().isEmpty()) {
            sql.append(" AND pnr_no = ?");
            params.add(pnrNo.trim());
        }

        if (flightNo != null && !flightNo.trim().isEmpty()) {
            sql.append(" AND flight_no = ?");
            params.add(flightNo.trim());
        }

        return jdbcTemplate.query(sql.toString(), rowMapper, params.toArray());
    }
}
