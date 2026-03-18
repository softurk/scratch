package com.example.flightlisting.controller;

import com.example.flightlisting.model.FlightInfo;
import com.example.flightlisting.repository.FlightInfoRepository;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class FlightListingRestController {

    private final FlightInfoRepository repository;

    public FlightListingRestController(FlightInfoRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/api/flights")
    public List<FlightInfo> getFlights(
            @RequestParam(required = false) String pnrNo,
            @RequestParam(required = false) String flightNo) {
        return repository.findFlights(pnrNo, flightNo);
    }
}
